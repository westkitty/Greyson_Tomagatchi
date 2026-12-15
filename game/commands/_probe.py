import argparse
import subprocess
import tempfile
import threading
import zipfile
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from _site import site_files


def probe(mode):
    p = argparse.ArgumentParser()
    if mode == "perf":
        p.add_argument("--max-ms", type=float)
    if mode == "browser":
        p.add_argument("--archive", type=Path)
    args = p.parse_args()
    cmd = ["node", "qa/probe.cjs"]
    if getattr(args, "archive", None):
        files = site_files()
        with tempfile.TemporaryDirectory() as tmp, zipfile.ZipFile(args.archive) as archive:
            if sorted(archive.namelist()) != sorted(files):
                raise ValueError("Archive file set differs from site")
            for name in files:
                if archive.read(name) != (Path("site") / name).read_bytes():
                    raise ValueError(f"Archive differs from site: {name}")
            archive.extractall(tmp)
            subprocess.run(cmd + ["offline", (Path(tmp) / "index.html").as_uri()], check=True)
        return
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory="site")) as server:
        thread = threading.Thread(target=server.serve_forever)
        thread.start()
        try:
            cmd.extend([mode, f"http://127.0.0.1:{server.server_port}/"])
            if getattr(args, "max_ms", None) is not None:
                cmd.append(str(args.max_ms))
            subprocess.run(cmd, check=True)
        finally:
            server.shutdown()
            thread.join()
