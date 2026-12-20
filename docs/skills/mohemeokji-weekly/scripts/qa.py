import functools
import json
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import subprocess


def validate(clone, work, snapshot_id):
    clone, work = Path(clone), Path(work)
    work.mkdir(parents=True, exist_ok=True)
    with open(work / "qa.log", "a", encoding="utf-8") as log:
        for cmd in (
            ["npm", "test"],
            ["npm", "run", "build"],
            ["npm", "run", "typecheck"],
        ):
            subprocess.run(
                cmd,
                cwd=clone,
                timeout=600,
                stdout=log,
                stderr=subprocess.STDOUT,
                check=True,
            )

        class Handler(SimpleHTTPRequestHandler):
            protocol_version = "HTTP/1.1"

            def log_message(self, format, *args):
                pass

        class Server(ThreadingHTTPServer):
            request_queue_size = 128

        handler = functools.partial(Handler, directory=str(clone / "public"))
        server = Server(("127.0.0.1", 0), handler)
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            url = f"http://127.0.0.1:{server.server_address[1]}"
            subprocess.run(
                [
                    "node",
                    "docs/skills/mohemeokji-weekly/scripts/browser-qa.mjs",
                    url,
                    str(work / "browser"),
                    str(snapshot_id),
                ],
                cwd=clone,
                timeout=300,
                stdout=log,
                stderr=subprocess.STDOUT,
                check=True,
            )
        finally:
            server.shutdown()
            server.server_close()
            thread.join()

    report = json.loads(
        (work / "browser" / "browser-report.json").read_text(encoding="utf-8")
    )
    data = clone / "public" / "mohemeokji" / "data"
    pointer = json.loads((data / "current.json").read_text(encoding="utf-8"))
    manifest = json.loads((data / pointer["manifestPath"]).read_text(encoding="utf-8"))
    if report.get("expected") != snapshot_id:
        raise RuntimeError("browser report expected snapshot mismatch")
    if report.get("issues") != []:
        raise RuntimeError("browser report has issues")
    if len(report.get("results", [])) != len(manifest["locations"]) * 3:
        raise RuntimeError("browser report result count mismatch")
