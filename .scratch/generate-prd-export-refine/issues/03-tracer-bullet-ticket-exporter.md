# 03 — Tracer-Bullet Ticket Exporter API & Ticket Files Generator

**What to build:** Build `/api/export-tickets` endpoint and Export dropdown option that converts roadmap tasks into dependency-linked tracer-bullet Markdown ticket files with `Blocked by` references, vertical slice definitions, and acceptance criteria following Matt Pocock `/to-tickets` standard.

**Blocked by:** 01 — Markdown Export Utility & Export Header Dropdown.

**Status:** ready-for-agent

- [ ] Create `/api/export-tickets/route.ts` API endpoint to accept PRD ID and roadmap task list.
- [ ] Format tasks into structured tracer-bullet Markdown files under `.scratch/<slug>/issues/<NN>-<task-slug>.md` with explicit `Blocked by` dependency links.
- [ ] Add "Export Tracer-Bullet Tickets (.zip / Local)" option in Export dropdown menu.
- [ ] Verify generated ticket files contain valid `Blocked by` references and Given/When/Then acceptance criteria.
