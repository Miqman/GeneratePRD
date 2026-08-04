import type { AIProvider } from "./provider";
import type { AgenticChatResult } from "../types";

// ============================================================
// Mock AI Provider — realistic PRD output for testing
// ============================================================

function generateMockPRD(prompt: string, language: "id" | "en", complexity?: "simple" | "medium" | "complex"): string {
  const isId = language === "id";
  const productName = extractProductName(prompt);
  const isSimple = complexity === "simple";
  const isComplex = complexity === "complex";

  const sectionsList: { name: string; content: string }[] = [];

  // 1. Overview
  sectionsList.push({
    name: "Overview",
    content: `**Nama Produk:** ${productName}

**Masalah yang Diselesaikan:**
${isId ? `Berdasarkan deskripsi Anda, produk ini hadir untuk menyelesaikan tantangan yang dihadapi oleh pengguna dalam hal ${prompt.slice(0, 100)}. Saat ini, pengguna masih menggunakan cara manual yang tidak efisien, membuang waktu dan sering terjadi kesalahan.` : `Based on your description, this product addresses challenges faced by users regarding ${prompt.slice(0, 100)}. Currently, users rely on manual processes that are inefficient and error-prone.`}

**Tujuan Utama:**
${isId ? `- Menyederhanakan proses yang ada menjadi lebih efisien dan otomatis
- Memberikan pengalaman pengguna yang intuitif dan menyenangkan
- Mengurangi waktu yang dibutuhkan dari jam menjadi menit
- Meningkatkan akurasi dan mengurangi human error` : `- Simplify existing processes to be more efficient and automated
- Provide an intuitive and delightful user experience
- Reduce time required from hours to minutes
- Improve accuracy and reduce human error`}`
  });

  // 2. Requirements
  sectionsList.push({
    name: "Requirements",
    content: `### Functional Requirements
${isId ? `- **FR-01:** Pengguna dapat mendaftar dan masuk menggunakan email/password atau Google OAuth
- **FR-02:** Pengguna dapat membuat, mengedit, dan menghapus data utama
- **FR-03:** Sistem harus mendukung pencarian dan filter data secara real-time
- **FR-04:** Notifikasi email dikirim untuk aksi-aksi penting
- **FR-05:** Export data dalam format PDF, Excel, atau CSV
- **FR-06:** Dashboard menampilkan statistik dan ringkasan aktivitas` : `- **FR-01:** Users can register and sign in using email/password or Google OAuth
- **FR-02:** Users can create, edit, and delete core data
- **FR-03:** System must support real-time search and filtering
- **FR-04:** Email notifications sent for important actions
- **FR-05:** Export data in PDF, Excel, or CSV format
- **FR-06:** Dashboard displays statistics and activity summary`}

### Non-Functional Requirements
${isId ? `- **NFR-01:** Waktu respons API < 200ms untuk 95% request
- **NFR-02:** Uptime 99.9% (downtime < 8.7 jam/tahun)
- **NFR-03:** Mendukung hingga 10.000 pengguna aktif bersamaan
- **NFR-04:** Data dienkripsi at-rest dan in-transit (TLS 1.3)
- **NFR-05:** WCAG 2.1 AA accessibility compliance
- **NFR-06:** Mobile responsive, mendukung layar 320px ke atas` : `- **NFR-01:** API response time < 200ms for 95% of requests
- **NFR-02:** 99.9% uptime (< 8.7 hours downtime/year)
- **NFR-03:** Support up to 10,000 concurrent active users
- **NFR-04:** Data encrypted at-rest and in-transit (TLS 1.3)
- **NFR-05:** WCAG 2.1 AA accessibility compliance
- **NFR-06:** Mobile responsive, supports screens 320px and up`}

### Business Requirements
${isId ? `- **BR-01:** Time-to-market maksimal 3 bulan untuk MVP
- **BR-02:** Biaya infrastruktur cloud < $500/bulan untuk 1.000 pengguna
- **BR-03:** Integrasi dengan tools yang sudah digunakan tim (Slack, Notion)
- **BR-04:** Compliance dengan regulasi data lokal (UU PDP Indonesia)` : `- **BR-01:** Maximum 3-month time-to-market for MVP
- **BR-02:** Cloud infrastructure cost < $500/month for 1,000 users
- **BR-03:** Integration with existing team tools (Slack, Notion)
- **BR-04:** Compliance with local data regulations`}`
  });

  // 3. Core Features
  sectionsList.push({
    name: "Core Features",
    content: `### MVP (Fase 1 — Rilis Awal)
${isId ? `**Target: Bulan 1-3**

- ✅ Autentikasi pengguna (email + Google OAuth)
- ✅ Manajemen data core (CRUD lengkap)
- ✅ Dashboard dengan statistik dasar
- ✅ Pencarian dan filter sederhana
- ✅ Notifikasi email dasar
- ✅ Responsive web design` : `**Target: Month 1-3**

- ✅ User authentication (email + Google OAuth)
- ✅ Core data management (full CRUD)
- ✅ Dashboard with basic statistics
- ✅ Simple search and filter
- ✅ Basic email notifications
- ✅ Responsive web design`}

### Phase 2 (Post-Launch)
${isId ? `**Target: Bulan 4-6**

- 🔄 Kolaborasi tim (undang anggota, role management)
- 🔄 Advanced analytics dan reporting
- 🔄 Integrasi API pihak ketiga (Zapier, Slack)
- 🔄 Mobile app (React Native)
- 🔄 Bulk import/export data
- 🔄 Custom branding / white-label` : `**Target: Month 4-6**

- 🔄 Team collaboration (invite members, role management)
- 🔄 Advanced analytics and reporting
- 🔄 Third-party API integrations (Zapier, Slack)
- 🔄 Mobile app (React Native)
- 🔄 Bulk data import/export
- 🔄 Custom branding / white-label`}

### Phase 3 (Premium)
${isId ? `**Target: Bulan 7-12**

- 💎 AI-powered insights dan rekomendasi
- 💎 Single Sign-On (SSO) untuk enterprise
- 💎 Audit log lengkap dan compliance report
- 💎 Custom workflows dan automasi
- 💎 Dedicated support (SLA 4 jam)
- 💎 On-premise deployment option` : `**Target: Month 7-12**

- 💎 AI-powered insights and recommendations
- 💎 Single Sign-On (SSO) for enterprise
- 💎 Complete audit log and compliance reports
- 💎 Custom workflows and automation
- 💎 Dedicated support (4-hour SLA)
- 💎 On-premise deployment option`}`
  });

  // 4. User Flows
  sectionsList.push({
    name: "User Flows",
    content: `### Flow 1: Onboarding & Registrasi
\`\`\`
Landing Page → Klik "Daftar Gratis"
    → Form Registrasi (nama, email, password)
    → Verifikasi Email (link dikirim)
    → Profil Setup (opsional)
    → Dashboard Utama
\`\`\`

### Flow 2: Core Action — Buat Item Baru
\`\`\`
Dashboard → Klik "Buat Baru" / FAB Button
    → Form Input (validasi real-time)
    → Preview sebelum simpan
    → Simpan → Konfirmasi toast
    → Redirect ke detail item
\`\`\`

### Flow 3: Pencarian & Filter
\`\`\`
Dashboard → Search bar (Ctrl+K shortcut)
    → Ketik keyword → Hasil real-time (debounce 300ms)
    → Klik filter icon → Panel filter muncul
    → Pilih filter → Daftar ter-update
    → Export hasil jika diperlukan
\`\`\`

### Flow 4: Kolaborasi Tim
\`\`\`
Settings → Tim → Undang Anggota
    → Input email → Pilih role (Admin/Editor/Viewer)
    → Kirim undangan email
    → Anggota terima → Klik link → Bergabung otomatis
    → Notifikasi ke semua anggota tim
\`\`\``
  });

  // 5. Architecture
  if (!isSimple) {
    sectionsList.push({
      name: "Architecture",
      content: `\`\`\`
┌─────────────────────────────────────────────────┐
│                  CLIENT LAYER                    │
│  Next.js 16 (App Router) + React 19              │
│  Tailwind CSS v4 + Shadcn/ui                     │
└──────────────────┬──────────────────────────────┘
                   │ HTTP / Server Actions
┌──────────────────▼──────────────────────────────┐
│                  API LAYER                       │
│  Next.js API Routes + Server Actions             │
│  Better Auth (Session Management)               │
│  Input Validation (Zod)                         │
└──────────────────┬──────────────────────────────┘
                   │
┌──────────────────▼──────────────────────────────┐
│                SERVICE LAYER                     │
│  Business Logic + Domain Services               │
│  AI Provider Layer (pluggable adapters)         │
│  Email Service (Resend/Nodemailer)              │
└──────────────────┬──────────────────────────────┘
                   │
┌──────────────────▼──────────────────────────────┐
│                DATA LAYER                        │
│  Drizzle ORM + PostgreSQL                       │
│  (Lokal dev → Supabase prod)                    │
└─────────────────────────────────────────────────┘
\`\`\`

**Deployment Stack:**
- **Frontend + Backend:** Vercel (serverless)
- **Database:** Supabase PostgreSQL
- **File Storage:** Supabase Storage (jika diperlukan)
- **CDN:** Vercel Edge Network`
    });
  }

  // 6. Design & Technical Constraints (Only for complex products)
  if (isComplex) {
    sectionsList.push({
      name: "Design & Technical Constraints",
      content: `### Typography
* **Font Family:** Inter, sans-serif
* **Ukuran:** body 14px, h1 32px, h2 24px, h3 18px
* **Weight:** 400 body, 500 subheading, 700 heading
* **Line Height:** 1.5 body, 1.2 heading

### Visual Identity
* **Warna Utama:** #10B981 primary, #059669 secondary, #34D399 accent
* **Status Colors:** success #10B981, warning #F59E0B, error #EF4444, info #3B82F6

### Constraints Lainnya
* [C-01] **Performance** — FCP harus di bawah 1.5 detik pada koneksi 3G lambat.`
    });
  }

  // 7. Database Schema
  if (!isSimple) {
    sectionsList.push({
      name: "Database Schema",
      content: `\`\`\`sql
-- Users (dikelola Better Auth)
users (id, email, name, image, email_verified, created_at, updated_at)

-- Sesi Auth
sessions (id, user_id, token, expires_at, ip_address, user_agent)
accounts (id, user_id, provider_id, account_id, access_token, ...)

-- Core App Tables
items (
  id          TEXT PRIMARY KEY,
  user_id     TEXT NOT NULL → users.id,
  title       TEXT NOT NULL,
  description TEXT,
  status      TEXT DEFAULT 'active',  -- active | archived | deleted
  metadata    JSONB,
  created_at  TIMESTAMP DEFAULT NOW(),
  updated_at  TIMESTAMP DEFAULT NOW()
)

team_members (
  id        TEXT PRIMARY KEY,
  team_id   TEXT NOT NULL,
  user_id   TEXT NOT NULL → users.id,
  role      TEXT NOT NULL,  -- owner | admin | editor | viewer
  joined_at TIMESTAMP DEFAULT NOW()
)

activity_logs (
  id          TEXT PRIMARY KEY,
  user_id     TEXT NOT NULL → users.id,
  action      TEXT NOT NULL,
  resource    TEXT NOT NULL,
  resource_id TEXT,
  metadata    JSONB,
  created_at  TIMESTAMP DEFAULT NOW()
)
\`\`\``
    });
  }

  // 8. Tech Stack & Next Steps
  sectionsList.push({
    name: "Tech Stack & Next Steps",
    content: `### Recommended Stack

| Layer | Technology | Alasan |
|---|---|---|
| Framework | Next.js 16 (App Router) | Full-stack, SSR, Server Actions, Edge Runtime |
| Language | TypeScript 5 | Type safety, better DX, refactoring yang aman |
| UI Components | Shadcn/ui | Komponen accessible, customizable, tidak opinionated |
| Styling | Tailwind CSS v4 | Utility-first, konsisten, DX yang sangat baik |
| ORM | Drizzle ORM | Type-safe, ringan, SQL-like, mudah di-debug |
| Database | PostgreSQL (Supabase) | ACID compliance, mature, gratis hingga 500MB |
| Auth | Better Auth | Modern, type-safe, banyak plugin, Drizzle adapter |
| AI Integration | OpenAI / Anthropic / Gemini | Pluggable adapter, mudah ganti provider |
| Email | Resend | Developer-friendly, React Email templates |
| Deployment | Vercel | Zero-config, edge functions, analytics built-in |
| Monitoring | Vercel Analytics + Sentry | Error tracking & performance monitoring |

### Mengapa Stack Ini?

Stack ini dipilih untuk **kecepatan development tanpa mengorbankan scalability**:
- **Next.js 16** menggabungkan frontend dan backend dalam satu codebase, mengurangi overhead DevOps
- **Drizzle + Supabase** memberikan PostgreSQL yang reliable tanpa biaya server management
- **Better Auth** menyediakan autentikasi production-ready dalam hitungan jam, bukan hari
- **Shadcn/ui** memungkinkan customisasi penuh tanpa vendor lock-in

### Upgrade Path (Saat Scale)

| Scale | Action |
|---|---|
| 10K+ users | Upgrade Supabase plan, tambah read replicas |
| 50K+ users | Migrasi ke dedicated PostgreSQL (Railway/RDS) |
| 100K+ users | Tambah Redis (Upstash) untuk caching & rate limiting |
| 500K+ users | Microservices untuk fitur berat (AI, reporting) |
| 1M+ users | Kubernetes + multi-region deployment |

### Langkah Selanjutnya

1. **Setup Database** — Install PostgreSQL lokal, jalankan \`drizzle-kit push\`
2. **Konfigurasi Auth** — Set env vars Better Auth, test register/login
3. **Build MVP Features** — Core CRUD, dashboard dasar
4. **Testing** — Unit test untuk business logic, E2E dengan Playwright
5. **Deploy** — Push ke GitHub, connect ke Vercel, set env vars production
6. **Monitor** — Setup Sentry, Vercel Analytics, alert untuk error rate`
  });

  const renderedSections = sectionsList.map((sec, idx) => {
    return `## ${idx + 1}. ${sec.name}\n\n${sec.content}`;
  });

  return `# PRD — ${productName}\n\n${renderedSections.join("\n\n")}`;
}

