# Chat Conversation

Note: _This is purely the output of the chat conversation and does not contain any raw data, codebase snippets, etc. used to generate the output._

### User Input

cara buat prd yang bagus seperti apa?

### Planner Response

Membuat **PRD (Product Requirement Document)** yang bagus bukan berarti membuat dokumen 50 halaman yang tebal dan rumit. PRD terbaik adalah dokumen yang **jelas, ringkas, mudah dipahami**, dan berfungsi sebagai **satu sumber kebenaran (*single source of truth*)** yang menyelaraskan Product Manager, Designer, dan Software Engineer.

Berikut adalah struktur dan panduan praktis untuk membuat PRD yang efektif:

---

## 🏗️ Anatomi / Struktur PRD yang Bagus

### 1. Context & Problem Statement (Latar Belakang & Masalah)
* **Mengapa kita membangun ini?**
* Masalah spesifik apa yang dihadapi pengguna atau bisnis?
* Data atau *insight* apa yang mendukung bahwasanya masalah ini nyata?

### 2. Goals & Success Metrics (Tujuan & Metrik Keberhasilan)
* **Hasil apa yang ingin dicapai?** (Contoh: *"Meningkatkan konversi checkout sebesar 15%"*).
* **Metrik (KPIs):** Bagaimana cara mengukur kesuksesan fitur ini setelah dirilis?

### 3. User Persona & User Stories (Pengguna & Alur)
* **Pengguna:** Siapa yang menggunakan fitur ini?
* **User Stories:** Format: *"Sebagai [tipe user], saya ingin [tindakan] agar [manfaat]"*.

### 4. Requirements (Kebutuhan Fitur)
Pecah kebutuhan menjadi dua kategori dan prioritaskan (misal: *Must-Have* vs *Nice-to-Have*):
* **Functional Requirements:** Apa saja tindakan/fitur yang harus bisa dilakukan oleh sistem?
* **Non-Functional Requirements:** Performa, keamanan, aksesibilitas, atau kapasitas (misal: *Waktu respons API < 200ms*).

### 5. Out of Scope (Di Luar Cakupan) — *Sangat Penting!*
* **Apa yang TIDAK akan dibuat pada versi/sprint ini?**
* *Menentukan Out of Scope di awal mencegah scope creep dan menghemat ratusan jam kerja tim.*

### 6. Design & Technical References
* Link ke mockup Figma, wireframe, flow diagram, atau draf skema API.

### 7. Open Questions & Risks (Pertanyaan Terbuka & Risiko)
* Hal-hal yang masih ambigu atau perlu dikonfirmasi dengan tim legal, security, atau pihak eksternal.

---

## 💡 5 Tips Utama Memperbaiki Kualitas PRD

1. **Fokus pada *Why* dan *What*, bukan *How***
   * Tugas PRD adalah menjelaskan **masalah (Why)** dan **apa yang perlu diselesaikan (What)**. Biarkan tim Engineering dan Design menentukan cara teknis penyelesaiannya (**How**).
2. **Singkat dan Visual**
   * Gunakan tabel, poin-poin (*bullet points*), dan diagram alur (flowchart/wireframe). Teks panjang lebar jarang dibaca secara menyeluruh oleh developer.
3. **Tetapkan Prioritas (MVP vs Next Iteration)**
   * Jangan gabungkan semua ide ke rilis pertama. Tentukan versi terkecil yang bisa memberikan nilai (*Minimum Viable Product*).
4. **Jadikan *Living Document***
   * PRD bukan dokumen mati yang tidak bisa diubah. Perbarui PRD jika ada perubahan keputusan atau kendala teknis saat proses *development*.
5. **Review bersama Tim sebelum Execution**
   * Lakukan *PRD Review/Kickoff meeting* bersama Lead Engineer dan Designer untuk mendapatkan feedback dini terkait kelayakan teknis (*technical feasibility*) dan kompleksitas desain.

---

### 📝 Contoh Templat Ringkas (Format Markdown/Notion)

