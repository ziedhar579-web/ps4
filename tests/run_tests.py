#!/usr/bin/env python3
"""Suite de tests reelle pour SISKYL GOLD HOST.

Ne simule rien : sert le dossier en HTTP local, ouvre les pages dans Chromium
(Playwright), capture les erreurs console/pageerror/4xx, verifie les liens,
teste plusieurs resolutions et plusieurs User-Agents PS4.

Sortie : tests/report.json + affichage lisible.
"""
import json, os, subprocess, sys, threading, time, http.server, socketserver, functools

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "tests")
os.makedirs(OUT, exist_ok=True)
results = {"syntax": [], "http": [], "pages": [], "links": [], "responsive": [], "firmware": []}
PORT = 8765


def node_check():
    for f in sorted(os.listdir(ROOT)):
        if not f.endswith(".js"):
            continue
        p = os.path.join(ROOT, f)
        r = subprocess.run(["node", "--check", p], capture_output=True, text=True)
        results["syntax"].append({"file": f, "ok": r.returncode == 0,
                                  "err": (r.stderr or "").strip()[:300]})


def serve():
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=ROOT)
    socketserver.TCPServer.allow_reuse_address = True
    httpd = socketserver.TCPServer(("127.0.0.1", PORT), handler)
    t = threading.Thread(target=httpd.serve_forever, daemon=True)
    t.start()
    return httpd


def http_checks():
    import urllib.request
    files = ["index.html", "jb.html", "diag.html", "trace.html", "jb.js", "jb.legacy.js", "trace-prim.js", "afterglow.js", "core.js",
             "mem.js", "int64.js", "ps4_offsets.js", "kylian.bin",
             "patchset-1352.bin", "patchset-1400.bin", "patchset-1402.bin",
             "src/kpatches/1402.bin", "patches/1402.bin",
             "welcome-siskyl.jpg", "qr-code.png", "README.md", ".nojekyll"]
    for f in files:
        url = f"http://127.0.0.1:{PORT}/{f}"
        try:
            with urllib.request.urlopen(url, timeout=10) as r:
                n = len(r.read())
                results["http"].append({"file": f, "status": r.status, "bytes": n,
                                        "ok": r.status == 200 and (n > 0 or f == ".nojekyll")})
        except Exception as e:
            results["http"].append({"file": f, "status": 0, "bytes": 0, "ok": False,
                                    "err": str(e)[:200]})


