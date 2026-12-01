"""Serve the generated Next export locally for QA, including its custom 404."""
import gzip
from functools import partial, lru_cache
from io import BytesIO
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

@lru_cache(maxsize=16)
def compressed(path, modified):
    return gzip.compress(path.read_bytes(), compresslevel=5)


class Handler(SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def send_head(self):
        path = Path(self.translate_path(self.path))
        wants_gzip = "gzip" in self.headers.get("Accept-Encoding", "")
        if path.is_file() and path.suffix in {".css", ".js", ".html", ".txt"} and wants_gzip:
            body = compressed(path, path.stat().st_mtime_ns)
            self.send_response(200)
            self.send_header("Content-Type", self.guess_type(str(path)))
            self.send_header("Content-Encoding", "gzip")
            self.send_header("Vary", "Accept-Encoding")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            return BytesIO(body)
        return super().send_head()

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
