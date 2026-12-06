#!/usr/bin/env python3
"""SISKYL GoldHEN host - local HTTP server for the PS4 browser.

Why not `python3 -m http.server`:
  * the PS4 AppCache refuses a manifest served as application/octet-stream,
    so .appcache must go out as text/cache-manifest;
  * .bin payloads and patch sets must not be sniffed as HTML;
  * the host is edited often, so HTML/JS/bin answers carry no-store while
    images may be cached.

Usage:  python3 serve.py [port]
"""
import os
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT = os.path.dirname(os.path.abspath(__file__))
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8080

MIME = {
    ".appcache": "text/cache-manifest",
    ".bin": "application/octet-stream",
    ".js": "text/javascript",
    ".mjs": "text/javascript",
    ".html": "text/html",
    ".css": "text/css",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".svg": "image/svg+xml",
    ".json": "application/json",
    ".txt": "text/plain",
    ".md": "text/plain",
}

# the AppCache manifest itself must stay cacheable, or the offline cache
# never installs: it is deliberately not in this list.
NO_STORE = (".html", ".js", ".mjs", ".bin", ".json")


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=ROOT, **kw)

    def guess_type(self, path):
        ext = os.path.splitext(str(path))[1].lower()
        return MIME.get(ext) or super().guess_type(path)

    def end_headers(self):
        ext = os.path.splitext(self.path.split("?")[0])[1].lower()
        if ext in NO_STORE:
            self.send_header("Cache-Control", "no-store, must-revalidate")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("X-Content-Type-Options", "nosniff")
        super().end_headers()

    def log_message(self, fmt, *args):
        sys.stderr.write("%s - %s\n" % (self.address_string(), fmt % args))


def lan_ip():
    import socket
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(("8.8.8.8", 80))
        return s.getsockname()[0]
    except Exception:
        return "127.0.0.1"
    finally:
        s.close()


if __name__ == "__main__":
    if not os.path.exists(os.path.join(ROOT, "jb.html")):
        sys.exit("jb.html introuvable dans %s" % ROOT)
    ip = lan_ip()
    print("SISKYL GoldHEN host")
    print("Dossier : %s" % ROOT)
    print("")
    print("Navigateur PS4 :")
    print("  http://%s:%d/" % (ip, PORT))
    print("  http://%s:%d/cache.html   (mise en cache hors-ligne)" % (ip, PORT))
    print("  http://%s:%d/jb.html" % (ip, PORT))
    print("")
    print("Ctrl+C pour arreter.")
    ThreadingHTTPServer(("0.0.0.0", PORT), Handler).serve_forever()