def playwright_checks():
    from playwright.sync_api import sync_playwright
    base = f"http://127.0.0.1:{PORT}/"
    with sync_playwright() as p:
        b = p.chromium.launch()

        for page_name in ["index.html", "jb.html", "diag.html", "trace.html"]:
            ctx = b.new_context(viewport={"width": 1280, "height": 720})
            pg = ctx.new_page()
            errs, cons, bad = [], [], []
            pg.on("pageerror", lambda e: errs.append(str(e)[:300]))
            pg.on("console", lambda m: cons.append(m.type + ": " + m.text[:200]) if m.type == "error" else None)
            pg.on("response", lambda r: bad.append(f"{r.status} {r.url}") if r.status >= 400 else None)
            try:
                pg.goto(base + page_name, wait_until="load", timeout=20000)
                time.sleep(2.5)
                title = pg.title()
                links = pg.eval_on_selector_all("a[href]", "els => els.map(e => e.getAttribute('href'))")
                results["pages"].append({"page": page_name, "title": title, "pageerrors": errs,
                                         "console_errors": cons, "http_4xx": bad,
                                         "ok": not errs and not bad})
                for href in links:
                    if not href or href.startswith(("data:", "mailto:", "#")):
                        continue
                    if href.startswith("http"):
                        results["links"].append({"from": page_name, "href": href, "external": True})
                        continue
                    r = pg.request.get(base + href.lstrip("./"))
                    results["links"].append({"from": page_name, "href": href, "status": r.status,
                                             "ok": r.status == 200})
            except Exception as e:
                results["pages"].append({"page": page_name, "ok": False, "err": str(e)[:300]})
            ctx.close()

        for w, h in [(1920, 1080), (1280, 720), (1024, 768), (800, 600), (640, 360)]:
            ctx = b.new_context(viewport={"width": w, "height": h})
            pg = ctx.new_page()
            pg.goto(base + "jb.html", wait_until="load")
            time.sleep(1.2)
            overflow = pg.evaluate("document.documentElement.scrollWidth > document.documentElement.clientWidth + 2")
            run_visible = pg.is_visible("#run")
            box = pg.eval_on_selector("#run", "e => { const r = e.getBoundingClientRect(); return {w: Math.round(r.width), h: Math.round(r.height)}; }")
            pg.screenshot(path=os.path.join(OUT, f"shot_{w}x{h}.png"))
            results["responsive"].append({"viewport": f"{w}x{h}", "horizontal_overflow": overflow,
                                          "run_button_visible": run_visible, "run_button_px": box,
                                          "ok": run_visible and not overflow and box["h"] >= 32})
            ctx.close()

        cases = [("13.52", "chain"), ("14.00", "chain"), ("14.02", "chain"),
                 ("14.04", "refuse"), ("12.00", "refuse")]
        for fw, expect in cases:
            ua = f"Mozilla/5.0 (PlayStation 4/{fw}) AppleWebKit/605.1.15 (KHTML, like Gecko)"
            ctx = b.new_context(viewport={"width": 1280, "height": 720}, user_agent=ua)
            pg = ctx.new_page()
            errs = []
            pg.on("pageerror", lambda e: errs.append(str(e)[:200]))
            pg.goto(base + "jb.html", wait_until="load")
            time.sleep(1.5)
            detected = pg.inner_text("#ldFw")
            chain = pg.inner_text("#ldChain")
            pg.click("#run")
            time.sleep(6)
            msg = pg.inner_text("#msg")
            status = pg.inner_text("#status")
            body_cls = pg.evaluate("document.body.className")
            results["firmware"].append({
                "ua_fw": fw, "expected": expect, "detected_fw": detected, "chain": chain,
                "msg": msg, "status": status, "body_class": body_cls,
                "pageerrors": errs, "ok": (detected == fw) and (not errs)
            })
            ctx.close()
        b.close()


def main():
    node_check()
    httpd = serve()
    try:
        http_checks()
        playwright_checks()
    finally:
        httpd.shutdown()

    with open(os.path.join(OUT, "report.json"), "w") as f:
        json.dump(results, f, indent=2, ensure_ascii=False)

    print("=" * 62)
    print("SYNTAXE JS")
    for r in results["syntax"]:
        print(f"  {'OK ' if r['ok'] else 'ERR'} {r['file']} {r['err']}")
    print("\nRESSOURCES HTTP")
    badh = [r for r in results["http"] if not r["ok"]]
    print(f"  {len(results['http']) - len(badh)}/{len(results['http'])} en 200")
    for r in badh:
        print("  ECHEC", r)
    print("\nPAGES")
    for r in results["pages"]:
        print(f"  {r['page']}: ok={r['ok']} pageerrors={r.get('pageerrors')} 4xx={r.get('http_4xx')} console={r.get('console_errors')}")
    print("\nLIENS")
    for r in results["links"]:
        if r.get("external"):
            print(f"  (externe) {r['href']}")
        else:
            print(f"  {'OK ' if r.get('ok') else 'ERR'} {r['from']} -> {r['href']} [{r.get('status')}]")
    print("\nRESPONSIVE")
    for r in results["responsive"]:
        print(f"  {r['viewport']}: ok={r['ok']} overflow={r['horizontal_overflow']} bouton={r['run_button_px']}")
    print("\nFIRMWARE")
    for r in results["firmware"]:
        print(f"  {r['ua_fw']}: detecte={r['detected_fw']} chaine={r['chain']} msg={r['msg']!r} body={r['body_class']!r} ok={r['ok']}")
    print("=" * 62)
    fails = (len([r for r in results["syntax"] if not r["ok"]]) + len(badh)
             + len([r for r in results["pages"] if not r["ok"]])
             + len([r for r in results["links"] if not r.get("ok") and not r.get("external")])
             + len([r for r in results["responsive"] if not r["ok"]])
             + len([r for r in results["firmware"] if not r["ok"]]))
    print("TOTAL ECHECS:", fails)
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main())
