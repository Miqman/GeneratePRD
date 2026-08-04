# Spec: GeneratePRD Output Quality, Live Editing & Tracer-Bullet Ticket Export System

## Problem Statement

Users of the GeneratePRD application want high-quality, actionable PRD documents that can serve as direct blueprints for AI coding agents. Currently:
1. Document export options are limited, making it difficult to download clean Markdown/PDF files or convert roadmap tasks directly into structured tickets for developer workflows.
2. Users cannot easily edit or refine generated PRD text directly in the UI or ask AI to revise specific sections.
3. Roadmap tasks lack explicit dependency tracking ("blocking edges"), preventing automated AI agents from knowing which task blocks another.

## Solution

Build an end-to-end Export, Live Editing, and Tracer-Bullet Ticket Generation System in GeneratePRD:
1. **Export System**: Add an Export dropdown in the PRD Viewer to download `.md` files, render/print clean PDF documents, and export roadmap tasks into dependency-linked tracer-bullet tickets.
2. **Hybrid Live Editing**: Provide inline live Markdown editing alongside an AI Refine chat prompt to dynamically rewrite or expand PRD sections with auto-sync to the Roadmap mind-map.
3. **Tracer-Bullet Task Extraction**: Generate structured tracer-bullet tickets with vertical slices, explicit "Blocked by" edges, user stories, and acceptance criteria.

## User Stories

1. As a product creator, I want to export the entire PRD and roadmap as a clean `.md` file, so that I can commit it directly into my Git repository.
2. As a software developer, I want to download a beautifully formatted PDF version of the PRD, so that I can share it with non-technical stakeholders.
3. As an AI prompt engineer, I want to export the roadmap tasks as tracer-bullet tickets with explicit dependency links ("Blocked by"), so that my AI coding agents (Cursor/Claude Code/Antigravity) can execute tasks in the exact required order.
4. As a product manager, I want to edit PRD sections directly in a live Markdown editor, so that I can fix typos or tweak requirements manually.
5. As a product manager, I want to prompt the AI to refine or expand specific PRD sections (e.g., "Add Payment Gateway to Phase 1"), so that the document updates intelligently without manual rewriting.
6. As a developer, I want a "Sync Roadmap" action after updating the PRD, so that the 4-column mind-map and task list automatically update to reflect PRD changes.

## Implementation Decisions

### 1. Export Component & API Services
- **Markdown Exporter (`lib/export/markdown.ts`)**: Utility function to compile PRD metadata, sections, roadmap phases, sub-features, and task lists into a single GitHub-Flavored Markdown string with download trigger.
- **PDF Printer / Exporter (`components/prd/ExportPdfModal.tsx`)**: Client component utilizing print CSS media queries `@media print` and a dedicated clean-print view to generate high-resolution PDFs without UI controls.
- **Ticket Exporter API (`app/api/export-tickets/route.ts`)**: Server endpoint that formats roadmap tasks into tracer-bullet Markdown ticket files under `.scratch/` or downloadable zip archive, specifying `Blocked by` ticket references and acceptance criteria.

### 2. Live Editing & AI Refine Controls
- **Live Markdown Editor Component (`components/prd/PRDEditor.tsx`)**: Split-view / Toggle-view editor allowing inline editing of PRD text.
- **AI Refine Endpoint (`app/api/refine/route.ts`)**: API endpoint taking current PRD content + user revision prompt, returning updated PRD text.
- **Roadmap Sync Service (`app/api/sync-roadmap/route.ts`)**: Endpoint that re-parses modified PRD markdown and updates the stored roadmap JSON & ReactFlow nodes.

### 3. Database & State Schema Updates
- **`prd_versions` schema updates**: Store version history when PRD is refined or edited.

## Testing Decisions

- **Seam**: Test at the API & export transformation utility level (`lib/export/markdown.ts` & `/api/export-tickets`).
- **External Behavior Verification**:
  1. Verify generated Markdown contains all PRD headings, Mermaid diagrams, and task descriptions without syntax errors.
  2. Verify exported tickets contain valid `Blocked by` edges forming a DAG (Directed Acyclic Graph) with no circular dependencies.
  3. Verify AI refine endpoint successfully preserves un-edited sections while modifying requested features.

## Out of Scope

- Third-party OAuth connection to private Jira enterprise servers (GitHub Issues & local ticket files will be supported initially).
- Real-time multi-user collaborative cursor editing (Google Docs style).

## Further Notes

This spec directly implements the outputs of the `/grill-me` session and aligns with the Matt Pocock skill standards (`/to-spec` and `/to-tickets`).
