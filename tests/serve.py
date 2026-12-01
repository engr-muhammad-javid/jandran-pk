"""Serve the generated Next export locally for QA, including its custom 404."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

class Handler(SimpleHTTPRequestHandler):
    def send_error(self, code, message=None, explain=None):
        if code == 404 and Path("out/404.html").exists():
            body = Path("out/404.html").read_bytes()
            self.send_response(404)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            if self.command != "HEAD":
                self.wfile.write(body)
        else:
            super().send_error(code, message, explain)

if __name__ == "__main__":
    ThreadingHTTPServer(("127.0.0.1", 3000), partial(Handler, directory="out")).serve_forever()
