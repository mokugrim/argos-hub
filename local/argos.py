#!/usr/bin/env python3
"""Argos on your own computer, with a folder as the database.

    python3 local/argos.py                      opens http://localhost:4321
    python3 local/argos.py --data ~/Argos       choose where the files live

Needs Python 3.9 or newer and nothing else. Every item, task, note and night
thought is one Markdown file, so you can read them, back them up or open the
folder in an editor such as Obsidian. Changes made to the files show up in the
page within a couple of seconds.
"""
import argparse
import base64
import hmac
import json
import mimetypes
import os
import pathlib
import re
import secrets
import sys
import tempfile
import threading
import webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import unquote, urlsplit

HERE = pathlib.Path(__file__).resolve().parent
APP = HERE.parent / "app"

# Which field of each record becomes the text of its file. The rest goes on top.
BODY = {"items": "summary", "todos": "notes", "notes": "md", "night": "text"}
COLLECTIONS = [*BODY, "visuais", "visual", "meta"]
SAFE_ID = re.compile(r"[A-Za-z0-9_][A-Za-z0-9_.-]{0,119}")
SAFE_BLOB = re.compile(r"[a-f0-9]{24}\.(?:jpg|png|webp|gif|avif)")
IMAGES = {
    "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp",
    "image/gif": "gif", "image/avif": "avif",
}
MAX_BODY = 30 * 1024 * 1024
LOCAL_NAMES = {"localhost", "127.0.0.1", "[::1]"}
write_lock = threading.Lock()


def to_markdown(collection, record):
    """One `name: value` line per field, each value written as JSON (which is also YAML)."""
    record = dict(record)
    body = record.pop(BODY[collection], "")
    if not isinstance(body, str):
        body = json.dumps(body, ensure_ascii=False)
    lines = [f"{key}: {json.dumps(value, ensure_ascii=False)}" for key, value in record.items()]
    return "---\n" + "\n".join(lines) + "\n---\n" + body


def from_markdown(collection, text):
    text = text.replace("\r\n", "\n")
    if not text.startswith("---\n"):
        return {BODY[collection]: text}
    head, found, body = text[4:].partition("\n---\n")
    if not found:
        head, body = text[4:].removesuffix("\n---"), ""
    record = {}
    for line in head.split("\n"):
        key, colon, value = line.partition(":")
        if not colon or not key.strip():
            continue
        value = value.strip()
        try:
            record[key.strip()] = json.loads(value)
        except ValueError:
            record[key.strip()] = value  # typed by hand, without quotes
    record[BODY[collection]] = body
    return record


class Store:
    def __init__(self, root):
        self.root = root
        for name in [*COLLECTIONS, "images"]:
            (root / name).mkdir(parents=True, exist_ok=True)

    def file(self, collection, doc_id):
        if collection not in COLLECTIONS or not SAFE_ID.fullmatch(doc_id):
            raise ValueError("unknown record")
        return self.root / collection / (doc_id + (".md" if collection in BODY else ".json"))

    def version(self, collection):
        """Changes whenever a file in the folder is added, edited or removed."""
        marks = []
        for path in (self.root / collection).iterdir():
            try:
                stat = path.stat()
            except FileNotFoundError:
                continue
            marks.append((path.name, stat.st_mtime_ns, stat.st_size))
        return format(hash(tuple(sorted(marks))) & 0xFFFFFFFFFFFFFFFF, "x")

    def read_all(self, collection):
        records = []
        for path in sorted((self.root / collection).iterdir()):
            if path.name.startswith(".") or path.suffix not in (".md", ".json"):
                continue
            try:
                text = path.read_text(encoding="utf-8")
                record = from_markdown(collection, text) if collection in BODY else json.loads(text)
            except (OSError, ValueError) as error:
                print(f"skipped {path}: {error}", file=sys.stderr)
                continue
            records.append({"id": path.stem, "data": record})
        return records

    def write(self, collection, doc_id, record):
        if not isinstance(record, dict):
            raise ValueError("a record is an object")
        text = (
            to_markdown(collection, record) if collection in BODY
            else json.dumps(record, ensure_ascii=False, indent=1)
        )
        self._replace(self.file(collection, doc_id), text.encode("utf-8"))

    def delete(self, collection, doc_id):
        self.file(collection, doc_id).unlink(missing_ok=True)

    def add_image(self, kind, data):
        name = secrets.token_hex(12) + "." + IMAGES[kind]
        self._replace(self.root / "images" / name, data)
        return name

    @staticmethod
    def _replace(path, data):
        """Writes beside the file and swaps it in, so a crash never leaves half a file."""
        with write_lock:
            handle, temporary = tempfile.mkstemp(dir=path.parent, prefix=".")
            try:
                with os.fdopen(handle, "wb") as out:
                    out.write(data)
                os.replace(temporary, path)
            except BaseException:
                pathlib.Path(temporary).unlink(missing_ok=True)
                raise


