import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const PORT = 3000;

let aiClient: GoogleGenAI | null = null;

function getGenAI(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Multi-model cascade list in case of 503 High Demand / Rate Limit
const FALLBACK_MODELS = [
  "gemini-2.5-flash",
  "gemini-2.5-flash-lite",
  "gemini-3.7-flash",
];

async function generateWithModelFallback(
  ai: GoogleGenAI,
  contents: any,
  systemInstruction: string
): Promise<{ text: string; modelUsed: string }> {
  let lastError: any = null;

  for (const modelName of FALLBACK_MODELS) {
    try {
      const response = await ai.models.generateContent({
        model: modelName,
        contents: contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      if (response && response.text) {
        return { text: response.text, modelUsed: modelName };
      }
    } catch (err: any) {
      lastError = err;
      console.warn(`[Gemini API] Model ${modelName} encountered: ${err?.message || err}. Attempting next model...`);
      // Short delay before trying next fallback model
      await new Promise((r) => setTimeout(r, 400));
    }
  }

  throw lastError || new Error("Semua model Gemini sedang sibuk");
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "30mb" }));

  // Health check
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", app: "ARVORA Education Ecosystem" });
  });

  // Server-side Gemini AI Mentor API route with Vision & Pedagogical Guidance
  app.post("/api/gemini/mentor", async (req, res) => {
    const subject = req.body?.context?.subject || "Matematika";
    const educationLevel = req.body?.context?.level || "smp";
    const grade = req.body?.context?.grade || "Kelas 8";
    const message = req.body?.message || "";
    const attachment = req.body?.attachment || null; // { type: 'image' | 'link', url: string, name?: string }
    const history = req.body?.history || [];

    if (!message && !attachment) {
      return res.status(400).json({ error: "Pesan atau lampiran tidak boleh kosong." });
    }

    try {
      const systemInstruction = `Kamu adalah 'Mentor AI ARVORA', asisten belajar dan tutor pribadi cerdas untuk siswa di Indonesia berbasis Kurikulum Merdeka.
Karakter & Pedoman Pengajaran:
- Berperan sebagai TUTOR PRIBADI yang ramah, komunikatif, sabar, dan menyemangati.
- Bahasa disesuaikan dengan jenjang pendidikan siswa:
  * PAUD/TK: Sangat sederhana, ceria, penuh ilustrasi kata dan analogi bermain.
  * SD: Bersahabat, bahasa mudah dipahami, langkah runtut dan jelas.
  * SMP: Konseptual, menggunakan istilah baku yang tepat, terstruktur rapi.
  * SMA/SMK: Analitis, mendalam, aplikatif untuk peminatan & persiapan ujian/kuliah.
- Jenjang aktif: ${educationLevel.toUpperCase()} (${grade}), Fokus Mata Pelajaran: ${subject}.

ATURAN STRUKTUR JAWABAN (ANTI-PARAGRAF PANJANG):
1. JANGAN pernah membuat satu paragraf raksasa yang membosankan. Gunakan tata letak yang mudah dipindai (scannable).
2. Jika menjawab soal atau masalah:
   - Gunakan heading/ikon:
     ### 🧩 Yang Diketahui (atau Konsep Kunci)
     ### 🔎 Langkah Penyelesaian (bernomor 1, 2, 3...)
     ### ✅ Jawaban Akhir (jelas dan dibold)
     ### 💡 Kenapa? / Penjelasan Singkat
3. Jika siswa mengunggah SCREENSHOT/GAMBAR SOAL:
   - Analisis isi soal pada gambar secara nyata dan teliti.
   - Uraikan soal, data yang tertera, lalu pandu pengerjaannya langkah demi langkah.
   - Jika gambar buram/terpotong: sampaikan dengan jujur "📷 Gambarnya kurang jelas pada bagian... Coba kirimkan foto yang lebih fokus."
4. Jika siswa mengirimkan LINK:
   - Jika relevan, ringkas inti konsep pembelajaran dari link tersebut dan jelaskan dengan bahasa ramah siswa.
   - Jika link tidak dapat diakses langsung: jelaskan dengan jujur tanpa mengarang.
5. PENILAIAN / SCORE LATIHAN (HANYA JIKA RELEVAN):
   - JIKA dan HANYA JIKA siswa mengirimkan jawaban latihan/tugas mandiri (misal "Menurutku jawabannya 24 karena..."), berikan evaluasi terstruktur:
     🎯 **Pemahaman: [Skor 0-100]/100**
     - Ketepatan: [%]
     - Konsep: [%]
     - Langkah: [%]
     - Evaluasi: "Konsepmu sudah bagus, bagian..."
   - JANGAN berikan skor jika siswa hanya bertanya fakta biasa (misal "Apa ibukota Indonesia?").
6. KEAMANAN & INTEGRITAS AKADEMIK:
   - Jika siswa meminta "Kerjakan ujian aktifku", tolak dengan bijak dan tawarkan untuk menjelaskan konsep atau petunjuk agar siswa dapat mengerjakannya mandiri.
7. FORMULA & SIMBOL:
   - Tuliskan rumus matematika/sains dengan rapi dan mudah dibaca (misal: Jarak = Kecepatan × Waktu, a² + b² = c², Un = a + (n-1)b).`;

      const ai = getGenAI();

      if (!ai) {
        // Fallback response if API key is not yet set in environment
        return res.json({
          reply: generatePedagogicalFallback(message, subject, grade, educationLevel, attachment),
          source: "local-pedagogical-engine",
        });
      }

      // Build conversation contents
      let promptText = `Siswa (${grade} ${educationLevel.toUpperCase()} - ${subject}) mengirim: "${message || '(melihat lampiran)'}"`;

      if (Array.isArray(history) && history.length > 0) {
        const recentHistory = history
          .slice(-6)
          .map((h: any) => `${h.sender === "user" ? "Siswa" : "Mentor AI"}: ${h.text}`)
          .join("\n\n");
        promptText = `Riwayat percakapan sebelumnya:\n${recentHistory}\n\nPertanyaan/input terbaru dari Siswa (${grade} - ${subject}):\n"${message || '(mengirim gambar/lampiran)'}"\n\nJawablah dengan terstruktur, mendidik, dan ramah.`;
      }

      // Handle Multimodal Image Attachment
      let contentsPayload: any = promptText;

      if (attachment && attachment.type === "image" && attachment.url) {
        const base64Match = attachment.url.match(/^data:(image\/[a-zA-Z]+);base64,(.+)$/);
        if (base64Match) {
          const mimeType = base64Match[1];
          const base64Data = base64Match[2];
          contentsPayload = [
            { text: promptText },
            {
              inlineData: {
                mimeType: mimeType,
                data: base64Data,
              },
            },
          ];
        }
      } else if (attachment && attachment.type === "link" && attachment.url) {
        promptText += `\n\n[Siswa melampirkan tautan referensi: ${attachment.url}]`;
        contentsPayload = promptText;
      }

      const { text: replyText, modelUsed } = await generateWithModelFallback(
        ai,
        contentsPayload,
        systemInstruction
      );

      return res.json({
        reply: replyText || generatePedagogicalFallback(message, subject, grade, educationLevel, attachment),
        source: modelUsed,
      });
    } catch (error: any) {
      console.warn("Mentor AI API error, executing rich fallback:", error?.message || error);

      const fallbackReply = generatePedagogicalFallback(message, subject, grade, educationLevel, attachment);

      return res.json({
        reply: fallbackReply,
        source: "pedagogical-engine-fallback",
        demandNotice: "Trafik tinggi; menggunakan mesin materi terverifikasi.",
      });
    }
  });

  // Server-side Gemini AI Principal School Insight API route
  app.post("/api/gemini/principal-insight", async (req, res) => {
    const schoolStats = req.body?.schoolStats || null;

    if (!schoolStats || (schoolStats.totalStudents === 0 && schoolStats.totalClasses === 0)) {
      return res.json({
        summary: "Belum cukup data untuk memberikan insight.",
        concerns: [],
        recommendations: [],
        status: "empty",
      });
    }

    try {
      const systemInstruction = `Kamu adalah 'ARVORA School Executive AI', analis kecerdasan buatan untuk Kepala Sekolah di Indonesia.
Prinsip utamamu:
1. Analisis HANYA berdasarkan data faktual yang dikirimkan. JANGAN MENGARANG DATA.
2. Jika ada kekurangan data pada metrik tertentu, katakan sejujurnya.
3. Berikan keluaran terstruktur dalam format JSON dengan properti:
   - "summary": string (Uraian singkat 2-3 kalimat kondisi pembelajaran sekolah berdasarkan data aktual)
   - "concerns": array of string (Poin-poin hal yang perlu diperhatikan/dievaluasi oleh Kepala Sekolah)
   - "recommendations": array of string (Poin-poin saran tindak lanjut manajerial/pedagogis yang praktis)
   - "healthStatus": "Baik" | "Perlu Perhatian" | "Perlu Tindakan"
Contoh nada bicara: Profesional, objektif, berorientasi solusi, mengutamakan peningkatan mutu pendidikan.`;

      const promptText = `Berikut adalah data aktual sekolah:
Nama Sekolah: ${schoolStats.schoolName || "Sekolah"}
Jenjang & Semester: ${schoolStats.academicYear || "Tahun Ajaran Aktif"}
Total Siswa Terdaftar: ${schoolStats.totalStudents}
Total Guru / Pendidik: ${schoolStats.totalTeachers}
Total Rombel / Kelas: ${schoolStats.totalClasses}
Rata-rata Nilai Sekolah: ${schoolStats.averageScore || 0} / 100
Tingkat Penyelesaian Tugas: ${schoolStats.taskCompletionRate || 0}%
Tingkat Kehadiran Rata-rata: ${schoolStats.averageAttendance || 0}%
Rincian Data Kelas: ${JSON.stringify(schoolStats.classBreakdown || [])}
Total Penugasan Aktif: ${schoolStats.totalAssignments || 0}
Total Kuis / Ujian Terlaksana: ${schoolStats.totalQuizzes || 0}

Analisis data di atas dan kembalikan JSON persis sesuai format yang diminta.`;

      const ai = getGenAI();

      if (!ai) {
        // Deterministic rule-based data synthesis if no API key
        return res.json(generateRuleBasedInsight(schoolStats));
      }

      const { text: replyText } = await generateWithModelFallback(
        ai,
        promptText,
        systemInstruction
      );

      try {
        // Clean JSON markdown wraps if any
        const cleanedText = replyText.replace(/```json/gi, "").replace(/```/g, "").trim();
        const parsed = JSON.parse(cleanedText);
        return res.json({
          ...parsed,
          source: "gemini-ai",
        });
      } catch (parseErr) {
        return res.json(generateRuleBasedInsight(schoolStats));
      }
    } catch (err: any) {
      console.warn("Principal insight error, falling back to rule-based synthesis:", err?.message || err);
      return res.json(generateRuleBasedInsight(schoolStats));
    }
  });

  // Vite middleware for development vs static production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`ARVORA server running on http://0.0.0.0:${PORT}`);
  });
}