function extractProductName(prompt: string): string {
  // Simple heuristic to extract product name from prompt
  const words = prompt.split(" ").slice(0, 5).join(" ");
  return words.length > 30 ? words.slice(0, 30) + "..." : words;
}

function generateMockRevision(currentPRD: string, instruction: string): string {
  const revisionNote = `\n\n> **📝 Revisi:** ${instruction}\n> *Diperbarui pada ${new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}*\n\n---\n\n`;
  return revisionNote + currentPRD;
}

const mockProvider: AIProvider = {
  async generatePRD(prompt: string, language: "id" | "en", complexity?: "simple" | "medium" | "complex"): Promise<string> {
    // Simulate AI delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    return generateMockPRD(prompt, language, complexity);
  },

  async revisePRD(
    currentPRD: string,
    instruction: string,
    language: "id" | "en"
  ): Promise<string> {
    // Simulate AI delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return generateMockRevision(currentPRD, instruction);
  },


  async agenticChat(
    _currentPRD: string,
    messages: Array<{ role: string; content: string }>,
    language: "id" | "en"
  ): Promise<AgenticChatResult> {
    await new Promise((resolve) => setTimeout(resolve, 600));
    const isId = language === "id";
    const lastMessage = messages[messages.length - 1]?.content || "";
    const lower = lastMessage.toLowerCase();

    // Detect edit intent
    const editKeywords = isId
      ? ["ubah", "ganti", "tambah", "hapus", "perbaiki", "update"]
      : ["change", "update", "add", "remove", "fix", "modify"];

    const isEdit = editKeywords.some((kw) => lower.includes(kw));

    if (isEdit) {
      return {
        type: "edit",
        message: isId
          ? "PRD telah diperbarui sesuai instruksi Anda."
          : "PRD has been updated according to your instruction.",
        toolInput: {
          revisionInstruction: lastMessage,
          sectionsAffected: ["Requirements", "Core Features"],
          changeType: "normal",
          revisionSummary: isId
            ? `Perubahan: ${lastMessage.slice(0, 40)}`
            : `Change: ${lastMessage.slice(0, 40)}`,
        },
      };
    }

    return {
      type: "discussion",
      message: isId
        ? `Pertanyaan yang bagus! Berdasarkan PRD saat ini, berikut penjelasan mengenai **${lastMessage.slice(0, 60)}**:\n\nKeputusan ini diambil berdasarkan best practice industri. Jika ingin mengubah, cukup instruksikan langsung.`
        : `Great question! Based on the current PRD, here's the reasoning behind **${lastMessage.slice(0, 60)}**:\n\nThis decision is based on industry best practices. Feel free to instruct changes directly.`,
    };
  },

  async clarify(prompt: string, language: "id" | "en", _techStack?: string): Promise<string> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    const isId = language === "id";
    const trimmed = prompt.trim();
    // Mock: treat prompts under 60 chars as vague
    if (trimmed.length < 60) {
      const pLower = trimmed.toLowerCase();

      // Simple domain detector for realistic mock choices
      let userChoices = isId ? ["Pengguna Umum", "Staf Admin", "Pengelola Ops"] : ["General User", "Admin Staff", "Ops Manager"];
      if (pLower.includes("kasir") || pLower.includes("toko") || pLower.includes("pos")) {
        userChoices = isId ? ["Kasir / Staf Toko", "Pemilik Toko", "Pembeli"] : ["Cashier / Staff", "Store Owner", "Customer"];
      } else if (pLower.includes("medis") || pLower.includes("klinik") || pLower.includes("dokter") || pLower.includes("pasien")) {
        userChoices = isId ? ["Dokter / Nakes", "Staf Resepsionis", "Pasien"] : ["Doctor / Clinician", "Receptionist", "Patient"];
      } else if (pLower.includes("sekolah") || pLower.includes("kursus") || pLower.includes("belajar") || pLower.includes("edtech")) {
        userChoices = isId ? ["Siswa / Peserta", "Guru / Pengajar", "Orang Tua"] : ["Student", "Teacher", "Parent"];
      }

      const topic = trimmed.length > 35 ? `"${trimmed.slice(0, 32)}..."` : `"${trimmed}"`;

      return JSON.stringify({
        needsClarification: true,
        complexity: "medium",
        questions: isId
          ? [
              { text: `Siapa yang akan menjadi pengguna utama untuk ${topic}?`, type: "choice", choices: userChoices },
              { text: `Proses manual apa dalam ${topic} yang paling ingin diefisienkan?`, type: "open" },
              { text: `Bagaimana cakupan operasional sistem ini nantinya?`, type: "choice", choices: ["Satu lokasi / internal", "Banyak cabang / publik"] },
            ]
          : [
              { text: `Who is the primary user role for ${topic}?`, type: "choice", choices: userChoices },
              { text: `What manual process in ${topic} needs the most efficiency?`, type: "open" },
              { text: `What is the planned deployment scope?`, type: "choice", choices: ["Single location / internal", "Multi-tenant / public"] },
            ],
      });
    }
    return JSON.stringify({ needsClarification: false, complexity: "medium" });
  },

  async generateText(systemPrompt: string, _userContent: string): Promise<string> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    if (systemPrompt.toLowerCase().includes("roadmap") || systemPrompt.includes("Technical Lead")) {
      return JSON.stringify([
        {
          name: "Fitur Utama & Core System",
          phase: "Fase 1",
          priority: "high",
          description: "Implementasi sistem inti dan alur utama pengguna.",
          goal: "Memberikan nilai utama bagi pengguna pada rilis MVP.",
          userStories: [
            "As a User, I want to access the core features, so that I can complete my task.",
            "As an Admin, I want to manage system settings, so that the app runs smoothly."
          ],
          doneWhen: [
            "Given user opens the app, when performing main action, then system responds immediately."
          ],
          subFeatures: [
            {
              name: "Dashboard Utama",
              description: "Tampilan utama dan alur navigasi aplikasi.",
              goal: "Memudahkan pengguna mengakses fitur utama.",
              doneWhen: ["Given user logs in, when navigating pages, then layout updates smoothly."]
            },
            {
              name: "Form Input & Data Entry",
              description: "Input data utama dengan validasi otomatis.",
              goal: "Memastikan data pengguna tersimpan secara akurat.",
              doneWhen: ["Given user inputs valid data, when submitted, then entry is saved."]
            },
            {
              name: "Ringkasan Statis & Export",
              description: "Tampilan ringkasan data dan fitur ekspor.",
              goal: "Memungkinkan pengguna mengunduh atau menyalin data.",
              doneWhen: ["Given user clicks export, then file is generated."]
            }
          ],
          icon: "Search",
          tasks: [
            { title: "Buat halaman dashboard utama", description: "Bangun komponen UI responsive untuk dashboard dan menu.", priority: "utama" },
            { title: "Implementasi form input data", description: "Buat form input dengan validasi state.", priority: "utama" },
            { title: "Setup API endpoint utama", description: "Implementasikan handler API untuk menyimpan data ke database.", priority: "utama" }
          ]
        },
        {
          name: "Evaluasi & Asisten AI",
          phase: "Fase 2",
          priority: "medium",
          description: "Fitur kecerdasan buatan untuk analisis dan asisten otomatis.",
          goal: "Meningkatkan kualitas hasil dengan rekomendasi kontekstual.",
          userStories: [
            "As a User, I want to get AI feedback, so that I can improve my workflow."
          ],
          doneWhen: [
            "Given user requests AI feedback, then accurate analysis is returned."
          ],
          subFeatures: [
            {
              name: "AI Recommendation Engine",
              description: "Rekomendasi otomatis berbasis konteks.",
              goal: "Memberikan saran tindak lanjut secara real-time.",
              doneWhen: ["Given input context, when requested, then top 3 recommendations are generated."]
            },
            {
              name: "Progress & Metrics Visualizer",
              description: "Grafik dan visualisasi kemajuan.",
              goal: "Melacak statistik penggunaan dan hasil secara visual.",
              doneWhen: ["Given user opens metrics tab, then charts display real-time data."]
            }
          ],
          icon: "Zap",
          tasks: [
            { title: "Integrasi API AI Evaluasi", description: "Hubungkan backend ke layanan AI provider untuk rekomendasi.", priority: "utama" },
            { title: "Buat UI Grafik & Metrics", description: "Tampilkan komponen visualisasi data menggunakan statistik.", priority: "utama" }
          ]
        },
        {
          name: "Kolaborasi & Pengaturan Tim",
          phase: "Fase 3",
          priority: "low",
          description: "Pengelolaan anggota tim, ruang kerja bersama, dan otorisasi.",
          goal: "Memungkinkan beberapa pengguna bekerja bersama secara efisien.",
          userStories: [
            "As a Team Owner, I want to invite members, so that we can collaborate."
          ],
          doneWhen: [
            "Given team owner sends invite, when member accepts, then member is added to workspace."
          ],
          subFeatures: [
            {
              name: "Team Workspace & Roles",
              description: "Manajemen anggota tim dan perannya.",
              goal: "Membatasi hak akses pengguna sesuai peran.",
              doneWhen: ["Given admin assigns role, then user permissions are enforced."]
            },
            {
              name: "Activity Log & History",
              description: "Catatan riwayat aktivitas tim.",
              goal: "Audit perubahan yang dilakukan oleh anggota tim.",
              doneWhen: ["Given member edits document, then action is logged in history."]
            }
          ],
          icon: "User",
          tasks: [
            { title: "Setup manajemen peran & otorisasi tim", description: "Tambahkan middleware otorisasi berbasis peran.", priority: "utama" },
            { title: "Tampilan riwayat aktivitas", description: "Buat halaman log audit aktivitas tim.", priority: "opsional" }
          ]
        }
      ]);
    }

    // Default mock tech stack JSON
    return JSON.stringify([
      { layer: "Frontend", technology: "Next.js 15 (App Router)", reason: "SSR + RSC untuk performa optimal" },
      { layer: "Styling", technology: "Tailwind CSS + shadcn/ui", reason: "Komponen siap pakai dengan customisasi penuh" },
      { layer: "Backend", technology: "Next.js API Routes", reason: "Satu codebase, mudah deploy ke Vercel" },
      { layer: "Database", technology: "PostgreSQL (Neon)", reason: "Relational, serverless, gratis untuk MVP" },
      { layer: "ORM", technology: "Drizzle ORM", reason: "Type-safe queries, ringan, cepat" },
      { layer: "Auth", technology: "Better Auth", reason: "Production-ready auth tanpa vendor lock-in" },
      { layer: "Hosting", technology: "Vercel", reason: "Deploy otomatis dari GitHub, CDN global" },
    ]);
  },
};

export default mockProvider;
