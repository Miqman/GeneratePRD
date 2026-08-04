# 02 — PDF Print View & Document PDF Export

**What to build:** Implement print CSS styling (`@media print`) and a PDF export option in the Export menu that renders a clean corporate document view without navigation headers, sidebars, or action buttons, allowing users to save/print as high-resolution PDF.

**Blocked by:** 01 — Markdown Export Utility & Export Header Dropdown.

**Status:** ready-for-agent

- [ ] Add `@media print` CSS utility classes to hide navigation UI, tabs, and action buttons during print.
- [ ] Add "Download / Print PDF" option in the Export dropdown in `app/prd/[id]/page.tsx`.
- [ ] Verify print preview displays a clean, multi-page document layout with proper page breaks and legible typography.
