# English through Articles

A personal English–Vietnamese reader for articles you want to understand. Get help with a difficult passage as you read, save an expression with its original sentence, and try using it in a new context a few days later.

Ứng dụng đọc song ngữ Anh–Việt dành cho những bài viết bạn thật sự muốn hiểu. Khi gặp đoạn khó, bạn có thể xem giải thích ngay trong bài, lưu một cách diễn đạt cùng câu gốc rồi thử dùng lại vài ngày sau.

## Product documents · Tài liệu sản phẩm

| English | Tiếng Việt |
| --- | --- |
| [Product brief](docs/product/en/01.brief.md) | [Bản mô tả sản phẩm](docs/product/vi/01.brief.md) |
| [First-release PRD](docs/product/en/02.prd.md) | [PRD bản đầu](docs/product/vi/02.prd.md) |

## Run locally · Chạy trên máy

Use Node.js 24 and npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open [the library](http://localhost:3000), choose **Add article**, paste a title and some English text, then save it. The article opens in the reader and stays in the library after a restart.

Mở [thư viện](http://localhost:3000), chọn **Add article**, nhập tiêu đề và dán nội dung tiếng Anh. Lưu xong có thể đọc ngay hoặc mở lại từ thư viện ở buổi sau.

Next.js App Router serves the React pages and handles saves through a Server Action. SQLite stores articles in `data/library.sqlite`, created on first use. Set `HI_ENGLISH_DB_PATH` to use another writable file. The app runs locally with a persistent filesystem.

| Command | Purpose |
| --- | --- |
| `npm run lint` | Check source files with ESLint |
| `npm run typecheck` | Generate route types and check TypeScript |
| `npm run build` then `npm start` | Build and run the production app |

## Daedalus

The project uses the [opencacap/daedalus marketplace](https://github.com/opencacap/daedalus). Both editors use the revision and plugin list in the [project settings](.claude/settings.json).

- **Codex CLI** — Run `npm run setup:daedalus` once per Codex installation. Verify with `codex plugin list --marketplace daedalus`, then open a new session in this repository.
- **Claude Code** — Open this repository and accept the project marketplace and plugin prompts. The settings enable the same six plugins.

| Plugins | Role in this project |
| --- | --- |
| `daedalus-nextjs`, `daedalus-typescript` | App Router, server-side code, and shared types |
| `daedalus-react`, `daedalus-frontend` | Reader UI, accessibility, and browser testing |
| `daedalus-core` | Code review using the [project checks and briefs](docs/agents/code-review.md) |
| `daedalus-writing` | Editing English and Vietnamese documentation |

## Product skills

This project uses four specialists from [BMAD Method v7.2.1](https://github.com/bmad-code-org/BMAD-METHOD/tree/v7.2.1). Run `npm run setup:product-skills` from the repository root with Node.js, Git, and [uv](https://docs.astral.sh/uv/) available. It restores the [locked skills](skills-lock.json) for Codex and Claude Code and initializes BMAD's project runtime. Open a fresh session in this repository to use them.

| Role | Skill | Ví dụ cho hi-english |
| --- | --- | --- |
| Mary · Business Analyst | `bmad-agent-analyst` | Đọc brief tiếng Việt, chỉ ra giả định nào về việc tra từ giữa bài cần kiểm chứng trước. |
| John · Product Manager | `bmad-agent-pm` | Từ brief, viết PRD cho việc lưu cụm từ kèm câu gốc. Chốt phạm vi bản đầu và tiêu chí thành công. |
| Sofia · Product Owner | `bmad-agent-po` | Tách PRD đó thành user story, viết tiêu chí chấp nhận và xếp thứ tự theo phụ thuộc. |
| Sally · UX Designer | `bmad-agent-ux-designer` | Vẽ luồng chọn một cụm từ, xem nghĩa rồi quay lại đúng đoạn đang đọc trên điện thoại. |

For example, start with `$bmad-agent-analyst` in Codex or `/bmad-agent-analyst` in Claude Code. Point it to [the Vietnamese brief](docs/product/vi/01.brief.md). BMAD writes new planning artifacts under `_bmad-output/` by default. The [project configuration](_bmad/config.toml) points design work to the app's existing CSS.

The installation includes the four roles, their module records, the setup and document tools, and Mary's brainstorming and research tools. Dean Peters' library also covers PRDs, stories, and journey maps. Anthropic's Product Management plugin covers specs, research, and prioritization. BMAD covers those needs here in one workflow. [Dean Peters' skill catalog](https://github.com/deanpeters/Product-Manager-Skills/tree/837706eb44961c80c651652d7fe6c06dfd10a78c/skills) · [Anthropic's Product Management plugin](https://github.com/anthropics/knowledge-work-plugins/tree/ac1fedc80c3113d3e2dee55b7c5a17ff887d0c25/product-management)
