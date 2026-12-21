"""Serves the API over HTTP."""

import json
from http.server import BaseHTTPRequestHandler, HTTPServer

from shop.api import Request, handle


class Handler(BaseHTTPRequestHandler):
    def _answer(self, body: dict) -> None:
        status, payload = handle(Request(self.command, self.path, self.client_address[0], body))
        data = json.dumps(payload).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self) -> None:
        self._answer({})

    def do_POST(self) -> None:
        length = int(self.headers.get("Content-Length", 0))
        self._answer(json.loads(self.rfile.read(length) or b"{}"))


if __name__ == "__main__":
    HTTPServer(("127.0.0.1", 8000), Handler).serve_forever()
