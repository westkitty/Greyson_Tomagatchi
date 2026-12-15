import os
import tempfile
import zipfile
from pathlib import Path
from _site import SITE, site_files

files = site_files()
out = Path("out")
out.mkdir(exist_ok=True)
with tempfile.NamedTemporaryFile(dir=out, delete=False) as handle:
    temp = Path(handle.name)
try:
    with zipfile.ZipFile(temp, "w") as archive:
        for name in files:
            entry = zipfile.ZipInfo(name, (2000, 1, 1, 0, 0, 0))
            entry.compress_type = zipfile.ZIP_DEFLATED
            entry.external_attr = 0o100644 << 16
            archive.writestr(entry, (SITE / name).read_bytes())
    with zipfile.ZipFile(temp) as archive:
        if archive.namelist() != list(files) or any(archive.read(n) != (SITE / n).read_bytes() for n in files):
            raise ValueError("Archive readback mismatch")
    os.replace(temp, out / "site.zip")
finally:
    temp.unlink(missing_ok=True)
print("Verified out/site.zip")
