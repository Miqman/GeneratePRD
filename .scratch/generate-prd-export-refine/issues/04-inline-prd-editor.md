# 04 — Inline Live PRD Markdown Editor UI

**What to build:** Add an "Edit Mode" toggle in the PRD Viewer (`app/prd/[id]/page.tsx`) that allows users to edit PRD text directly in an inline Markdown editor with live preview and save functionality.

**Blocked by:** None — can start immediately.

**Status:** ready-for-agent

- [ ] Create `components/prd/PRDEditor.tsx` component with raw Markdown input and preview toggle.
- [ ] Add "Edit PRD" toggle button in `app/prd/[id]/page.tsx` header/toolbar.
- [ ] Add API handler or state updater to save edited PRD content to database session.
- [ ] Verify editing text inline and saving updates the rendered PRD view immediately.
