"""Every console text exists in every language file, and nothing stale remains."""
import hashlib
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import unittest

UI = Path(__file__).resolve().parents[1] / "nix/ui"
CONSOLE = (UI / "index.html").read_text()
BODY, SCRIPT = CONSOLE.split("<body>", 1)[1].split("<script>", 1)
STRING = r'"((?:[^"\\]|\\.)*)"'


class Markup(HTMLParser):
    """The texts the console collects from its own markup."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.texts, self.skip, self.data = set(), 0, ""

    def flush(self):
        self.add(self.data)
        self.data = ""

    def add(self, text):
        text = re.sub(r"\s+", " ", text.strip())
        if re.search(r"[A-Za-z]{2}", text):
            self.texts.add(text)

    def handle_starttag(self, tag, attrs):
        self.flush()
        self.skip += tag == "code"
        for name, value in attrs:
            if name in ("placeholder", "aria-label"):
                self.add(value)

    def handle_endtag(self, tag):
        self.flush()
        self.skip -= tag == "code"

    def handle_data(self, data):
        if not self.skip:
            self.data += data


def texts():
    markup = Markup()
    markup.feed(BODY)
    markup.flush()
    return markup.texts | {json.loads(f'"{text}"') for text in re.findall(r"\b(?:tr|say)\(" + STRING, SCRIPT)}


# Names, codes and examples that read the same in every language.
SAME = {"GET", "POST", "PUT", "DELETE", "PATCH", "Rebekah", "/path", "Explorer"}


class LanguageTests(unittest.TestCase):
    def test_list_is_the_pinned_common_source(self):
        pin = json.loads((UI / "languages/PIN.json").read_text())
        self.assertEqual(pin["repository"], "tabenius/ragbaz-common")
        self.assertRegex(pin["commit"], r"^[a-f0-9]{40}$")
        self.assertEqual(set(pin["files"]), {"LICENSE", "languages.js"})
        for name, digest in pin["files"].items():
            data = (UI / "languages" / name).read_bytes()
            self.assertEqual(hashlib.sha1(f"blob {len(data)}\0".encode() + data).hexdigest(), digest, name)

    def test_every_text_is_in_every_language(self):
        wanted = texts() - SAME
        self.assertGreater(len(wanted), 100)
        offered = json.loads(re.search(r"const TRANSLATED = (\[.*?\]);", SCRIPT)[1])
        files = {p.stem: p for p in (UI / "languages").glob("*.json") if p.name != "PIN.json"}
        self.assertEqual(set(offered), set(files))
        for code, path in files.items():
            found = json.loads(path.read_text())
            self.assertEqual(sorted(wanted - {k for k, v in found.items() if v.strip()}), [], f"{code}: missing")
            self.assertEqual(sorted(set(found) - wanted), [], f"{code}: no longer used")
            for en, text in found.items():
                values = lambda s: sorted(re.findall(r"\{\w+\}", s))
                self.assertEqual(values(text), values(en), f"{code}: {en}")

    def test_texts_are_literals(self):
        # tr(name) is for a text marked with say() where it is written.
        for call in re.findall(r"\btr\((?!\")([^)]*)", SCRIPT):
            self.assertRegex(call, r"^(key|en|st\.\w+|meta\.\w+|REASON_LABEL\[r|LINK_LABEL\[lk\.kind|LANE_NAME\[lane|ROLLUP_TEXT\[key\] \|\| meta\.label)", call)


if __name__ == "__main__":
    unittest.main()
