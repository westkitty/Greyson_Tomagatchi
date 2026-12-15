"""Run project-local commands with a stable working directory."""
import os
import sys
from pathlib import Path

root = Path(__file__).resolve().parent
os.chdir(root)
commands = {p.stem: p for p in (root / "commands").glob("*.py") if not p.name.startswith("_")}
if len(sys.argv) == 1 or sys.argv[1] == "--help":
    print("Commands:", ", ".join(sorted(commands)) or "(documentation or library only)")
elif sys.argv[1] not in commands:
    sys.exit(f"Unknown command {sys.argv[1]!r}")
else:
    os.execv(sys.executable, [sys.executable, str(commands[sys.argv[1]]), *sys.argv[2:]])
