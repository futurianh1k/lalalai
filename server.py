#!/usr/bin/env python3
"""
Simple HTTP server for LalaLAI landing page
Run: python3 server.py
Then open: http://localhost:8000
"""

import http.server
import socketserver
import os

PORT = 8000
DIRECTORY = "public"

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

if __name__ == "__main__":
    os.chdir(os.path.dirname(os.path.abspath(__file__)))

    with socketserver.TCPServer(("", PORT), MyHTTPRequestHandler) as httpd:
        print(f"🎵 LalaLAI 서버가 실행중입니다!")
        print(f"📡 http://localhost:{PORT} 에서 확인하세요")
        print(f"⏹️  종료하려면 Ctrl+C를 누르세요\n")

        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n\n서버를 종료합니다...")
            httpd.shutdown()
