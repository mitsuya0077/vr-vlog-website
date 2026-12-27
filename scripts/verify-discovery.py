#!/usr/bin/env python3
"""Check public discovery metadata in a local static export, without network access."""
import argparse
from datetime import date, datetime, timedelta, timezone
from html.parser import HTMLParser
import json
from pathlib import Path
import re
from urllib.robotparser import RobotFileParser
import xml.etree.ElementTree as ET

ORIGIN = "https://vrvlog.fun"
ROUTES = {"/", "/mobile/", "/download/", "/support/", "/guide/", "/exporter/",
          "/privacy/", "/terms/", "/commerce/", "/licenses/", "/vrchat/", "/vrchat/privacy/", "/vrchat/terms/"}
# The QR landing page redirects smartphone browsers to their native store.
SITEMAP_ROUTES = ROUTES - {"/download/"}
VIDEO = "{http://www.google.com/schemas/sitemap-video/1.1}"
TYPES = {"/": "WebSite", "/mobile/": "MobileApplication", "/vrchat/": "SoftwareApplication"}
STORES = {"https://apps.apple.com/jp/app/vr-vlog/id6789953414",
          "https://play.google.com/store/apps/details?id=com.mitsuya0077.facemaskvtuber"}
NS = "{http://www.sitemaps.org/schemas/sitemap/0.9}"
JST = timezone(timedelta(hours=9))
BOTS = ("googlebot", "bingbot", "oai-searchbot")


class Page(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.head = self.blocked = False
        self.values = {key: [] for key in ("title", "description", "canonical", "og:url", "h1", "script")}
        self.capture = None
        self.feed(html)
        self.close()

    def handle_starttag(self, tag, attrs):
        a = {k: (v or "").strip() for k, v in attrs}
        if tag == "head":
            self.head = True
        if tag == "meta":
            name, content = a.get("name", "").lower(), a.get("content", "")
            if name in ("robots", *BOTS) and re.search(r"\b(noindex|none)\b", content, re.I):
                self.blocked = True
            if a.get("http-equiv", "").lower() == "refresh":
                self.blocked = True
            if self.head and name == "description":
                self.values["description"].append(content)
            if self.head and a.get("property", "").lower() == "og:url":
                self.values["og:url"].append(content)
        if self.head and tag == "link" and "canonical" in a.get("rel", "").lower().split():
            self.values["canonical"].append(a.get("href"))
        if (tag == "h1" or (tag == "title" and self.head)
                or (tag == "script" and a.get("type", "").lower() == "application/ld+json")):
            self.values[tag].append("")
            self.capture = tag

    def handle_data(self, data):
        if self.capture:
            self.values[self.capture][-1] += data

    def handle_endtag(self, tag):
        if tag == self.capture:
            self.capture = None
        if tag == "head":
            self.head = False


def as_list(value):
    return value if isinstance(value, list) else [value]


def check_graph(scripts, kind):
    found = False
    for script in scripts:
        for doc in as_list(json.loads(script)):
            if doc.get("@context") not in ("https://schema.org", "https://schema.org/"):
                continue
            for item in doc.get("@graph", []):
                if kind in as_list(item.get("@type")):
                    if kind != "MobileApplication" or STORES.issubset(as_list(item.get("downloadUrl"))):
                        found = True
    return found


def audit(root):
    root = root.resolve()
    failures = []

    def read(relative):
        path = (root / relative).resolve()
        # The licenses page includes the full license texts and exceeds 2 MiB.
        if not path.is_relative_to(root) or path.stat().st_size > 8 * 1024 * 1024:
            raise ValueError("invalid export file")
        return path.read_text(encoding="utf-8")

    xml = ET.fromstring(read("sitemap.xml"))
    nodes = xml.findall(NS + "url")
    urls = [node.findtext(NS + "loc") for node in nodes]
    if (xml.tag != NS + "urlset" or len(nodes) != len(SITEMAP_ROUTES) or set(urls) != {ORIGIN + r for r in SITEMAP_ROUTES}
            or any(len(node.findall(NS + "loc")) != 1 for node in nodes)):
        failures.append("sitemap:expected_unique_https_urls")
    today = datetime.now(JST).date()
    for i, node in enumerate(nodes):
        dates = node.findall(NS + "lastmod")
        if not dates:
            continue
        try:
            stamp = date.fromisoformat(dates[0].text or "")
            if len(dates) != 1 or stamp.isoformat() != dates[0].text or stamp > today:
                raise ValueError
        except ValueError:
            failures.append(f"sitemap:entry_{i+1}:lastmod")

    robots = RobotFileParser()
    robots.parse(read("robots.txt").splitlines())
    seen = {"title": set(), "description": set()}
    for route in sorted(ROUTES):
        url = ORIGIN + route
        try:
            page = Page(read(route.lstrip("/") + "index.html"))
            if page.blocked or not all(robots.can_fetch(bot, url) for bot in BOTS):
                failures.append(route + ":indexability")
            for key in ("canonical", "og:url"):
                if key == "og:url" and route == "/exporter/":
                    continue
                if page.values[key] != [url]:
                    failures.append(route + ":" + key)
            for key in ("title", "description", "h1"):
                values = page.values[key]
                value = " ".join(values[0].split()).casefold() if len(values) == 1 else ""
                if not value or (key in seen and value in seen[key]):
                    failures.append(route + ":" + key)
                if key in seen:
                    seen[key].add(value)
            if route in TYPES and not check_graph(page.values["script"], TYPES[route]):
                failures.append(route + ":" + TYPES[route])
            if route == "/guide/":
                videos = [v for item in nodes if item.findtext(NS + "loc") == url
                          for v in item.findall(VIDEO + "video")]
                info = [json.loads(s) for s in page.values["script"]]
                media = [i for i in info if i.get("@type") == "VideoObject"]
                if len(videos) != 1 or len(media) != 1:
                    failures.append(route + ":video_count")
                else:
                    for prop, tag in (("name", "title"), ("description", "description"),
                                      ("uploadDate", "publication_date"), ("thumbnailUrl", "thumbnail_loc"),
                                      ("contentUrl", "content_loc")):
                        if not media[0].get(prop) or media[0][prop] != videos[0].findtext(VIDEO + tag):
                            failures.append(route + ":" + prop)
                    html = read("guide/index.html")
                    for attr, prop in (("poster", "thumbnailUrl"), ("src", "contentUrl")):
                        resource = media[0].get(prop, "")
                        if not resource.startswith(url) or f'{attr}="{resource[len(url):]}"' not in html:
                            failures.append(route + ":media_source")
        except (OSError, ValueError, TypeError, AttributeError):
            failures.append(route + ":html_or_jsonld")
    return failures


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("export_dir", type=Path, nargs="?", default=Path("out"))
    try:
        failed = audit(parser.parse_args().export_dir)
    except (OSError, ValueError, ET.ParseError):
        failed = ["sitemap_or_robots:unreadable"]
    print(json.dumps({"pages": len(ROUTES), "failures": failed}))
    raise SystemExit(int(bool(failed)))
