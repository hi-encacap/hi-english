---
type: "initiative"
title: "English through Articles: First Release"
okrs: ["OKR-1","OKR-2","OKR-3"]
sources: ["docs/product/vi/02.prd.md","docs/product/en/02.prd.md"]
companions: ["docs/product/en/02.prd.md"]
risk: "medium"
---

# English through Articles: First Release

## Outcome

A Vietnamese-speaking reader can understand an English article without losing their place, then recall its ideas and recognize its language in another context.

## Capabilities

| Capability | Owning epic | Outcomes |
| --- | --- | --- |
| CAP-1 | [E01: Add and resume an article](tickets/epic-add-and-resume-an-article/epic-add-and-resume-an-article.md) | OKR-1 |
| CAP-2 | [E02: Read aligned passages](tickets/epic-read-aligned-passages/epic-read-aligned-passages.md) | OKR-1, OKR-2 |
| CAP-3 | [E03: Understand a selection](tickets/epic-understand-a-selection/epic-understand-a-selection.md) | OKR-2 |
| CAP-4 | [E04: Keep an expression in context](tickets/epic-keep-an-expression-in-context/epic-keep-an-expression-in-context.md) | OKR-1, OKR-3 |
| CAP-5 | [E05: Review an article](tickets/epic-review-an-article/epic-review-an-article.md) | OKR-1, OKR-3 |

## OKRs

- **OKR-1 — Complete the reading loop:** Run both journeys on one real article. Restart and verify the article, reading position, saved item, review progress, and exact source passage.
- **OKR-2 — Understand without losing place:** For each of three articles the reader wanted to read, record whether they resume English after help without searching for their place.
- **OKR-3 — Retain ideas and English:** For each trial article, record two observations separately: recall of an author's idea and interpretation of a learned expression in a different passage before checking.

## Invariants

- **INV-1 — Source fidelity:** The app shall keep the original accessible.
- The app shall label translations, summaries and generated examples.
- Translations shall retain claims, uncertainty, tone and technical meaning.
- **INV-2 — Passage identity:** Passage references shall resolve to the same original occurrence across sessions and reading modes.
- **INV-3 — Durable learning:** The library shall retain articles, reading positions, saved items and review progress between sessions.
- **INV-4 — Provider credentials:** The server shall keep provider credentials out of the client.
- **INV-5 — Attribution:** The app shall retain supplied attribution and respect source access and copyright.

## Done when

Pass OKR-1 using both journeys, saving the second occurrence of a repeated expression and reaching it from review. Record OKR-2 and OKR-3 separately for the three-article trial; neither a translation nor a save count demonstrates learning. No numeric learning threshold is specified.

## Boundaries

E01 owns original passages and reading position. E02 and E03 consume passage context for translation and assistance; E04 attaches the chosen item to its source; E05 consumes that reference and keeps separate review progress. AI output is never the source of truth.

Defer URL and document import, metadata extraction, topic/CEFR/status browsing, exercise banks, listening, dictation, scheduled spaced review and cross-article practice.

## References

[Vietnamese PRD](../../docs/product/vi/02.prd.md) · [First-release PRD](../../docs/product/en/02.prd.md)

## Notes

Decision: 2026-12-09 — Adopt the five PRD epics in order. Detail only the missing E01 behavior; keep E02–E05 at epic level.
