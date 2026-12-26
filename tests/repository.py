"""Offline checks for links and release information that can drift between builds."""
import argparse
import json
from pathlib import Path
import posixpath
import re
import subprocess
from urllib.parse import unquote, urlsplit


def read(path):
    return Path(path).read_text(encoding="utf-8")


def check_links():
    files = set(subprocess.check_output(["git", "ls-files", "-z"]).decode().split("\0")) - {""}
    dirs = {p.as_posix() for name in files for p in Path(name).parents}
    headings = {}
    for name in files:
        if name.endswith(".md"):
            headings[name] = {
                re.sub(r"[^\w -]", "", title.lower()).replace(" ", "-")
                for title in re.findall(r"^#+ (.+)$", read(name), re.M)
            }
    errors = []
    count = 0
    for name in headings:
        for link in re.findall(r"\]\(([^ )\n]+)\)", read(name)):
            url = urlsplit(link)
            if url.scheme or url.netloc:
                continue
            count += 1
            target = posixpath.normpath(posixpath.join(posixpath.dirname(name), unquote(url.path))) if url.path else name
            if target not in files and target not in dirs:
                errors.append(f"{name}: missing {link}")
            elif url.fragment and target in headings and unquote(url.fragment) not in headings[target]:
                errors.append(f"{name}: missing heading {link}")
    if errors:
        raise SystemExit("\n".join(errors))
    print(f"Checked {count} local links in {len(headings)} Markdown files")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--notices", action="store_true", help="Also compare licenses after npm ci")
    args = parser.parse_args()
    check_links()
    pkg = json.loads(read("package.json"))
    if f"home-reactor-{pkg['version']}-lite.0.tgz" not in read("README.md"):
        raise SystemExit("Update the README Lite install example")
    if args.notices:
        notices = read("custom_components/home_reactor/THIRD_PARTY_NOTICES.txt")
        for name in ("react", "react-dom", "scheduler", "lucide-react", "@fontsource/geist-sans"):
            directory = Path("node_modules") / name
            version = json.loads(read(directory / "package.json"))["version"]
            if f"{name} {version}" not in notices.splitlines() or read(directory / "LICENSE").strip() not in notices:
                raise SystemExit(f"Update THIRD_PARTY_NOTICES.txt for {name} {version}")
        print("Bundled dependency notices match the installed licenses")


if __name__ == "__main__":
    main()