```markdown
# [Nama Fitur/Proyek]

## 1. Summary & Problem
- **Problem:** [Penjelasan ringkas masalah]
- **Value:** [Dampak untuk pengguna/bisnis]

## 2. Goals & Success Metrics
- **Goal:** [Tujuan utama]
- **KPI:** [Metrik terukur]

## 3. Scope
### In-Scope (MVP)
- [ ] Fitur A
- [ ] Fitur B

### Out-of-Scope
- Fitur C (Dikerjakan di Q4)

## 4. User Stories & Requirements
| ID | User Story | Acceptance Criteria | Priority |
|----|------------|---------------------|----------|
| US-01 | Sebagai user, saya bisa login via Google | - Tombol OAuth tersedia<br>- Redirect ke dashboard | P0 |

## 5. Design & Technical Notes
- Figma: [Link Figma]
- Technical Risk: [Catatan arsitektur/API]
```

### User Input

apakah cukup dengan skill dari sini?
npx skills add https://github.com/github/awesome-copilot --skill prd

### Planner Response

Jawabannya: **Cukup untuk membuat *draft* awal (60-70%), tetapi TIDAK cukup jika digunakan mentah-mentah tanpa penyesuaian manusia.**

---

### 🟢 Kenapa Skill Ini Sangat Berguna (Kelebihan)
1. **Menghemat Waktu (Fast Drafting):** Menggenerasi struktur PRD, *user stories*, dan *acceptance criteria* standar dalam hitungan detik.
2. **Standardisasi Format:** Memastikan kamu tidak lupa bagian-bagian krusial seperti *Non-Functional Requirements*, *Edge Cases*, atau *Out of Scope*.
3. **Brainstorming Partner:** Bagus untuk memunculkan ide *edge cases* atau alur pengguna yang mungkin terlewat.

---

### 🔴 Kenapa Tetap TIDAK Cukup (Kekurangan AI PRD Skill)
1. **Konstruksi Konteks Bisnis & Pengguna:** AI tidak tahu data riil pengguna kamu, prioritas bisnis kuartal ini, atau masalah utama (*pain point*) yang paling krusial.
2. **Keterbatasan Teknis & Legacy Code:** AI tidak tahu batasan arsitektur sistem/database yang sedang berjalan di tim kamu saat ini.
3. **Proses Alignment (Paling Penting):** Nilai utama dari sebuah PRD bukanlah teksnya, melainkan **kesepakatan/diskusi (*alignment*)** antara PM, Designer, dan Software Engineer.

---

### 💡 Rekomendasi Alur Kerja Terbaik

Gunakan command tersebut dengan alur **"Lazy Senior Dev"**:

1. **Generate (Draft 0.1):** Gunakan skill tersebut untuk membuat draf awal PRD secara otomatis.
2. **Curate & Fill Context (Draft 1.0):** Isi bagian yang cuma kamu/tim kamu yang tahu:
   - *Problem statement* aktual & data pendukung.
   - Batasan *Out of Scope* yang tegas berdasarkan *capacity sprint*.
   - Keputusan arsitektur khusus.
3. **Review & Align:** Diskusikan draf tersebut dengan tim Engineering & Design.

### User Input

saya mau tanya, sekarang workflow yang best practice dalam pembuatan aplikasi dengan ai itu seperti apa sih?

### Planner Response

Workflow terbaik (*best practice*) dalam pembuatan aplikasi menggunakan AI saat ini menganut prinsip **Spec-Driven Development** dan **Loop Umpan Balik Otomatis (Automated Feedback Loop)**. 

Bukan lagi sekadar *"Tolong buatkan aplikasi X dari nol"*, melainkan menjadikan AI sebagai **Senior Pair Programmer** yang dikendalikan oleh arsitektur dan aturan (*context & constraints*) yang jelas.

Berikut alur kerja (*workflow*) standar industri saat ini:

---

### 🗺️ Alur Kerja Best Practice (6 Tahap)

