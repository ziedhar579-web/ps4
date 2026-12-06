#!/usr/bin/env python3
"""Charge jb.html dans WebKit avec un User-Agent PS4 et capture TOUT :
erreurs de chargement, erreurs runtime, etat final de l'UI, et le log du host.
Sert a prouver que le bundle ES5 s'execute reellement (pas juste qu'il parse).
"""
import sys, json, time
from playwright.sync_api import sync_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:8767"
FW = sys.argv[2] if len(sys.argv) > 2 else "13.52"
OUT = sys.argv[3] if len(sys.argv) > 3 else "/workspace/SISKYL-GoldHEN-Host/tests/ps4_run_%s.json" % FW.replace(".", "")

UA = ("Mozilla/5.0 (PlayStation 4 %s) AppleWebKit/605.1.15 "
      "(KHTML, like Gecko)" % FW)

console, errors, reqfail = [], [], []

with sync_playwright() as p:
    b = p.webkit.launch()
    ctx = b.new_context(user_agent=UA, viewport={"width": 1024, "height": 768})
    page = ctx.new_page()
    page.on("console", lambda m: console.append("%s: %s" % (m.type, m.text[:300])))
    page.on("pageerror", lambda e: errors.append(str(e)[:400]))
    page.on("requestfailed", lambda r: reqfail.append("%s %s" % (r.url, r.failure)))

    page.goto(BASE + "/jb.html?v=sis3", wait_until="load", timeout=45000)
    # le bundle n'est charge qu'au clic sur Start (comportement reel de la page)
    page.click("#run")
    # laisser la chaine tourner
    page.wait_for_timeout(25000)

    state = page.evaluate("""() => {
      const g = (id) => { const e = document.getElementById(id); return e ? (e.textContent||'').trim().slice(0,400) : null; };
      return {
        bodyClass: document.body ? document.body.className : null,
        msg: g('msg'), status: g('status'), failMsg: g('failMsg'),
        buildTag: g('buildTag'),
        hasFbNotify: typeof window.__fbNotify,
        hasFbFatal: typeof window.__fbFatal,
        legacyLoaded: typeof window.__fbLegacyLoaded,
        scripts: Array.from(document.scripts).map(s => (s.src||'inline').split('/').pop()),
        log: (typeof window.__fbLog === 'string') ? window.__fbLog.slice(0, 6000) : null,
        logEl: g('log'),
      };
    }""")
    page.screenshot(path="/workspace/SISKYL-GoldHEN-Host/tests/ps4_run_%s.png" % FW.replace(".", ""), full_page=True)
    b.close()

res = {"fw": FW, "ua": UA, "state": state, "pageerrors": errors,
       "requestfailed": reqfail, "console": console[-60:]}
print(json.dumps(res, indent=2, ensure_ascii=False))
with open(OUT, "w") as f:
    json.dump(res, f, indent=2, ensure_ascii=False)
