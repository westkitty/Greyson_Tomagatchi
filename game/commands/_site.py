import hashlib
import json
from pathlib import Path

SITE = Path("site")


def inventory(root=SITE):
    if root.is_symlink() or not root.is_dir():
        raise ValueError(f"Expected a regular directory at {root}")
    rows = {}
    for path in sorted(root.rglob("*")):
        name = path.relative_to(root).as_posix()
        if path.is_symlink() or any(part.startswith(".") for part in Path(name).parts):
            raise ValueError(f"Refusing linked or hidden site entry: {name}")
        if path.is_file():
            rows[name] = {"bytes": path.stat().st_size, "sha256": hashlib.sha256(path.read_bytes()).hexdigest()}
        elif not path.is_dir():
            raise ValueError(f"Unexpected entry: {name}")
    return rows


def site_files():
    rows = inventory()
    if "index.html" not in rows or not rows["index.html"]["bytes"]:
        raise ValueError("Nonempty site/index.html required")
    if "release.json" in rows:
        raise ValueError("release.json is reserved for the release receipt")
    return rows


def write_json(path, value):
    path.write_text(json.dumps(value, indent=2) + "\n", encoding="utf-8")
