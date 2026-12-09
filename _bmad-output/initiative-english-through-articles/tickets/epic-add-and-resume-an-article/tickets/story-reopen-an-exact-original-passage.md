---
id: 1
type: "story"
title: "Reopen an exact original passage"
covers: ["E01-REQ-01","E01-REQ-02"]
okrs: ["OKR-1"]
invariants: ["INV-1","INV-2","INV-3"]
context: ["docs/product/en/02.prd.md","_bmad-output/initiative-english-through-articles/tickets/epic-add-and-resume-an-article/epic-add-and-resume-an-article.md"]
after: []
hitl: false
risk: "medium"
parent: "epic-add-and-resume-an-article"
refined: false
---

# Reopen an exact original passage

## Description

Readers can return to a specific passage even if another passage uses the same words.

## Requirements

- **E01-REQ-01:** When a passage reference opens, the app shall display the referenced occurrence of the original passage.
- **E01-REQ-02:** When a pre-release article opens, the app shall provide stable passage references without requiring a new save.

## Verification

**Input and action:** Use both a new article and an existing library record with two paragraphs containing the same expression. Open the second passage by its reference after a restart.

**Accept if:** The reference targets the second occurrence, even if both paragraphs fit on screen. Both references remain distinct; the title, article link, original text and paragraph order are unchanged.

## Invariants & Boundaries

INV-1 — Source fidelity; INV-2 — Passage identity; INV-3 — Durable learning. Do not build translation, saved items or review to prove a passage reference.

## References

[Parent epic: requirements](../epic-add-and-resume-an-article.md#requirements) · [First-release PRD](../../../../../docs/product/en/02.prd.md)
