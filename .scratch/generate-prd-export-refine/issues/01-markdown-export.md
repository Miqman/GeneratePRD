# 01 — Markdown Export Utility & Export Header Dropdown

**What to build:** Add an Export dropdown menu to the PRD viewer header (`app/prd/[id]/page.tsx`) and implement a client-side Markdown compilation utility (`lib/export/markdown.ts`) that bundles PRD metadata, sections, roadmap phases, sub-features, and task lists into a single downloadable `.md` file.

**Blocked by:** None — can start immediately.

**Status:** ready-for-agent

- [ ] Create `lib/export/markdown.ts` utility function `compilePrdToMarkdown(prd, roadmap)`
- [ ] Add Export Dropdown UI in `app/prd/[id]/page.tsx` with "Download Markdown (.md)" option
- [ ] Verify clicking "Download Markdown (.md)" triggers a browser file download of `PRD-[title].md` containing clean GitHub-Flavored Markdown.
