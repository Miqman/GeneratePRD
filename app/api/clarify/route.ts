import { NextRequest, NextResponse } from "next/server";
import { getAIProvider } from "@/lib/ai/provider";

// Dynamic clarification helper for domain-specific fallbacks

function getFallbackQuestions(p: string, lang: string) {
  const isId = lang === "id";
  return isId
    ? [
        {
          text: "Siapa target pengguna utama sistem ini?",
          type: "choice",
          choices: ["Pengguna akhir individu", "Tim internal perusahaan", "Pelaku bisnis / UMKM", "Multi-tenant / beragam klien"],
        },
        {
          text: "Apa kendala utama yang ingin diselesaikan produk ini?",
          type: "open",
        },
        {
          text: "Integrasi atau sistem eksternal apa saja yang diperlukan?",
          type: "multi-choice",
          choices: ["Tidak ada (standalone)", "Payment gateway", "Notifikasi email / WhatsApp", "API pihak ketiga", "Penyimpanan cloud"],
        },
        {
          text: "Model bisnis atau monetisasi yang direncanakan?",
          type: "choice",
          choices: ["Gratis / internal tool", "Langganan bulanan (SaaS)", "Bayar per penggunaan", "One-time purchase"],
        },
      ]
    : [
        {
          text: "Who are the primary target users of this system?",
          type: "choice",
          choices: ["Individual end users", "Internal company team", "Businesses / SMEs", "Multi-tenant / various clients"],
        },
        {
          text: "What is the core problem or friction this product aims to solve?",
          type: "open",
        },
        {
          text: "What external integrations or systems are needed?",
          type: "multi-choice",
          choices: ["None (standalone)", "Payment gateway", "Email / messaging notifications", "Third-party APIs", "Cloud storage"],
        },
        {
          text: "What is the planned business or monetization model?",
          type: "choice",
          choices: ["Free / internal tool", "Monthly subscription (SaaS)", "Pay-per-use", "One-time purchase"],
        },
      ];
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { prompt, language = "id", techStack } = body;

    if (!prompt || typeof prompt !== "string" || prompt.trim().length < 10) {
      return NextResponse.json(
        { error: "Prompt minimal 10 karakter" },
        { status: 400 }
      );
    }

    const aiProvider = await getAIProvider();

    // If user already chose a tech stack, pass it as context so AI doesn't ask redundant stack questions
    const techStackContext = techStack && Array.isArray(techStack)
      ? techStack.map((s: { layer: string; technology: string }) => `${s.layer}: ${s.technology}`).join(", ")
      : undefined;

    const raw = await aiProvider.clarify(prompt.trim(), language, techStackContext);

    // Extract the JSON object from the raw output (ignoring code fences or other text)
    let cleaned = raw.trim();
    const startIdx = cleaned.indexOf("{");
    const endIdx = cleaned.lastIndexOf("}");
    if (startIdx !== -1 && endIdx !== -1 && endIdx > startIdx) {
      cleaned = cleaned.slice(startIdx, endIdx + 1);
    }

    let parsed: { needsClarification: boolean; complexity?: "simple" | "medium" | "complex"; questions?: any[] };
    try {
      parsed = JSON.parse(cleaned);

      // Validasi struktur minimal
      if (typeof parsed.needsClarification !== "boolean") {
        throw new Error("Invalid response structure");
      }

      // Ensure complexity is present, default to "medium" if missing
      if (!parsed.complexity || !["simple", "medium", "complex"].includes(parsed.complexity)) {
        parsed.complexity = "medium";
      }
    } catch {
      console.warn("Clarify: invalid JSON from model:", cleaned);
      parsed = {
        needsClarification: true,
        complexity: "medium",
        questions: getFallbackQuestions(prompt, language),
      };
    }

    return NextResponse.json(parsed);
  } catch (error) {
    console.error("Clarify error:", error);
    return NextResponse.json({
      needsClarification: true,
      complexity: "medium",
      questions: getFallbackQuestions("", "id"),
    });
  }
}
