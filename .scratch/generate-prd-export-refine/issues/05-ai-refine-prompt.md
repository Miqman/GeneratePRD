# 05 — AI Prompt Refine Endpoint & Revision UI

**What to build:** Build an AI Refine chat input bar in PRD Viewer and `/api/refine` endpoint that allows users to prompt the AI to revise, expand, or rewrite specific sections of the PRD (e.g. "Add Stripe payment gateway to Phase 1").

**Blocked by:** 04 — Inline Live PRD Markdown Editor UI.

**Status:** ready-for-agent

- [ ] Create `/api/refine/route.ts` API endpoint taking current PRD text and user revision prompt.
- [ ] Add "Refine with AI" input drawer/bar at the bottom of the PRD Viewer.
- [ ] Render a diff view or status indicator while AI processes requested document changes.
- [ ] Verify submitting a revision prompt (e.g., "Add OAuth Login requirement") updates the PRD document accurately.
