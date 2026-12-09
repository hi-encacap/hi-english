---
type: "epic"
title: "Add and resume an article"
parent: "initiative-english-through-articles"
covers: ["CAP-1"]
okrs: ["OKR-1"]
invariants: ["INV-1","INV-2","INV-3","INV-5"]
sources: ["_bmad-output/initiative-english-through-articles/initiative-english-through-articles.md","docs/product/en/02.prd.md"]
after: []
refined: true
risk: "medium"
---

# E01: Add and resume an article

## Outcome

Open a pasted article from the local library at the passage where reading stopped, with its source attribution when supplied.

## OKRs

- OKR-1 — Complete the reading loop.

## Invariants

- **INV-1 — Source fidelity:** The app shall leave the original text accessible.
- **INV-2 — Passage identity:** A passage reference shall resolve to its original occurrence across sessions and reading modes.
- **INV-3 — Durable learning:** The library shall retain articles, reading positions, saved items and review progress between sessions.
- **INV-5 — Attribution:** The library shall retain supplied source attribution.

## Current application: keep versus build

| Existing behavior to preserve | Evidence in the current application |
| --- | --- |
| Enter a title and paste text; reject missing or over-limit input; open the saved article. | [Form](../../../../src/app/articles/new/article-form.tsx) and [save action](../../../../src/app/articles/new/actions.ts). |
| Persist and list articles locally; open previous saves by article ID. | [Library storage](../../../../src/lib/articles.ts) stores only ID, title and body; [library links](../../../../src/app/page.tsx) target the article. |
| Display the original text. | The [reader](../../../../src/app/articles/%5Bid%5D/page.tsx) renders the entire body as one block. It exposes no passage reference or saved position. |

Only the gaps below are new work. Existing records are regression fixtures, not a separate import story.

## Requirements

- **E01-REQ-01:** When a passage reference opens, the app shall display the referenced occurrence of the original passage.
- **E01-REQ-02:** When a pre-release article opens, the app shall provide stable passage references without requiring a new save.
- **E01-REQ-03 (OKR-1):** When the reader reopens an article from the library, the app shall display that article's last reading passage across sessions.
- **E01-REQ-04:** If an article has no recorded reading position, then the app shall open it at its beginning.
- **E01-REQ-05:** When the reader supplies a source URL with pasted text, the app shall retain the URL as attribution across sessions.
- **E01-REQ-06:** If the reader omits the URL, then the app shall accept an otherwise valid title and body.
- **E01-REQ-07:** When the reader adds a source URL, the app shall use only the pasted text as the article body.

## Story Coverage Matrix

| Story | Requirements | Invariants |
| --- | --- | --- |
| [1. Reopen an exact original passage](tickets/story-reopen-an-exact-original-passage.md) | E01-REQ-01, E01-REQ-02 | INV-1, INV-2, INV-3 |
| [2. Resume each article where reading stopped](tickets/story-resume-each-article-where-reading-stopped.md) | E01-REQ-03, E01-REQ-04 | INV-2, INV-3 |
| [3. Keep optional source attribution](tickets/story-keep-optional-source-attribution.md) | E01-REQ-05, E01-REQ-06, E01-REQ-07 | INV-1, INV-3, INV-5 |

## Order

Prove exact passage identity first: resume depends on it. Source attribution does not depend on resume and can proceed separately. Recheck the second occurrence from review at release, not as an E01 prerequisite.

## Done when

Reopen a new article and a pre-release article. Verify the original text, source when supplied, and last passage after restarting the app.

## Boundaries

No URL fetching, file import, translation, vocabulary collection, or review.

## References

[Initiative](../../initiative-english-through-articles.md) · [PRD: E01](../../../../docs/product/en/02.prd.md#e01-add-and-resume-an-article)
