---
id: 2
type: "story"
title: "Resume each article where reading stopped"
covers: ["E01-REQ-03","E01-REQ-04"]
okrs: ["OKR-1"]
invariants: ["INV-2","INV-3"]
context: ["docs/product/en/02.prd.md","_bmad-output/initiative-english-through-articles/tickets/epic-add-and-resume-an-article/epic-add-and-resume-an-article.md"]
after: [1]
hitl: false
risk: "medium"
parent: "epic-add-and-resume-an-article"
refined: false
---

# Resume each article where reading stopped

## Description

Readers continue each article independently without having to locate the last paragraph again.

## Requirements

- **E01-REQ-03 (OKR-1):** When the reader reopens an article from the library, the app shall display that article's last reading passage across sessions.
- **E01-REQ-04:** If an article has no recorded reading position, then the app shall open it at its beginning.

## Verification

**Input and action:** Read A to the second occurrence, read B to a different passage, then close and restart the app. Open both from the library. Move A again and repeat.

**Accept if:** Each article opens with its own last passage visible; A's newer stop replaces its earlier one. A new article and a legacy article without history start at the beginning.

## Invariants & Boundaries

INV-2 — Passage identity; INV-3 — Durable learning. Resume ordinary reading; do not record review progress.

## References

[Parent epic: requirements](../epic-add-and-resume-an-article.md#requirements) · [First-release PRD](../../../../../docs/product/en/02.prd.md)