class Handler(BaseHTTPRequestHandler):
    server_version = "Argos"
    protocol_version = "HTTP/1.1"
    store = None
    password = ""
    names = LOCAL_NAMES

    def log_message(self, *args):
        pass

    def reply(self, status, body=b"", kind="application/json", **headers):
        if not isinstance(body, bytes):
            body = json.dumps(body, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", kind)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Cache-Control", "no-cache")
        for name, value in headers.items():
            self.send_header(name.replace("_", "-"), value)
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(body)

    def allowed(self):
        host = re.sub(r":\d+$", "", self.headers.get("Host", "")).lower()
        if self.names and host not in self.names:
            self.close_connection = True
            self.reply(403, {"error": "unknown address"})
            return False
        if self.password:
            given = ""
            scheme, _, token = self.headers.get("Authorization", "").partition(" ")
            if scheme.lower() == "basic":
                try:
                    given = base64.b64decode(token).decode("utf-8").partition(":")[2]
                except ValueError:
                    pass
            if not hmac.compare_digest(given.encode(), self.password.encode()):
                self.close_connection = True
                self.reply(401, {"error": "password needed"}, WWW_Authenticate='Basic realm="Argos"')
                return False
        # Other sites open in the same browser cannot set this header, so they cannot write.
        if self.command not in ("GET", "HEAD") and self.headers.get("X-Argos") != "1":
            self.close_connection = True
            self.reply(403, {"error": "not allowed"})
            return False
        return True

    def handle_request(self):
        if not self.allowed():
            return
        parts = [unquote(p) for p in urlsplit(self.path).path.split("/") if p]
        try:
            if parts[:1] == ["_db"]:
                self.database(parts[1:])
            elif parts[:1] == ["_blob"]:
                self.images(parts[1:])
            elif self.command in ("GET", "HEAD"):
                self.page(parts)
            else:
                self.reply(404, {"error": "not found"})
        except ValueError as error:
            self.close_connection = True
            self.reply(400, {"error": str(error)})
        except OSError as error:
            self.close_connection = True
            self.reply(500, {"error": f"could not use the data folder: {error.strerror}"})

    do_GET = do_HEAD = do_PUT = do_POST = do_DELETE = handle_request

    def body(self):
        try:
            size = int(self.headers.get("Content-Length", ""))
        except ValueError:
            raise ValueError("missing length") from None
        if not 0 <= size <= MAX_BODY:
            raise ValueError("too large")
        return self.rfile.read(size)

    def database(self, parts):
        if self.command == "GET" and len(parts) == 1 and parts[0] in COLLECTIONS:
            version = '"' + self.store.version(parts[0]) + '"'
            if self.headers.get("If-None-Match") == version:
                self.reply(304, ETag=version)
            else:
                self.reply(200, self.store.read_all(parts[0]), ETag=version)
        elif self.command == "PUT" and len(parts) == 2:
            self.store.write(parts[0], parts[1], json.loads(self.body()))
            self.reply(200, {"ok": True})
        elif self.command == "DELETE" and len(parts) == 2:
            self.store.delete(parts[0], parts[1])
            self.reply(200, {"ok": True})
        else:
            self.reply(404, {"error": "not found"})

    def images(self, parts):
        if self.command == "POST" and not parts:
            kind = self.headers.get("Content-Type", "").split(";")[0].strip().lower()
            if kind not in IMAGES:
                raise ValueError("this image format is not supported")
            self.reply(200, {"id": self.store.add_image(kind, self.body())})
        elif self.command in ("GET", "HEAD") and len(parts) == 1 and SAFE_BLOB.fullmatch(parts[0]):
            path = self.store.root / "images" / parts[0]
            if path.is_file():
                self.reply(200, path.read_bytes(), mimetypes.guess_type(path.name)[0] or "image/avif")
            else:
                self.reply(404, {"error": "not found"})
        else:
            self.reply(404, {"error": "not found"})

    def page(self, parts):
        if parts == ["local.js"]:
            path = HERE / "local.js"
        else:
            path = APP.joinpath(*parts or ["index.html"]).resolve()
            if APP not in path.parents or not path.is_file():
                self.reply(404, {"error": "not found"})
                return
        data = path.read_bytes()
        if path == APP / "index.html":
            data = data.replace(b"<head>", b'<head><script src="/local.js"></script>', 1)
        kinds = {".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".webp": "image/webp"}
        kind = kinds.get(path.suffix) or mimetypes.guess_type(path.name)[0] or "application/octet-stream"
        if kind.startswith("text/"):
            kind += "; charset=utf-8"
        self.reply(200, data, kind)


def main():
    parser = argparse.ArgumentParser(description="Runs Argos on this computer.")
    parser.add_argument("--data", default="~/Argos", help="folder for your files (default: ~/Argos)")
    parser.add_argument("--port", type=int, default=4321)
    parser.add_argument("--host", default="127.0.0.1", help="use 0.0.0.0 to reach it from other devices")
    parser.add_argument("--no-browser", action="store_true", help="do not open the page")
    options = parser.parse_args()

    Handler.password = os.environ.get("ARGOS_PASSWORD", "")
    if options.host not in ("127.0.0.1", "localhost", "::1"):
        if len(Handler.password) < 12:
            sys.exit(
                "Other devices would be able to open your Argos. Set a password of at least\n"
                "12 characters in the ARGOS_PASSWORD environment variable first."
            )
        Handler.names = None
    data = pathlib.Path(options.data).expanduser().resolve()
    Handler.store = Store(data)
    try:
        server = ThreadingHTTPServer((options.host, options.port), Handler)
    except OSError as error:
        sys.exit(f"Could not use port {options.port}: {error.strerror}. Try --port {options.port + 1}")
    address = f"http://localhost:{options.port}/"
    print(f"Argos is open at {address}\nYour files are in {data}\nPress Ctrl+C to stop.", flush=True)
    if not options.no_browser:
        threading.Timer(0.4, webbrowser.open, [address]).start()
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")


if __name__ == "__main__":
    main()