```mermaid
graph TD
    A[1. Spec & Architecture] --> B[2. Context & Rules Setup]
    B --> C[3. Task Breakdown]
    C --> D[4. AI Execution]
    D --> E[5. Automated Verification]
    E -- Error / Fix --> D
    E -- Pass --> F[6. Human Code Review & Commit]
```

---

### 1. Spec & Architecture (Manusia + AI)
> *AI bagus dalam menulis kode, tapi Manusia yang harus menentukan Arah & Arsitektur.*

* **Langkah:** Sebelum menulis 1 baris kode pun, minta AI membantu menyusun dokumen spesifikasi:
  - **PRD / Scope:** Apa masalahnya, fiturnya, dan *out-of-scope*.
  - **Arsitektur & Skema Data:** Struktur tabel DB, skema API, pilihan tech stack.
* **Output:** File `PRD.md` atau `ARCHITECTURE.md` di dalam repositori.

---

### 2. Context & Rules Setup (Fondasi Repositori)
> *Berikan "pagar pembatas" (*guardrails*) agar AI tidak asal membuat standar sendiri.*

* **Langkah:** Buat file aturan kustom untuk AI agent di dalam project (seperti `AGENTS.md`, `.cursorrules`, atau `.clauderules`).
* **Isi Aturan:**
  - Konvensi penamaan & struktur folder.
  - Stack yang dipakai (misal: Vanilla CSS, Next.js App Router, TypeScript strict mode).
  - Larangan umum (misal: *"Dilarang pakai library eksternal baru tanpa izin"*, *"Dilarang menghapus error handling"*).
* **MCP (Model Context Protocol):** Hubungkan AI dengan dokumentasi perpustakaan resmi (seperti Context7) atau database lokal.

---

### 3. Task Breakdown (Pecah Tugas Kecil-Kecil)
> *Jangan minta AI mengerjakan 1 aplikasi penuh dalam 1 prompt.*

* **Langkah:** Pecah fitur besar menjadi komponen-komponen independen dan teruji:
  - *Buruk:* "Buatkan sistem autentikasi penuh dengan halaman login, register, reset password, dan backend DB."
  - *Bagus:* "Buatkan skema database user dulu", lalu "Buatkan API endpoint POST /login", lalu "Buatkan UI Form Login".

---

### 4. AI Execution & Edit (Eksekusi Terarah)
* **Langkah:** Berikan task spesifik + rujuk file terkait (misal: `@schema.prisma @auth.ts`).
* **Prinsip *Lazy Senior Dev*:** Instruksikan AI untuk menggunakan fungsi/helper yang **sudah ada di codebase**, bukan membuat ulang helper baru yang duplikat.

---

### 5. Automated Verification (Loop Pengujian Otomatis)
> *Jangan percaya kode AI sebelum diuji secara empiris.*

* **Langkah:** Pemicu umpan balik instan:
  1. **Type Check & Linter:** Jalankan `tsc` / `eslint`. Jika error, berikan *stack trace* langsung ke AI untuk diperbaiki.
  2. **Automated Tests:** Minta AI menulis unit test sederhana, lalu jalankan test runner.
  3. **Run Locally:** Uji aplikasi secara visual di browser/terminal.

---

### 6. Human Review & Pruning (Review & Pembersihan)
* **Langkah:** Manusia meninjau hasil diff (`git diff`):
  - Hapus *boilerplate* berlebihan atau abstraksi yang tidak perlu (*YAGNI: You Aren't Gonna Need It*).
  - Pastikan tidak ada *hardcoded secret* atau masalah keamanan.
  - Commit perubahan kecil secara bertahap (`git commit`).

---

### 🔑 Ringkasan Kunci Perubahan Peran:

| Dulu (Tradisional) | Sekarang dengan AI (Spec-Driven) |
| :--- | :--- |
| Manusia ketik kode line-by-line | AI ketik kode berdasarkan spesifikasi |
| Manusia memikirkan sintaksis | Manusia memikirkan Arsitektur & Edge Cases |
| Debugging manual via print log | Debugging otomatis via Linter/Test + AI |
| Dokumentasi dibuat di akhir | Spesifikasi & Dokumen dibuat **di awal** untuk panduan AI |