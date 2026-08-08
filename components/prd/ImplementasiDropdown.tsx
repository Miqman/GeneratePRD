"use client";

import { useState } from "react";
import { ChevronDown, Download, Archive, Terminal, Check, Loader2, Printer } from "lucide-react";
import type { PRDVersion, RoadmapFeature, PrdTask } from "@/lib/types";

interface ImplementasiDropdownProps {
  sessionId: string;
  prdContent: string;
  title: string;
  language: "id" | "en";
}

export function ImplementasiDropdown({ sessionId, prdContent, title, language }: ImplementasiDropdownProps) {
  const [open, setOpen] = useState(false);
  const [loadingZip, setLoadingZip] = useState(false);
  const [loadingPrompt, setLoadingPrompt] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const downloadPRD = () => {
    const blob = new Blob([prdContent], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${title.replace(/[^a-z0-9-]/gi, "-").toLowerCase()}-prd.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setOpen(false);
  };

  const downloadZip = async () => {
    setLoadingZip(true);
    setOpen(false);
    try {
      // Dynamically import jszip
      const JSZip = (await import("jszip")).default;
      const zip = new JSZip();

      // Add PRD.md
      zip.file("PRD.md", prdContent);

      // Fetch features and tasks
      const [featRes, taskRes] = await Promise.all([
        fetch(`/api/prd/${sessionId}/roadmap`),
        fetch(`/api/prd/${sessionId}/tasks`),
      ]);

      if (featRes.ok) {
        const { features } = await featRes.json() as { features: RoadmapFeature[] };
        const featFolder = zip.folder("features");
        features.forEach((f: RoadmapFeature, i: number) => {
          const idx = String(i + 1).padStart(2, "0");
          const slug = f.name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
          const content = [
            `# ${f.name}`,
            `\n**Fase:** ${f.phase} | **Prioritas:** ${f.priority}`,
            `\n## Deskripsi\n${f.description}`,
            `\n## Tujuan\n${f.goal}`,
            `\n## Selesai Bila\n${(f.doneWhen || []).map((d: string) => `- ${d}`).join("\n")}`,
            `\n## Sub-fitur\n${(f.subFeatures || []).map((s: { name: string; description: string }) => `### ${s.name}\n${s.description}`).join("\n\n")}`,
          ].join("\n");
          featFolder?.file(`${idx}-${slug}.md`, content);
        });
      }

      if (taskRes.ok) {
        const { tasks } = await taskRes.json() as { tasks: PrdTask[] };
        zip.file("tasks.json", JSON.stringify(tasks, null, 2));

        // Generate Tracer-Bullet Ticket files under tickets/
        const ticketsFolder = zip.folder("tickets");
        tasks.forEach((t: PrdTask, i: number) => {
          const num = String(i + 1).padStart(2, "0");
          const slug = t.title.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
          const blockerText = t.blockedBy && t.blockedBy.length > 0
            ? t.blockedBy.map((b) => `- ${b}`).join("\n")
            : "None — can start immediately";
          const criteriaLines = t.acceptanceCriteria && t.acceptanceCriteria.length > 0
            ? t.acceptanceCriteria.map((c) => `- [ ] ${c}`).join("\n")
            : `- [ ] Build end-to-end implementation for ${t.title}\n- [ ] Verify behavior and edge cases pass tests`;

          const ticketContent = [
            `# ${num} — ${t.title}`,
            ``,
            `**What to build:** ${t.description}`,
            ``,
            `**Feature:** ${t.featureName || "Core"} | **Priority:** ${t.priority}`,
            ``,
            `**Blocked by:**`,
            blockerText,
            ``,
            `**Status:** ready-for-agent`,
            ``,
            `## Acceptance Criteria`,
            criteriaLines,
          ].join("\n");

          ticketsFolder?.file(`${num}-${slug}.md`, ticketContent);
        });
      }

      const blob = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${title.replace(/[^a-z0-9-]/gi, "-").toLowerCase()}-bundle.zip`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("ZIP generation failed:", err);
      alert("Gagal membuat ZIP. Pastikan package jszip terpasang.");
    } finally {
      setLoadingZip(false);
    }
  };

  const printPdf = () => {
    setOpen(false);
    setTimeout(() => window.print(), 100);
  };

  const copyAgentPrompt = async () => {
    setLoadingPrompt(true);
    try {
      const taskRes = await fetch(`/api/prd/${sessionId}/tasks`);
      const tasks: PrdTask[] = taskRes.ok ? (await taskRes.json()).tasks : [];
      const apiBase = window.location.origin;
      const agentKey = process.env.NEXT_PUBLIC_AGENT_API_KEY || "dev-agent-key";

      const taskList = tasks
        .filter((t) => t.status === "belum_mulai" || t.status === "dikerjakan")
        .slice(0, 25)
        .map((t, i) => {
          const blockedBy = t.blockedBy && t.blockedBy.length > 0
            ? `\n- **Blocked by:** ${t.blockedBy.join(", ")}`
            : "\n- **Blocked by:** None — can start immediately";
          const criteria = t.acceptanceCriteria && t.acceptanceCriteria.length > 0
            ? `\n- **Acceptance Criteria:**\n${t.acceptanceCriteria.map((c) => `  - [ ] ${c}`).join("\n")}`
            : "";
          return `### Task ${i + 1}: ${t.title}\n- **ID:** \`${t.id}\`\n- **Feature:** ${t.featureName}\n- **Priority:** ${t.priority}\n- **Description:** ${t.description}${blockedBy}${criteria}`;
        })
        .join("\n\n");

      const prompt = [
        `# 🤖 AI AGENT EXECUTION INSTRUCTIONS`,
        `> **Project:** ${title}`,
        `> **Role:** Senior Software Engineer & Agentic Coder`,
        `> **Goal:** Implement the tasks below in order and update task status via API.`,
        ``,
        `---`,
        ``,
        `## 📄 PRD Executive Summary`,
        prdContent.slice(0, 1500),
        `... [Ringkasan PRD]`,
        ``,
        `---`,
        ``,
        `## 🎨 UI-First Implementation Order`,
        `Tasks are pre-ordered using UI-First methodology. You MUST follow this sequence:`,
        `1. **UI Shell** — Build static layout with mock/hardcoded data first. No real API calls yet. Goal: the page is visible and reviewable immediately.`,
        `2. **UI + API Connected** — Replace mock data with real API endpoints. Schema + endpoint + UI wired in one slice.`,
        `3. **Core Interactions** — Forms, mutations, validation, optimistic updates.`,
        `4. **Edge Cases & Polish** — Error states, empty states, loading skeletons, mobile responsiveness.`,
        `5. **Integrations & Side Effects** — Emails, webhooks, background jobs — only after core UI is stable.`,
        ``,
        `> This order ensures the product is always demoable, and UI can be reviewed before backend is complete.`,
        ``,
        `---`,
        ``,
        `## 📋 Task Queue (${tasks.length} total tasks)`,
        taskList || "(Belum ada task — silakan generate roadmap/tasks lebih dahulu)",
        ``,
        `---`,
        ``,
        `## 🔄 Real-Time Status Synchronization API`,
        `Setiap kali kamu mulai atau menyelesaikan suatu task, kamu WAJIB meng-update statusnya via API:`,
        ``,
        `- **API Endpoint:** \`PATCH ${apiBase}/api/prd/${sessionId}/tasks/<TASK_ID>\``,
        `- **Headers:** \`X-Agent-Key: ${agentKey}\`, \`Content-Type: application/json\``,
        `- **Status Enum:** \`belum_mulai\` | \`dikerjakan\` | \`selesai\` | \`gagal\``,
        ``,
        `### Contoh Call HTTP / cURL:`,
        `\`\`\`bash`,
        `curl -X PATCH "${apiBase}/api/prd/${sessionId}/tasks/<TASK_ID>" \\`,
        `  -H "Content-Type: application/json" \\`,
        `  -H "X-Agent-Key: ${agentKey}" \\`,
        `  -d '{"status": "selesai"}'`,
        `\`\`\``,
        ``,
        `---`,
        ``,
        `## 🚀 Workflow Langkah Demi Langkah`,
        `1. Ambil task pertama dengan status \`belum_mulai\` (ikuti urutan UI-First di atas).`,
        `2. Kirim PATCH API untuk ubah status task tersebut menjadi \`dikerjakan\`.`,
        `3. Tulis kode, buat unit test, dan pastikan fitur berjalan lancar.`,
        `4. Kirim PATCH API untuk ubah status task menjadi \`selesai\` (atau \`gagal\` jika terjadi error yang memblokir).`,
        `5. Lanjutkan ke task berikutnya.`,
      ].join("\n");

      await navigator.clipboard.writeText(prompt);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 3000);
    } catch {
      alert("Gagal menyalin ke clipboard.");
    } finally {
      setLoadingPrompt(false);
      setOpen(false);
    }
  };

  return (
    <div className="relative">
      <button
        id="implementasi-btn"
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-black font-semibold text-sm rounded-lg transition-all duration-200 hover:shadow-[0_0_16px_rgba(245,158,11,0.3)] active:scale-[0.98] cursor-pointer"
      >
        Mulai Implementasi
        <ChevronDown className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-11 w-56 rounded-xl border border-border-subtle bg-surface-container-high shadow-xl z-50 overflow-hidden animate-fade-in-up">
            {/* Download PRD */}
            <button
              onClick={downloadPRD}
              className="w-full flex items-center gap-3 px-4 py-3 text-sm text-text-primary hover:bg-surface-container transition-colors cursor-pointer"
            >
              <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
                <Download className="w-3.5 h-3.5 text-primary" />
              </div>
              <div className="text-left">
                <p className="font-medium">Download PRD</p>
                <p className="text-xs text-text-secondary">Unduh .md file</p>
              </div>
            </button>

            {/* Print / Export PDF */}
            <button
              onClick={printPdf}
              className="w-full flex items-center gap-3 px-4 py-3 text-sm text-text-primary hover:bg-surface-container transition-colors cursor-pointer"
            >
              <div className="w-7 h-7 rounded-lg bg-blue-500/10 flex items-center justify-center">
                <Printer className="w-3.5 h-3.5 text-blue-400" />
              </div>
              <div className="text-left">
                <p className="font-medium">Cetak / Export PDF</p>
                <p className="text-xs text-text-secondary">Tampilan cetak dokumen</p>
              </div>
            </button>

            {/* Download ZIP */}
            <button
              onClick={downloadZip}
              disabled={loadingZip}
              className="w-full flex items-center gap-3 px-4 py-3 text-sm text-text-primary hover:bg-surface-container transition-colors cursor-pointer disabled:opacity-60"
            >
              <div className="w-7 h-7 rounded-lg bg-secondary/10 flex items-center justify-center">
                {loadingZip ? <Loader2 className="w-3.5 h-3.5 text-secondary animate-spin" /> : <Archive className="w-3.5 h-3.5 text-secondary" />}
              </div>
              <div className="text-left">
                <p className="font-medium">Download ZIP</p>
                <p className="text-xs text-text-secondary">PRD + features + tasks</p>
              </div>
            </button>

            <div className="border-t border-border-subtle/50" />

            {/* Copy agent prompt */}
            <button
              onClick={copyAgentPrompt}
              disabled={loadingPrompt}
              className="w-full flex items-center gap-3 px-4 py-3 text-sm text-text-primary hover:bg-surface-container transition-colors cursor-pointer disabled:opacity-60"
            >
              <div className="w-7 h-7 rounded-lg bg-amber-500/10 flex items-center justify-center">
                {loadingPrompt
                  ? <Loader2 className="w-3.5 h-3.5 text-amber-400 animate-spin" />
                  : copiedPrompt
                  ? <Check className="w-3.5 h-3.5 text-primary" />
                  : <Terminal className="w-3.5 h-3.5 text-amber-400" />}
              </div>
              <div className="text-left">
                <p className="font-medium">
                  {copiedPrompt ? "Tersalin!" : "Prompt AI Agent"}
                </p>
                <p className="text-xs text-text-secondary">Copy prompt ke clipboard</p>
              </div>
            </button>
          </div>
        </>
      )}
    </div>
  );
}
