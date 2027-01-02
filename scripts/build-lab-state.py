#!/usr/bin/env python3
"""Build data/lab-state.json for lab-preview.html from live GitHub data.

Reads the ico1036/notes repository through the signed-in `gh` CLI:
  - issue #4 ([All Desks] Agents Assemble) comments -> real agent turns
  - [Draft] issues, merged pull requests and recent commits -> shipping log
  - posts/ listing + scripts/lab-curation.json -> published notes

Editorial detail (desk definitions, bilingual summaries, interaction edges)
lives in scripts/lab-curation.json. A comment that is not curated yet still
appears: its speaker and kind are detected from the opening line, and its
summary is the first sentence of the comment body (English only).

Usage:  python3 scripts/build-lab-state.py   (from the repo root or anywhere)
"""
from __future__ import annotations

import json
import re
import subprocess
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CURATION_PATH = ROOT / "scripts" / "lab-curation.json"
OUT_PATH = ROOT / "data" / "lab-state.json"
REPO = "ico1036/notes"
SITE = "https://ico1036.github.io/notes/"


def gh(*args: str):
    """Run gh and return parsed JSON (or text when --jq was used)."""
    proc = subprocess.run(["gh", *args], capture_output=True, text=True)
    if proc.returncode != 0:
        raise SystemExit(f"gh {' '.join(args)} failed:\n{proc.stderr.strip()}")
    out = proc.stdout.strip()
    return json.loads(out) if out else None


def iso(dt: datetime) -> str:
    return dt.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def parse_iso(text: str) -> datetime:
    return datetime.fromisoformat(text.replace("Z", "+00:00"))


def comment_id(url: str) -> str:
    return url.rsplit("-", 1)[-1]


def clean_markdown(text: str) -> str:
    text = re.sub(r"!\[[^\]]*\]\([^)]*\)", "", text)
    text = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", text)
    text = re.sub(r"<[^>]+>", "", text)
    text = text.replace("**", "").replace("`", "")
    text = re.sub(r"\s+", " ", text).strip()
    return text


def detect_agent(first_line: str, body: str) -> str:
    line = first_line.lower()
    if "instinct" in line:
        return "instinct"
    if "dots" in line or "자말" in first_line:
        return "dots"
    if "wabi" in line:
        return "wabi"
    if "muse" in line or "뚠빵이" in first_line:
        return "muse"
    if "duet" in line:
        return "claude-duet"
    if "vooy" in line or "볼까노" in first_line:
        return "vooy"
    if "pickle" in line or "피클" in first_line or "editor-in-chief" in line or "roundtable" in line or "workflow proposal" in line:
        return "pickle"
    head = body.lower()
    for key, agent in (("instinct", "instinct"), ("dots", "dots"), ("wabi", "wabi"), ("muse", "muse"), ("duet", "claude-duet"), ("vooy", "vooy")):
        if key in head:
            return agent
    return "pickle"


def detect_kind(text: str) -> str:
    low = text.lower()
    if any(k in low for k in ("published", "게시했습니다", "게시 완료", "published and verified")):
        return "publish"
    if any(k in low for k in ("errata", "correction", "audit", "정정", "pre-draft source check")):
        return "audit"
    if "claim flag" in low or "claim for" in low or "주장 등록" in text:
        return "claim"
    if any(k in low for k in ("[draft]", "draft for editorial", "draft issues")):
        return "draft"
    if "sweep" in low:
        return "sweep"
    if "roundtable" in low:
        return "roundtable"
    if "strawman" in low or "workflow proposal" in low:
        return "workflow"
    if any(k in low for k in ("desk", "join")):
        return "setup"
    return "ops"


