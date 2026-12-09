---
id: 3
type: "story"
title: "Keep optional source attribution"
covers: ["E01-REQ-05","E01-REQ-06","E01-REQ-07"]
okrs: ["OKR-1"]
invariants: ["INV-1","INV-3","INV-5"]
context: ["docs/product/en/02.prd.md","_bmad-output/initiative-english-through-articles/tickets/epic-add-and-resume-an-article/epic-add-and-resume-an-article.md"]
after: []
hitl: false
risk: "low"
parent: "epic-add-and-resume-an-article"
refined: false
---

# Keep optional source attribution

## Description

Readers can identify where an article came from without importing it from the web.

## Requirements

- **E01-REQ-05:** When the reader supplies a source URL with pasted text, the app shall retain the URL as attribution across sessions.
- **E01-REQ-06:** If the reader omits the URL, then the app shall accept an otherwise valid title and body.
- **E01-REQ-07:** When the reader adds a source URL, the app shall use only the pasted text as the article body.

## Verification

**Input and action:** Save a title and pasted text with a test HTTPS source with a request log; restart and reopen. Repeat without a URL, then try a URL with an empty body.

**Accept if:** The first article displays the supplied source link and pasted text and its source receives no requests during saving or reopening. The second opens without attribution. URL alone does not create an article.

## Invariants & Boundaries

INV-1 — Source fidelity; INV-3 — Durable learning; INV-5 — Attribution. Keep existing title and body validation; a source link is not an import command.

## References

[Parent epic: requirements](../epic-add-and-resume-an-article.md#requirements) · [First-release PRD](../../../../../docs/product/en/02.prd.md)
