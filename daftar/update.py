#!/usr/bin/env python3
"""Rebuild data.json from the editorial register plus live public sources.

Live sources (no keys, no accounts):
  - GitHub commits API for the Botzaar repos -> real build numbers + commit times
  - YouTube channel RSS feed for ليه كده -> last published video + time

Rules baked in:
  - a number without a value, a time (as_of) and a source is dropped, never shown
  - an item without a time and a source is dropped
  - updated_at is stamped on every run, so the page always shows when the file changed
"""

import json
import os
import re
import urllib.request
from datetime import datetime, timezone, timedelta

HERE = os.path.dirname(os.path.abspath(__file__))
# works both from scripts/ and from the flat deploy folder
ROOT = HERE if os.path.exists(os.path.join(HERE, "facts.json")) else os.path.dirname(HERE)
FACTS = os.path.join(ROOT, "facts.json")
OUT = os.path.join(ROOT, "data.json")

REPOS = [
    {
        "repo": "botzaar/botzaar.github.io",
        "title": "نسخة الإنتاج",
        "number_label": "نسخة بوتزار الرسمية",
        "unit": "botzaar.github.io",
        "source": "كوميت ريبو botzaar.github.io",
        "url": "https://github.com/botzaar/botzaar.github.io/commits/main",
    },
    {
        "repo": "Cokfemo/ai-office",
        "title": "نسخة التجربة",
        "number_label": "نسخة التجربة",
        "unit": "ai-office",
        "source": "كوميت ريبو ai-office",
        "url": "https://github.com/Cokfemo/ai-office/commits/main",
    },
]

YOUTUBE_CHANNEL = "UCHUQXJ4NXLnzfSA4bFc0oxw"

try:
    from zoneinfo import ZoneInfo
    CAIRO = ZoneInfo("Africa/Cairo")
except Exception:  # no tzdata
    CAIRO = timezone(timedelta(hours=2))

MONTHS_AR = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو",
             "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"]


def now():
    return datetime.now(CAIRO).replace(microsecond=0)


def iso(dt):
    return dt.isoformat()


def ar_date(dt):
    return "%d %s" % (dt.day, MONTHS_AR[dt.month - 1])


def get(url, timeout=20):
    headers = {"User-Agent": "daftar/1.0", "Accept": "application/vnd.github+json"}
    # In GitHub Actions the workflow passes its own token, which lifts the
    # anonymous limit from 60 an hour to 5000. Locally it is simply absent.
    token = os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN")
    if token and "api.github.com" in url:
        headers["Authorization"] = "Bearer " + token
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read().decode("utf-8", "replace")


def to_cairo(dt):
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=timezone.utc)
    return dt.astimezone(CAIRO)


def github_number(repo):
    """Newest versioned commit ("v714: ..."), skipping other commits on the branch."""
    data = json.loads(get("https://api.github.com/repos/%s/commits?per_page=20" % repo))
    for c in data:
        msg = c["commit"]["message"].splitlines()[0].strip()
        m = re.match(r"v(\d+)", msg)
        if not m:
            continue
        dt = to_cairo(datetime.fromisoformat(c["commit"]["committer"]["date"].replace("Z", "+00:00")))
        return m.group(1), dt.replace(microsecond=0)
    raise ValueError("no versioned commit in the last 20")


def youtube_latest():
    xml = get("https://www.youtube.com/feeds/videos.xml?channel_id=" + YOUTUBE_CHANNEL)
    entries = re.findall(r"<entry>(.*?)</entry>", xml, re.S)
    if not entries:
        raise ValueError("no entries in feed")
    e = entries[0]
    title = re.search(r"<title>(.*?)</title>", e, re.S).group(1)
    published = re.search(r"<published>(.*?)</published>", e, re.S).group(1)
    vid = re.search(r"<yt:videoId>(.*?)</yt:videoId>", e, re.S).group(1)
    dt = to_cairo(datetime.fromisoformat(published.replace("Z", "+00:00")))
    for a, b in (("&amp;", "&"), ("&quot;", '"'), ("&#39;", "'"), ("&lt;", "<"), ("&gt;", ">")):
        title = title.replace(a, b)
    return title, dt.replace(microsecond=0), "https://youtu.be/" + vid