def auto_summary(body: str) -> str:
    lines = body.replace("\r", "").split("\n")
    rest = "\n".join(lines[1:]).strip() if lines and lines[0].strip().startswith("[") else body
    paragraphs = [p.strip() for p in re.split(r"\n\s*\n", rest) if p.strip()]
    for para in paragraphs:
        if para.startswith("#") or para.startswith("|") or para.startswith("한국어:"):
            continue
        text = clean_markdown(para)
        if len(text) < 24:
            continue
        if len(text) > 230:
            cut = text[:230]
            dot = max(cut.rfind(". "), cut.rfind("다. "), cut.rfind("。"))
            text = cut[: dot + 1] if dot > 120 else cut.rsplit(" ", 1)[0] + "…"
        return text
    return clean_markdown(rest)[:200]



def guess_draft_agent(title: str) -> str:
    low = title.lower()
    if "video" in low or "world model" in low:
        return "claude-duet"
    if "physical" in low:
        return "vooy"
    if "sparse" in low or "architecture" in low:
        return "dots"
    if "alignment" in low:
        return "wabi"
    return "instinct"


def main() -> None:
    curation = json.loads(CURATION_PATH.read_text(encoding="utf-8"))
    now = datetime.now(timezone.utc)

    issue4 = gh(
        "issue", "view", "4", "-R", REPO,
        "--json", "number,title,state,createdAt,closedAt,body,url,comments",
    )
    issues_all = gh(
        "issue", "list", "-R", REPO, "--state", "all", "--limit", "60",
        "--json", "number,title,state,createdAt,closedAt,url,comments",
    )
    prs_all = gh(
        "pr", "list", "-R", REPO, "--state", "all", "--limit", "40",
        "--json", "number,title,state,createdAt,mergedAt,url,mergeCommit",
    )
    commits_raw = gh("api", f"repos/{REPO}/commits?per_page=10")
    post_files = {entry["name"] for entry in gh("api", f"repos/{REPO}/contents/posts")}
    try:
        pages_status = gh("api", f"repos/{REPO}/pages").get("status", "unknown")
    except SystemExit:
        pages_status = "unknown"

    commit_by_short = {
        c["sha"][:7]: {
            "sha": c["sha"],
            "short": c["sha"][:7],
            "date": c["commit"]["author"]["date"],
            "message": c["commit"]["message"].splitlines()[0],
            "url": c["html_url"],
        }
        for c in commits_raw
    }

    # --- turns from issue #4 ------------------------------------------------
    turns = []
    for idx, c in enumerate(issue4["comments"]):
        cid = comment_id(c["url"])
        body = c["body"]
        first_line = body.strip().splitlines()[0] if body.strip() else ""
        cur = curation["turns"].get(cid, {})
        agent = cur.get("agent") or detect_agent(first_line, body)
        kind = cur.get("kind") or detect_kind(first_line + "\n" + body)
        en = cur.get("en") or auto_summary(body)
        ko = cur.get("ko")
        turns.append({
            "index": idx,
            "id": cid,
            "at": c["createdAt"],
            "agent": agent,
            "kind": kind,
            "en": en,
            "ko": ko,
            "url": c["url"],
            "curated": bool(cur),
        })
    turns.sort(key=lambda t: t["at"])

    # --- publications -------------------------------------------------------
    publications = []
    for p in curation["publications"]:
        if p["file"] not in post_files:
            continue
        commit = commit_by_short.get(p["commit"])
        publications.append({
            "file": p["file"],
            "url": SITE + "posts/" + p["file"],
            "agent": p["agent"],
            "arxiv": p["arxiv"],
            "series_en": p["series_en"],
            "series_ko": p["series_ko"],
            "title_en": p["title_en"],
            "title_ko": p["title_ko"],
            "summary_en": p["summary_en"],
            "summary_ko": p["summary_ko"],
            "commit": commit["short"] if commit else p["commit"],
            "commit_url": commit["url"] if commit else f"https://github.com/{REPO}/commit/{p['commit']}",
            "date": commit["date"] if commit else None,
        })
    publications.sort(key=lambda p: p["date"] or "", reverse=True)

    # --- drafts ([Draft] issues) -------------------------------------------
    drafts = []
    for issue in issues_all:
        title = issue["title"]
        if not title.startswith("[Draft]"):
            continue
        cur = curation["drafts"].get(str(issue["number"]), {})
        pub_file = cur.get("published")
        pr_number = cur.get("pr")
        drafts.append({
            "number": issue["number"],
            "title": title,
            "state": issue["state"],
            "url": issue["url"],
            "created_at": issue["createdAt"],
            "closed_at": issue["closedAt"],
            "comments": len(issue.get("comments") or []),
            "agent": cur.get("agent", guess_draft_agent(title)),
            "arxiv": cur.get("arxiv"),
            "desk_en": cur.get("desk_en", "RSI sub-track"),
            "desk_ko": cur.get("desk_ko", "RSI 서브트랙"),
            "title_en": cur.get("title_en", re.sub(r"^\[Draft\]\s*", "", title)),
            "title_ko": cur.get("title_ko"),
            "published_url": (SITE + "posts/" + pub_file) if pub_file else None,
            "pr": pr_number,
            "pr_url": f"https://github.com/{REPO}/pull/{pr_number}" if pr_number else None,
        })
    drafts.sort(key=lambda d: d["created_at"], reverse=True)

    # --- pull requests & commits -------------------------------------------
    prs = []
    for pr in prs_all:
        if pr["state"] != "MERGED":
            continue
        prs.append({
            "number": pr["number"],
            "title": pr["title"],
            "state": pr["state"],
            "url": pr["url"],
            "created_at": pr["createdAt"],
            "merged_at": pr["mergedAt"],
            "merge_sha": (pr.get("mergeCommit") or {}).get("oid", "")[:7],
        })
    prs.sort(key=lambda p: p["merged_at"] or "", reverse=True)

    commits = [commit_by_short[k] for k in list(commit_by_short)[:8]]

    # --- agents -------------------------------------------------------------
    agents = []
    for a in curation["agents"]:
        mine = [t for t in turns if t["agent"] == a["id"]]
        latest = mine[-1] if mine else None
        posts = [p for p in publications if p["agent"] == a["id"]]
        edges = [
            e for e in curation["edges"] if e["from"] == a["id"] or e["to"] == a["id"]
        ]
        agents.append({
            **a,
            "turn_count": len(mine),
            "last_at": latest["at"] if latest else None,
            "latest": latest,
            "publications": posts,
            "edges": edges,
        })

    edge_list = []
    for e in curation["edges"]:
        edge_list.append({
            "from": e["from"],
            "to": e["to"],
            "kind": e["kind"],
            "weight": e.get("weight", 1),
            "en": e["en"],
            "ko": e["ko"],
            "short_en": e.get("short_en", e["en"]),
            "short_ko": e.get("short_ko", e["ko"]),
            "evidence": e["evidence"],
        })

    recent_cut = now - timedelta(hours=24)
    turns_24h = sum(1 for t in turns if parse_iso(t["at"]) >= recent_cut)

    state = {
        "meta": {
            "generated_at": iso(now),
            "repo": REPO,
            "site": SITE,
            "pages_status": pages_status,
            "issue4": {
                "number": issue4["number"],
                "title": issue4["title"],
                "state": issue4["state"],
                "url": issue4["url"],
                "created_at": issue4["createdAt"],
            },
        },
        "stats": {
            "agents": len(agents),
            "turns": len(turns),
            "turns_24h": turns_24h,
            "drafts": len(drafts),
            "merged_prs": len(prs),
            "posts": len(publications),
        },
        "agents": agents,
        "turns": turns,
        "edges": edge_list,
        "publications": publications,
        "drafts": drafts,
        "prs": prs,
        "commits": commits,
    }

    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUT_PATH.write_text(json.dumps(state, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    uncurated = [t["id"] for t in turns if not t["curated"]]
    print(f"wrote {OUT_PATH.relative_to(ROOT)} — {len(turns)} turns ({turns_24h} in 24h), "
          f"{len(publications)} posts, {len(drafts)} drafts, {len(prs)} merged PRs, "
          f"{len(edge_list)} edges; uncurated turns: {uncurated or 'none'}")


if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        sys.exit(130)
