"""Assemble the integration from Git blobs, never from a local HA installation."""
import argparse
from hashlib import sha256
import json
from pathlib import Path
import re
import subprocess
from zipfile import ZipFile, ZipInfo


ROOT = "custom_components/home_reactor"
FILES = {
    "__init__.py", "config_flow.py", "manifest.json", "strings.json",
    "translations/en.json", "THIRD_PARTY_NOTICES.txt",
    "www/home-reactor.js", "www/renderer.js", "www/suspend.js",
    *(f"www/geist-sans-latin-{weight}-normal.woff2" for weight in (400, 500, 600)),
}


def git(*args):
    return subprocess.check_output(["git", *args])


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path, help="New directory for the release files")
    parser.add_argument("--tag", help="Require the exact vX.Y.Z tag")
    args = parser.parse_args()
    rev = git("rev-parse", "HEAD").decode().strip()

    def blob(path):
        return git("show", f"{rev}:{path}")

    version = json.loads(blob(f"{ROOT}/manifest.json"))["version"]
    lock = json.loads(blob("package-lock.json"))
    if not re.fullmatch(r"\d+\.\d+\.\d+", version) or not (
        version == json.loads(blob("package.json"))["version"]
        == lock["version"] == lock["packages"][""]["version"]
    ):
        raise SystemExit("Integration, package and lock versions must agree (X.Y.Z)")
    tag = f"v{version}"
    if args.tag is not None and args.tag != tag:
        raise SystemExit(f"Expected tag {tag} for this commit")

    entries = git("ls-tree", "-r", "-z", f"{rev}:{ROOT}").decode().rstrip("\0").split("\0")
    if any(not entry.startswith("100644 blob ") for entry in entries):
        raise SystemExit("The integration must contain regular, non-executable files")
    diff = FILES ^ {entry.split("\t", 1)[1] for entry in entries}
    if diff:
        raise SystemExit(f"Review the integration file list before packaging: {sorted(diff)}")

    args.output.mkdir(parents=True, exist_ok=False)
    archive = args.output / f"home-reactor-{version}.zip"
    # Fixed metadata and stored bytes keep the checksum independent of clock and zlib.
    with ZipFile(archive, "x") as bundle:
        for name in sorted(FILES | {"LICENSE"}):
            entry = ZipInfo(f"{ROOT}/{name}")
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            bundle.writestr(entry, blob("LICENSE" if name == "LICENSE" else entry.filename))
    digest = sha256(archive.read_bytes()).hexdigest()
    (args.output / "SHA256SUMS").write_bytes(f"{digest}  {archive.name}\n".encode())
    print(f"{tag} from {rev}: {digest}  {archive.name}")


if __name__ == "__main__":
    main()