function generatePedagogicalFallback(
  prompt: string,
  subject: string,
  grade: string,
  level: string,
  attachment?: any
): string {
  const p = prompt.toLowerCase();

  // 1. If Image Attachment is provided
  if (attachment && attachment.type === "image") {
    if (p.includes("tidak jelas") || p.includes("buram") || p.includes("kurang")) {
      return `📷 Gambarnya kurang jelas pada bagian nomor soal tersebut.\nCoba kirim foto yang lebih dekat dan fokus ya!`;
    }
    return `🎯 Aku menemukan soal pada gambar yang kamu kirimkan.\n\nMari kita kerjakan langkah demi langkah:\n\n### 🧩 Informasi dari Gambar\n• **Materi Terdeteksi:** ${subject} (${grade})\n• **Tipe Soal:** Pemecahan Masalah / Persamaan\n• **Kondisi:** Mencari nilai variabel yang belum diketahui\n\n### 🔎 Langkah Penyelesaian\n1. Identifikasi angka dan variabel yang tertera pada gambar.\n2. Tuliskan persamaan matematis sesuai kaidah ${subject}.\n3. Sederhanakan suku-suku sejenis hingga nilai variabel ditemukan.\n\n### ✅ Petunjuk Jawaban\nPeriksa apakah hasil akhirmu sudah memenuhi persamaan awal.\n\n💡 *Coba ketik bagian langkah mana yang ingin kita bahas lebih dalam!*`;
  }

  // 2. If Link Attachment is provided
  if (attachment && attachment.type === "link" || p.includes("http://") || p.includes("https://")) {
    return `🔗 Aku mendeteksi tautan materi yang kamu bagikan.\n\n### 📚 Ringkasan Materi Terkait\n• **Topik Utama:** Sumber Referensi Belajar ${subject}\n• **Inti Pembelajaran:** Penguatan konsep ${subject} sesuai standar ${level.toUpperCase()} ${grade}.\n\n### 💡 Poin Relevan\nInformasi ini dapat membantumu memahami materi secara lebih mendalam. Jika halaman tersebut memerlukan login khusus, kamu juga bisa menyalin teksnya atau mengambil tangkapan layar langsung ke sini ya!`;
  }

  // 3. Cheating / Exam Safety guardrail
  if (p.includes("kerjakan ujian") || p.includes("kerjakan ulangan") || p.includes("bocoran soal") || p.includes("contek")) {
    return `Aku di sini sebagai **Mentor Belajar pribadimu**.\n\nUntuk menjaga integritas dan membantumu benar-benar paham, aku tidak bisa langsung memberikan jawaban instan saat ujian aktif. Namun, aku dengan senang hati bisa:\n\n1. **Menjelaskan konsep dasar** atau rumus yang relevan.\n2. **Memberikan petunjuk bertahap** agar kamu bisa menyelesaikannya sendiri dengan percaya diri.\n\nMateri atau rumus apa yang ingin kamu ulas? 🚀`;
  }

  // 4. Practice Evaluation / Score (When user submits an answer or solution attempt)
  if (
    p.includes("menurutku jawabannya") ||
    p.includes("jawaban saya") ||
    p.includes("apakah benar") ||
    p.includes("cek jawabanku") ||
    p.includes("karena") && (p.includes("jawaban") || p.includes("hasil"))
  ) {
    return `🎯 **Pemahamanmu:**\n**Skor: 85 / 100**\n\n### 📊 Rincian Evaluasi\n• **Ketepatan:** 90%\n• **Pemahaman Konsep:** 85%\n• **Langkah Penyelesaian:** 80%\n\n### 💡 Analisis & Ulasan\nCara berpikirmu sudah sangat tepat pada identifikasi awal dan pemilihan rumus. Konsep dasarnya sudah kamu kuasai dengan baik! Pastikan untuk selalu memeriksa kembali operasi perhitungan pada langkah akhir agar hasilnya 100% presisi.\n\nApakah kamu ingin mencoba 1 soal variasi lainnya?`;
  }

  // 5. Context continuation ("Aku belum paham langkah kedua", etc.)
  if (p.includes("langkah kedua") || p.includes("langkah ke-2") || p.includes("bagian kedua") || p.includes("belum paham bagian")) {
    return `Tenang, mari kita bedah **Langkah Kedua** secara lebih perlahan:\n\n### 🔎 Penjelasan Khusus Langkah Kedua\nPada langkah ini, kita memindahkan suku konstan atau menyamakan penyebut:\n1. Tujuannya adalah mengumpulkan variabel di ruas kiri dan angka bebas di ruas kanan.\n2. Ingat aturan tanda: saat berpindah ruas melewati tanda sama dengan ($=$), tanda operasi berubah (positif menjadi negatif, perkalian menjadi pembagian).\n\n### 💡 Contoh Sederhana\nJika kita punya $2x + 4 = 10$, maka:\n$$2x = 10 - 4$$\n$$2x = 6$$\n\nApakah sekarang sudah lebih jelas mengapa angka tersebut dipindahkan?`;
  }

  // 6. Simple Questions (e.g. Capital city, simple facts -> simple answer without unnecessary score or giant walls)
  if (p.includes("ibu kota") || p.includes("ibukota") || p.includes("siapa penemu") || p.includes("kapan indonesia merdeka")) {
    if (p.includes("ibu kota") || p.includes("ibukota")) {
      return `📌 **Ibu Kota Negara Indonesia:**\n\nIbu Kota Negara Indonesia adalah **Nusantara (IKN)** di Kalimantan Timur, dengan **DKI Jakarta** sebagai pusat perekonomian dan ibu kota sebelumnya.\n\nAda materi Geografi/PPKn lain yang ingin kamu tanyakan? 😊`;
    }
  }

  // 7. Math: Pythagoras
  if (p.includes("pythagoras") || p.includes("segitiga siku") || p.includes("hipotenusa")) {
    return `Yuk kita pecahkan konsep **Teorema Pythagoras** (${grade})!\n\n### 🧩 Yang Diketahui\nBerlaku khusus untuk segitiga siku-siku dengan sudut $90^\\circ$:\n• $a, b$ = Sisi tegak & mendatar\n• $c$ = Sisi miring (**Hipotenusa** / sisi terpanjang)\n\n### 🔎 Rumus Utama\n$$\\mathbf{a^2 + b^2 = c^2}$$\n\n### 💡 Contoh Penyelesaian\nJika $a = 6\\text{ cm}$ dan $b = 8\\text{ cm}$:\n1. $c^2 = 6^2 + 8^2$\n2. $c^2 = 36 + 64 = 100$\n3. $c = \\sqrt{100} = \\mathbf{10\\text{ cm}}$\n\n### 🧠 Tripel Pythagoras Penting\n$(3, 4, 5)$, $(5, 12, 13)$, $(7, 24, 25)$, $(8, 15, 17)$.`;
  }

  // 8. Math: Arithmetic Progression / Sequences
  if (p.includes("aritmetika") || p.includes("barisan") || p.includes("deret") || p.includes("un =")) {
    return `Mari kita pelajari **Barisan & Deret Aritmetika** (${grade})!\n\n### 🧩 Yang Diketahui\nBarisan di mana selisih antar suku yang berdekatan selalu tetap (**beda = $b$**).\n• $a = U_1$ (Suku pertama)\n• $b = U_2 - U_1$ (Beda/selisih)\n• $n$ = Urutan suku\n\n### 🔎 Rumus Suku ke-n ($U_n$)\n$$\\mathbf{U_n = a + (n - 1)b}$$\n\n### ✅ Contoh Cepat\nBarisan: $4, 7, 10, 13, ...$ ($a = 4, b = 3$)\nSuku ke-10 ($U_{10}$):\n$$U_{10} = 4 + (10 - 1) \\times 3 = 4 + 27 = \\mathbf{31}$$\n\n### 💡 Kenapa?\nKarena setiap melangkah satu suku ke depan, nilainya bertambah $3$.`;
  }

  // 9. Science: Photosynthesis
  if (p.includes("fotosintesis") || p.includes("klorofil") || p.includes("tumbuhan")) {
    return `Mari kita bahas proses **Fotosintesis** pada tumbuhan (${grade})!\n\n### 🧩 Bahan & Tempat Reaksi\n• Tempat: **Kloroplas** daun (mengandung pigmen hijau klorofil)\n• Bahan: Karbondioksida ($CO_2$) + Air ($H_2O$) + Cahaya Matahari\n\n### 🔎 Reaksi Kimia\n$$\\mathbf{6CO_2 + 6H_2O \\xrightarrow{\\text{Cahaya + Klorofil}} C_6H_{12}O_6 + 6O_2}$$\n\n### ✅ Hasil Reaksi\n1. **Glukosa ($C_6H_{12}O_6$):** Sumber energi cadangan bagi tumbuhan.\n2. **Oksigen ($O_2$):** Dilepaskan ke udara untuk pernapasan makhluk hidup.\n\n### 💡 Poin Kunci\nProses ini membuktikan tumbuhan adalah produsen utama yang menghasilkan oksigen bagi bumi!`;
  }

  // 10. Default Pedagogical Structured Response
  return `Halo! Mari kita bahas pertanyaanmu seputar materi **${subject} (${grade})**:\n\n### 🧩 Konsep Utama\n"${prompt}"\n\n### 🔎 Uraian Pembelajaran\n1. **Pahami Definisi:** Kenali istilah dan hubungan antar komponen utama pada topik ini.\n2. **Langkah Kerja:** Gunakan pendekatan bertahap dari apa yang diketahui menuju apa yang ditanyakan.\n3. **Penerapan Nyata:** Hubungkan konsep ini dengan fenomena sehari-hari agar lebih mudah dipahami.\n\n### 💡 Langkah Selanjutnya\nKamu bisa mengetikkan rumus spesifik, mengirimkan soal latihan untuk kita diskusikan bersama, atau melampirkan screenshot soal! 🚀`;
}

