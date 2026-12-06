import asyncio, json
from playwright.async_api import async_playwright

BASE = "http://127.0.0.1:8766/jb.html"

async def run(fw):
    ua = "Mozilla/5.0 (PlayStation 4 %s) AppleWebKit/605.1.15 (KHTML, like Gecko)" % fw
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(user_agent=ua, viewport={"width": 1280, "height": 720})
        errs, cons, bad = [], [], []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("console", lambda m: cons.append(m.text) if m.type == "error" else None)
        pg.on("response", lambda r: bad.append("%s %s" % (r.status, r.url)) if r.status >= 400 else None)
        await pg.goto(BASE, wait_until="networkidle", timeout=45000)
        loaded = await pg.evaluate("() => Array.from(document.scripts).map(s => s.src).filter(Boolean)")
        await pg.click("#run")
        await pg.wait_for_timeout(6000)
        msg = await pg.evaluate("() => (document.getElementById('msg')||{}).textContent")
        status = await pg.evaluate("() => (document.getElementById('status')||{}).textContent")
        cls = await pg.evaluate("() => document.body.className")
        out = await pg.evaluate("() => (document.getElementById('out')||{}).textContent || ''")
        await pg.screenshot(path="tests/legacy_%s.png" % fw.replace(".", ""))
        await b.close()
        return {"fw": fw, "scripts": loaded, "msg": msg, "status": status,
                "body": cls, "pageerrors": errs, "console_errors": cons[:5],
                "http_4xx": bad[:5], "out_head": out[:400]}

async def main():
    res = []
    for fw in ["13.52", "14.02", "14.04"]:
        res.append(await run(fw))
    print(json.dumps(res, indent=1, ensure_ascii=False))

asyncio.run(main())