def main():
    with open(FACTS, encoding="utf-8") as f:
        facts = json.load(f)

    stamp = now()
    dropped = []
    live_items = []
    live_numbers = []

    # If a live source is unreachable (rate limit, network), keep the value the
    # previous data.json carried, with its own time and source, rather than
    # dropping the number. The page must never show a blank where a number was.
    prev = {}
    try:
        with open(OUT, encoding="utf-8") as f:
            for n in json.load(f).get("numbers", []):
                prev[n.get("repo") or n.get("label")] = n
    except Exception:
        prev = {}

    for spec in REPOS:
        try:
            ver, dt = github_number(spec["repo"])
            live_numbers.append({
                "label": spec["number_label"],
                "repo": spec["repo"],
                "value": ver,
                "unit": spec["unit"],
                "as_of": iso(dt),
                "source": spec["source"],
                "url": spec["url"],
            })
        except Exception as e:
            dropped.append("github %s: %s" % (spec["repo"], e))
            kept = prev.get(spec["repo"])
            if kept:
                live_numbers.append(kept)
                print("  محتفظ بالرقم القديم: %s = %s" % (kept.get("label"), kept.get("value")))

    try:
        title, dt, url = youtube_latest()
        live_items.append({
            "project": "lehkeda",
            "title": "آخر فيديو منشور",
            "status": "done",
            "detail": title,
            "as_of": iso(dt),
            "source": "فيد يوتيوب القناة",
            "url": url,
        })
        live_numbers.append({
            "label": "آخر فيديو على ليه كده",
            "value": "%d/%d" % (dt.day, dt.month),
            "unit": "آخر نشر",
            "as_of": iso(dt),
            "source": "فيد يوتيوب القناة",
            "url": url,
        })
    except Exception as e:
        dropped.append("youtube: %s" % e)
        kept = prev.get("آخر فيديو على ليه كده")
        if kept:
            live_numbers.append(kept)
            print("  محتفظ بالرقم القديم: %s = %s" % (kept.get("label"), kept.get("value")))

    def fill_auto(obj):
        if obj.get("as_of") == "auto":
            obj["as_of"] = iso(stamp)
        return obj

    projects = [fill_auto(dict(p)) for p in facts.get("projects", [])]

    items = []
    for item in live_items + facts.get("items", []):
        item = fill_auto(dict(item))
        if not item.get("as_of") or not item.get("source"):
            dropped.append("بند بلا وقت أو مصدر: %s" % item.get("title"))
            continue
        items.append(item)

    decisions = [fill_auto(dict(d)) for d in facts.get("decisions", [])]

    numbers = []
    for num in list(facts.get("numbers", [])) + live_numbers:
        if not num.get("value") or not num.get("as_of") or not num.get("source"):
            dropped.append("رقم بلا قيمة أو وقت أو مصدر: %s" % num.get("label"))
            continue
        numbers.append(num)

    links = [fill_auto(dict(l)) for l in facts.get("links", [])]

    out = {
        "title": facts["title"],
        "subtitle": facts["subtitle"],
        "updated_at": iso(stamp),
        "generated_by": "update.py" + (" + token" if (os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN")) else ""),
        "sections": facts["sections"],
        "projects": projects,
        "items": items,
        "decisions": decisions,
        "numbers": numbers,
        "links": links,
    }

    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=2)
        f.write("\n")

    print("كتبت %s" % OUT)
    print("  آخر تحديث: %s" % out["updated_at"])
    print("  مشاريع: %d · بنود: %d · قرارات: %d · أرقام: %d · لينكات: %d" % (
        len(projects), len(items), len(decisions), len(numbers), len(links)))
    for n in numbers:
        print("  · %s = %s (%s) — %s" % (n["label"], n["value"], n["as_of"], n["source"]))
    if dropped:
        print("اتشال (%d):" % len(dropped))
        for d in dropped:
            print("  - %s" % d)


if __name__ == "__main__":
    main()
