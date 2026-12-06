import asyncio, json
from playwright.async_api import async_playwright

URLS = [
    "https://ziedhar579-web.github.io/ps4/",
    "https://ziedhar579-web.github.io/ps4/jb.html",
    "https://ziedhar579-web.github.io/ps4/diag.html",
]

async def main():
    out = []
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for url in URLS:
            pg = await b.new_page()
            errs, cons, bad = [], [], []
            pg.on("pageerror", lambda e: errs.append(str(e)))
            pg.on("console", lambda m: cons.append(m.text) if m.type == "error" else None)
            pg.on("response", lambda r: bad.append(f"{r.status} {r.url}") if r.status >= 400 else None)
            try:
                await pg.goto(url, wait_until="networkidle", timeout=45000)
            except Exception as e:
                errs.append("goto: " + str(e))
            await pg.wait_for_timeout(1500)
            out.append({"url": url, "title": await pg.title(), "pageerrors": errs,
                        "console_errors": cons, "http_4xx": bad})
            await pg.close()
        await b.close()
    print(json.dumps(out, indent=1, ensure_ascii=False))
    print("LIVE_OK" if all(not x["pageerrors"] and not x["console_errors"] and not x["http_4xx"] for x in out) else "LIVE_FAIL")

asyncio.run(main())
