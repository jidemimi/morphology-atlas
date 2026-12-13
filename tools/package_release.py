"""Create a local offline release. No downloads, credentials or uploads."""
import argparse
import hashlib
from pathlib import Path, PurePosixPath
import re
import tempfile
from zipfile import ZipFile, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parents[1]
BASE = "生物形态图鉴"
OUTPUT = ROOT.parent / "形态志-生物形态图鉴.zip"


def contents():
    for name in ("README.md", "ATTRIBUTION.md", "LICENSE", ".gitignore"):
        yield ROOT / name
    # Only this reviewed public data export. Never collect learner CSVs.
    yield ROOT / "docs" / "小鼠20项五档实测.csv"
    for directory in ("dist", "docs"):
        for p in sorted((ROOT / directory).rglob("*")):
            if p.is_file() and p.suffix.lower() in {
                ".css", ".js", ".html", ".webp", ".jpg", ".png", ".md", ".txt",
                ".gz", ".svg", ".wasm", ".woff2", ".json", ".bin", ".jpeg",
            }:
                yield p
    for p in sorted((ROOT / "tools").iterdir()):
        if p.is_file() and p.suffix in {".cjs", ".js", ".py"}:
            yield p


def manifest():
    files = {}
    for p in contents():
        key = p.relative_to(ROOT)
        if p.is_symlink() or not p.resolve().is_relative_to(ROOT) or any(k.startswith(".") for k in key.parts[:-1]):
            raise ValueError(f"Unexpected file {key}")
        files[key.as_posix()] = p
    for key, p in files.items():
        if key.endswith(".md"):
            links = re.findall(r"\]\(([^)]+)\)", p.read_text("utf-8"))
        elif key.endswith(".html"):
            links = re.findall(r'(?:src|href)="([^"]+)"', p.read_text("utf-8"))
        else:
            continue
        for url in links:
            relative = url.split("#")[0].split("?")[0]
            if not relative or ":" in relative or relative.startswith(("{", "$")):
                continue
            target = (p.parent / relative).resolve().relative_to(ROOT).as_posix()
            if target not in files:
                raise ValueError(f"{key} points to missing file {relative}")
    return files


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--replace", action="store_true", help="replace a previous local distribution")
    parser.add_argument("--check", action="store_true", help="verify the existing archive without writing it")
    args = parser.parse_args()
    files = manifest()
    if OUTPUT.exists() and not (args.replace or args.check):
        parser.error(f"{OUTPUT.name} already exists. Check it with --check or pass --replace.")
    names = {(PurePosixPath(BASE) / key).as_posix(): path for key, path in files.items()}
    with tempfile.TemporaryDirectory(dir=ROOT.parent) as scratch:
        target = OUTPUT if args.check else Path(scratch) / OUTPUT.name
        if not args.check:
            with ZipFile(target, "w", ZIP_DEFLATED, compresslevel=8) as out:
                for name, source in names.items():
                    out.write(source, name)
        with ZipFile(target) as bundle:
            if bundle.namelist() != list(names):
                raise ValueError("Release file list mismatch")
            for name, source in names.items():
                if bundle.read(name) != source.read_bytes():
                    raise ValueError(f"Archive content mismatch for {name}")
        if not args.check:
            target.replace(OUTPUT)
    print(OUTPUT.name, len(names), "files verified", OUTPUT.stat().st_size, "bytes")
    print("SHA-256", hashlib.sha256(OUTPUT.read_bytes()).hexdigest())


if __name__ == "__main__":
    main()
