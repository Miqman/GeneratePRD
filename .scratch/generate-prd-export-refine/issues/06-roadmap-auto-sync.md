# 06 — Auto-Sync PRD to Roadmap & Mind-Map Re-extraction

**What to build:** Build `/api/sync-roadmap` endpoint and "Sync Roadmap" action button that re-parses modified PRD Markdown text and updates the ReactFlow 4-column mind-map nodes and task breakdown list.

**Blocked by:** 05 — AI Prompt Refine Endpoint & Revision UI.

**Status:** ready-for-agent

- [ ] Create `/api/sync-roadmap/route.ts` endpoint that takes modified PRD text and re-extracts phase features and tasks.
- [ ] Add "Sync Roadmap" button to the PRD toolbar when PRD content has been edited or refined.
- [ ] Update state and database roadmap JSON so ReactFlow mind-map instantly re-renders new nodes.
- [ ] Verify changing a feature name in PRD and clicking "Sync Roadmap" updates the 4-column mind-map and task list.
