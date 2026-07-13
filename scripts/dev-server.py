#!/usr/bin/env python3
"""Static file server for local dev/testing — sends no-cache headers so
edits are always reflected immediately (python's default http.server has
no Cache-Control, which lets Chrome silently reuse stale JS modules)."""
import http.server
import sys

port = int(sys.argv[1]) if len(sys.argv) > 1 else 8080


class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate")
        super().end_headers()


http.server.test(HandlerClass=NoCacheHandler, port=port)
