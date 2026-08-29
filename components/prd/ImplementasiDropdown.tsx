"use client";

import { useState } from "react";
import { ChevronDown, Download, Archive, Terminal, Check, Loader2, Printer } from "lucide-react";
import type { RoadmapFeature, PrdTask } from "@/lib/types";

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
      const apiBase = window.location.origin;
      const agentKey = process.env.NEXT_PUBLIC_AGENT_API_KEY || "dev-agent-key";
      const prdEndpoint = `${apiBase}/api/prd/${sessionId}`;
      const nextEndpoint = `${apiBase}/api/prd/${sessionId}/tasks/next`;
      const patchEndpoint = `${apiBase}/api/prd/${sessionId}/tasks/<TASK_ID>`;

      const prompt = [
        `Kamu akan mengerjakan task dari PRD "${title}".`,
        ``,
        `Langkah 1 — Baca PRD lengkap (sekali saja, untuk konteks):`,
        `curl -s "${prdEndpoint}" -H "X-Agent-Key: ${agentKey}" | jq .session`,
        ``,
        `Langkah 2 — LOOP: kerjakan SATU task per satu, BERHENTI tiap ganti fase.`,
        `Server yang menentukan task berikutnya (urutan UI-first sudah diatur otomatis).`,
        `Kamu TIDAK perlu melihat seluruh backlog.`,
        ``,
        `Ulangi siklus ini:`,
        `  # 1. Ambil satu task berikutnya`,
        `  curl -s "${nextEndpoint}" -H "X-Agent-Key: ${agentKey}"`,
        `      # respons: { done, task:{id,title,description,phase,blockedBy,acceptanceCriteria,...}, progress:{done,total,currentPhase,...} }`,
        `      # kalau "done": true → SEMUA task selesai. BERHENTI dan lapor ke user.`,
        ``,
        `      # ⛔ CHECKPOINT (sebelum mulai task): bandingkan "phase" task ini`,
        `      #    dengan task yang BARUSAN selesai. Kalau phase BERBEDA → JANGAN mulai.`,
        `      #    BERHENTI, lapor apa yang sudah beres (mis. "✅ Fase 1 selesai — coba`,
        `      #    dulu di browser"), lalu TUNGGU user bilang "lanjut".`,
        `      #    Task PERTAMA di sesi ini (belum ada task sebelumnya) BUKAN checkpoint → langsung kerjakan.`,
        ``,
        `  # 2. Tandai mulai`,
        `  curl -X PATCH "${patchEndpoint.replace("<TASK_ID>", "<id dari respons task next>")}" \\`,
        `    -H "X-Agent-Key: ${agentKey}" -H "Content-Type: application/json" \\`,
        `    -d '{"status": "dikerjakan"}'`,
        ``,
        `  # 3. Kerjakan task: eksplorasi kode, ikuti pola yang ada, implementasi`,
        `  →  Gunakan title + description + acceptanceCriteria dari respons task next.`,
        `  →  JANGAN buka atau kerjakan task lain sebelum ini selesai.`,
        ``,
        `  # 4. Tandai selesai (atau gagal)`,
        `  curl -X PATCH "${patchEndpoint.replace("<TASK_ID>", "<id>")}" \\`,
        `    -H "X-Agent-Key: ${agentKey}" -H "Content-Type: application/json" \\`,
        `    -d '{"status": "selesai"}'   # atau "gagal" jika terblokir`,
        ``,
        `  # 5. Kembali ke langkah ambil task berikutnya`,
        ``,
        `Kalau ke-block: tandai "gagal", lanjut ke task next berikutnya.`,
        ``,
        `Kenapa satu per satu: tiap task dapat konteks bersih & fokus penuh → hasil lebih tajam.`,
        `Kenapa berhenti tiap fase: user bisa verifikasi hasil tiap fase (mis. klik-klik UI`,
        `di atas data tiruan) sebelum agent lanjut ke fase berikutnya.`,
        `Percayakan urutan ke endpoint "task next" — jangan borong banyak task sekaligus.`,
        ``,
        `PRD Snapshot (konteks singkat):`,
        `---`,
        prdContent.slice(0, 800),
        `---`,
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
