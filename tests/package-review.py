"""Package the static site and its loopback-only viewer after CI verification."""
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

target = Path("downloads/jandran-management-preview.zip")
target.parent.mkdir(exist_ok=True)
pages = [p for p in Path("out").rglob("index.html")]
captures = list(Path("public/previews").glob("*.webp"))
if len(pages) < 37 or len(captures) != 12:
    raise SystemExit("The review export must include all pages and twelve captures.")
with ZipFile(target, "w", ZIP_DEFLATED) as archive:
    for source in sorted(Path("out").rglob("*")):
        if source.is_file():
            archive.write(source)
    for source in captures:
        if not (Path("out/previews") / source.name).exists():
            archive.write(source, "out/previews/" + source.name)
    archive.write("tests/serve.py", "serve.py")
    archive.writestr("Start-Windows.cmd", '@echo off\r\ncd /d "%~dp0"\r\nstart "" "http://127.0.0.1:3000"\r\npy -3 serve.py\r\npause\r\n')
    archive.writestr("README.txt", "Extract this ZIP. With Python 3 installed, run Start-Windows.cmd or run python3 serve.py from this directory and open http://127.0.0.1:3000. The site is served on your own computer. Stop with Ctrl+C.\n")
