# English through Articles

A personal English–Vietnamese reader for articles you want to understand. Get help with a difficult passage as you read, save an expression with its original sentence, and try using it in a new context a few days later.

Ứng dụng đọc song ngữ Anh–Việt dành cho những bài viết bạn thật sự muốn hiểu. Khi gặp đoạn khó, bạn có thể xem giải thích ngay trong bài, lưu một cách diễn đạt cùng câu gốc rồi thử dùng lại vài ngày sau.

## Product brief · Tài liệu sản phẩm

| English | Tiếng Việt |
| --- | --- |
| [Read the product brief](docs/en/prd/01.brief.md) | [Đọc bản mô tả sản phẩm](docs/vi/prd/01.brief.md) |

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