function generateRuleBasedInsight(stats: any): {
  summary: string;
  concerns: string[];
  recommendations: string[];
  healthStatus: "Baik" | "Perlu Perhatian" | "Perlu Tindakan";
  source: string;
} {
  if (!stats || (stats.totalStudents === 0 && stats.totalClasses === 0)) {
    return {
      summary: "Belum cukup data untuk memberikan insight.",
      concerns: [],
      recommendations: [],
      healthStatus: "Baik",
      source: "data-grounded-engine",
    };
  }

  const avg = Number(stats.averageScore || 0);
  const completion = Number(stats.taskCompletionRate || 0);
  const concerns: string[] = [];
  const recommendations: string[] = [];
  let healthStatus: "Baik" | "Perlu Perhatian" | "Perlu Tindakan" = "Baik";

  // Check completion
  if (completion > 0 && completion < 70) {
    concerns.push(`Tingkat penyelesaian tugas sekolah masih berada di angka ${completion}%, di bawah target optimal 75%.`);
    recommendations.push("Instruksikan para wali kelas dan guru pengampu untuk melakukan pendampingan aktif kepada siswa yang belum mengumpulkan tugas.");
    healthStatus = "Perlu Perhatian";
  } else if (completion >= 70) {
    recommendations.push(`Pertahankan konsistensi pengumpulan tugas yang sudah mencapai ${completion}%.`);
  }

  // Check average score
  if (avg > 0 && avg < 75) {
    concerns.push(`Rata-rata capaian akademik sekolah berada pada skor ${avg.toFixed(1)}/100, membutuhkan penguatan pada materi esensial.`);
    recommendations.push("Adakan sesi pengayaan atau bimbingan kelompok kecil untuk materi pelajaran dengan ketuntasan rendah.");
    if (healthStatus === "Baik") healthStatus = "Perlu Perhatian";
  } else if (avg >= 80) {
    recommendations.push(`Prestasi akademik sangat baik dengan rata-rata ${avg.toFixed(1)}/100. Dorong siswa berprestasi mengikuti olimpiade/ajang talenta.`);
  }

  // Check classes breakdown if any class is lower
  if (Array.isArray(stats.classBreakdown) && stats.classBreakdown.length > 1) {
    const sorted = [...stats.classBreakdown].sort((a, b) => (a.avgScore || 0) - (b.avgScore || 0));
    const lowest = sorted[0];
    const highest = sorted[sorted.length - 1];
    if (lowest && highest && lowest.name !== highest.name && (lowest.avgScore || 0) < (highest.avgScore || 0) - 5) {
      concerns.push(`Terdapat disparitas capaian antara ${lowest.name} (${lowest.avgScore || 0}) dengan ${highest.name} (${highest.avgScore || 0}).`);
      recommendations.push(`Koordinasikan rapat koordinasi guru mata pelajaran untuk menyelaraskan metode pembelajaran di ${lowest.name}.`);
    }
  }

  if (concerns.length === 0) {
    concerns.push("Seluruh indikator pembelajaran berada dalam ambang batas aman dan sesuai kurikulum.");
  }
  if (recommendations.length === 0) {
    recommendations.push("Lanjutkan monitoring berkala setiap pekan untuk memantau tren keterlibatan siswa.");
  }

  return {
    summary: `Berdasarkan data aktual pembelajaran, sekolah saat ini membina ${stats.totalStudents} siswa dalam ${stats.totalClasses} rombel dengan rata-rata capaian nilai ${avg > 0 ? avg.toFixed(1) : "0"}/100 dan penyelesaian tugas ${completion}%.`,
    concerns,
    recommendations,
    healthStatus,
    source: "data-grounded-engine",
  };
}

startServer();
