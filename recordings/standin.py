#!/usr/bin/env python3
"""A stand-in model for recordings: standin.py <port> [model id] [log folder]

Speaks the OpenAI chat-completions protocol on 127.0.0.1 and answers each
request from scenes.py, at a typing pace. OpenClank itself is untouched and
really runs every tool call the scenes ask for; only the model's words and
choices are written in advance, so every take is the same and costs nothing.
"""
import json
import sys
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import scenes

MODEL = sys.argv[2] if len(sys.argv) > 2 else "demo"
LOG = sys.argv[3] if len(sys.argv) > 3 else None
count = 0
# Agents whose last turn has been answered, for a scene's ("await", n): the
# session's turn waits, as a model's reply would take, until n have finished.
finished = 0
finished_lock = threading.Lock()


def text_of(message):
    content = message.get("content") or ""
    if isinstance(content, list):
        content = "".join(part.get("text", "") for part in content)
    return content


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def do_GET(self):
        self.send_response(200)
        self.send_header("content-type", "application/json")
        self.end_headers()
        self.wfile.write(json.dumps({"object": "list", "data": [{"id": MODEL, "object": "model"}]}).encode())

    def do_POST(self):
        global count, finished
        raw = self.rfile.read(int(self.headers.get("content-length", 0)))
        request = json.loads(raw)
        count += 1
        if LOG:
            with open(f"{LOG}/req-{count:03}.json", "wb") as out:
                out.write(raw)
        messages = [
            {**m, "content": text_of(m)} for m in request["messages"] if m["role"] != "system"
        ]
        steps = scenes.reply(messages)
        self.send_response(200)
        self.send_header("content-type", "text/event-stream")
        self.end_headers()
        said, calls = 0, 0
        try:
            for step in steps:
                if step[0] == "wait":
                    time.sleep(step[1])
                elif step[0] == "await":
                    deadline = time.monotonic() + 60
                    while finished < step[1] and time.monotonic() < deadline:
                        time.sleep(0.05)
                elif step[0] == "finished":
                    continue
                elif step[0] == "say":
                    for start in range(0, len(step[1]), 4):
                        self.chunk({"content": step[1][start : start + 4]})
                        time.sleep(0.02)
                    said += len(step[1])
                else:
                    _, name, arguments = step
                    call = {
                        "index": calls,
                        "id": f"call_{count}_{calls}",
                        "type": "function",
                        "function": {"name": name, "arguments": json.dumps(arguments)},
                    }
                    self.chunk({"tool_calls": [call]})
                    calls += 1
                    said += len(json.dumps(arguments))
            usage = {"prompt_tokens": len(raw) // 4, "completion_tokens": said // 4 + 1}
            usage["total_tokens"] = usage["prompt_tokens"] + usage["completion_tokens"]
            self.chunk({}, "tool_calls" if calls else "stop", usage)
            self.wfile.write(b"data: [DONE]\n\n")
            self.wfile.flush()
            if any(step[0] == "finished" for step in steps):
                with finished_lock:
                    finished += 1
        except (BrokenPipeError, ConnectionResetError):
            pass

    def chunk(self, delta, finish=None, usage=None):
        event = {
            "id": f"chatcmpl-{count}",
            "object": "chat.completion.chunk",
            "choices": [{"index": 0, "delta": delta, "finish_reason": finish}],
        }
        if usage:
            event["usage"] = usage
        self.wfile.write(b"data: " + json.dumps(event).encode() + b"\n\n")
        self.wfile.flush()


ThreadingHTTPServer(("127.0.0.1", int(sys.argv[1])), Handler).serve_forever()
