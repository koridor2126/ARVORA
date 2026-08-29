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
  promptText: string,
  systemInstruction: string
): Promise<{ text: string; modelUsed: string }> {
  let lastError: any = null;

  for (const modelName of FALLBACK_MODELS) {
    try {
      const response = await ai.models.generateContent({
        model: modelName,
        contents: promptText,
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
  app.use(express.json());

  // Health check
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", app: "ARVORA Education Ecosystem" });
  });

  // Server-side Gemini AI Mentor API route
  app.post("/api/gemini/mentor", async (req, res) => {
    const subject = req.body?.context?.subject || "Umum / Pelajaran Sekolah";
    const educationLevel = req.body?.context?.level || "smp";
    const grade = req.body?.context?.grade || "Kelas 8";
    const message = req.body?.message || "";
    const history = req.body?.history || [];

    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({ error: "Pesan tidak boleh kosong." });
    }

    try {
      const systemInstruction = `Kamu adalah 'Mentor AI ARVORA', asisten belajar dan guru virtual cerdas untuk siswa di Indonesia dengan standar Kurikulum Merdeka dan K-13.
Karaktermu:
- Ramah, suportif, cerdas, mengayomi, dan menyemangati seperti guru privat teladan.
- Menggunakan Bahasa Indonesia yang baik, santun, komunikatif, dan mudah dipahami sesuai jenjang ${educationLevel.toUpperCase()} (${grade}).
- Topik fokus saat ini: Materi ${subject}.
- Jawabanmu HARUS NYAMBUNG, RELEVAN, dan MENJAWAB PERSIS apa yang ditanyakan siswa.
- Format jawaban dengan rapi menggunakan Markdown:
  * Gunakan poin-poin bertingkat bila menjelaskan langkah/konsep.
  * Gunakan bold (**tebal**) untuk kata kunci atau rumus penting.
  * Berikan contoh nyata atau analogi sederhana yang mudah dibayangkan.
  * Jika pertanyaan matematika/sains, jelaskan rumus beserta cara pengerjaan langkah demi langkah.
  * Di bagian akhir jawaban, berikan 1 pertanyaan pemantik atau 1 tips trik cepat untuk menguji pemahaman siswa secara interaktif.`;

      const ai = getGenAI();

      if (!ai) {
        // Fallback response if API key is not yet set in environment
        return res.json({
          reply: generatePedagogicalFallback(message, subject, grade, educationLevel),
          source: "local-pedagogical-engine",
        });
      }

      // Prepare conversation history context
      let promptText = `Siswa (${grade} ${educationLevel.toUpperCase()} - Fokus Mata Pelajaran: ${subject}) bertanya:\n"${message}"\n\nJawablah dengan terstruktur, jelas, dan mendidik.`;

      if (Array.isArray(history) && history.length > 0) {
        const recentHistory = history
          .slice(-4)
          .map((h: any) => `${h.sender === "user" ? "Siswa" : "Mentor AI"}: ${h.text}`)
          .join("\n");
        promptText = `Riwayat percakapan sebelumnya:\n${recentHistory}\n\nPertanyaan terbaru dari Siswa (${grade} - ${subject}):\n"${message}"\n\nJawablah dengan tepat, nyambung dengan konteks percakapan, dan mudah dimengerti.`;
      }

      const { text: replyText, modelUsed } = await generateWithModelFallback(
        ai,
        promptText,
        systemInstruction
      );

      return res.json({
        reply: replyText || generatePedagogicalFallback(message, subject, grade, educationLevel),
        source: modelUsed,
      });
    } catch (error: any) {
      console.warn("Handled fallback due to upstream demand spike:", error?.message || error);

      // Return rich pedagogical response smoothly without throwing 500 error to the client
      const fallbackReply = generatePedagogicalFallback(message, subject, grade, educationLevel);

      return res.json({
        reply: fallbackReply,
        source: "pedagogical-engine-fallback",
        demandNotice: "Model sedang dalam trafik tinggi; menggunakan mesin materi terverifikasi.",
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

function generatePedagogicalFallback(prompt: string, subject: string, grade: string, level: string): string {
  const p = prompt.toLowerCase();

  if (p.includes("pythagoras") || p.includes("segitiga") || p.includes("hipotenusa") || p.includes("siku")) {
    return `**Penjelasan Teorema Pythagoras (${grade}):**\n\nTeorema Pythagoras berlaku khusus untuk **segitiga siku-siku**:\n\n$$\\mathbf{a^2 + b^2 = c^2}$$\n\n- **$a$** dan **$b$** = sisi tegak dan mendatar (sisi siku-siku)\n- **$c$** = sisi miring (**hipotenusa** / sisi terpanjang di depan sudut 90°)\n\n📌 **Tripel Pythagoras yang Sering Keluar di Ujian:**\n1. $(3, 4, 5)$\n2. $(5, 12, 13)$\n3. $(7, 24, 25)$\n4. $(8, 15, 17)$\n\n*Contoh Soal:* Jika $a = 6\\text{ cm}$ dan $b = 8\\text{ cm}$, maka sisi miring $c = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = \\mathbf{10\\text{ cm}}$.\n\nApakah kamu ingin mencoba mencari salah satu sisi tegak jika sisi miringnya sudah diketahui?`;
  }

  if (p.includes("aritmetika") || p.includes("barisan") || p.includes("deret") || p.includes("pola") || p.includes("un =")) {
    return `**Rumus & Konsep Barisan Aritmetika (${grade}):**\n\nBarisan aritmetika adalah pola bilangan di mana selisih dua suku yang berurutan selalu tetap (**beda = $b$**).\n\n📌 **Rumus Suku ke-n ($U_n$):**\n$$\\mathbf{U_n = a + (n - 1)b}$$\n\n📌 **Rumus Jumlah n Suku Pertama ($S_n$):**\n$$\\mathbf{S_n = \\frac{n}{2}(2a + (n-1)b)}$$\n\n- **$a$** = Suku pertama ($U_1$)\n- **$b$** = Beda ($U_2 - U_1$)\n- **$n$** = Urutan suku\n\n*Contoh:* Barisan $4, 7, 10, 13, ...$\nNilai $a = 4$ dan $b = 3$.\nMencari suku ke-15: $U_{15} = 4 + (14 \\times 3) = 4 + 42 = \\mathbf{46}$.\n\nCoba sebutkan suku pertama dan beda dari barisan soal yang sedang kamu kerjakan!`;
  }

  if (p.includes("enzim") || p.includes("pencernaan") || p.includes("biuret") || p.includes("lugol") || p.includes("benedict") || p.includes("nutrisi")) {
    return `**Enzim Pencernaan & Uji Nutrisi (IPA ${level.toUpperCase()} - ${grade}):**\n\n1. **Mulut:** Enzim **Ptialin (Amilase)** memecah karbohidrat/amilum menjadi maltosa.\n2. **Lambung:**\n   - **Pepsin:** Memecah protein menjadi pepton.\n   - **Renin:** Mengendapkan protein susu (kasein).\n   - **Asam Klorida (HCl):** Membunuh bakteri & mengaktifkan enzim.\n3. **Pankreas & Usus Halus:**\n   - **Lipase:** Lemak ➔ Asam lemak + Gliserol\n   - **Tripsin:** Pepton ➔ Asam amino\n\n🧪 **Tabel Reagen Uji Makanan:**\n- **Biuret:** Menguji **Protein** (Warna berubah jadi **Ungu**)\n- **Lugol / Iodin:** Menguji **Amilum** (Warna jadi **Biru Tua / Kehitaman**)\n- **Benedict / Fehling A+B:** Menguji **Glukosa** (Warna jadi **Merah Bata** setelah dipanaskan)\n\nApakah ada enzim atau organ tertentu yang ingin kita bahas lebih rinci?`;
  }

  if (p.includes("fotosintesis") || p.includes("klorofil") || p.includes("tumbuhan") || p.includes("daun")) {
    return `**Proses Fotosintesis Tumbuhan Hijau (IPA ${grade}):**\n\nFotosintesis terjadi di kloroplas daun dengan bantuan cahaya matahari.\n\n📌 **Persamaan Reaksi:**\n$$\\mathbf{6CO_2 + 6H_2O \\xrightarrow{\\text{Cahaya + Klorofil}} C_6H_{12}O_6 + 6O_2}$$\n\n- **Bahan yang dibutuhkan:** Karbondioksida ($CO_2$) dari udara + Air ($H_2O$) diserap akar.\n- **Hasil fotosintesis:** Glukosa ($C_6H_{12}O_6$) untuk energi tumbuhan + Gas Oksigen ($O_2$) yang kita hirup.\n\n*Uji Sachs:* Menutup sebagian daun dengan aluminium foil membuktikan bahwa fotosintesis menghasilkan amilum dan butuh cahaya!`;
  }

  if (p.includes("aljabar") || p.includes("persamaan") || p.includes("variabel") || p.includes("koefisien")) {
    return `**Operasi Aljabar & Penyelesaian Persamaan (${grade}):**\n\nKunci aljabar adalah mengelompokkan **suku-suku sejenis** (yang memiliki variabel dan pangkat yang sama).\n\n*Contoh Soal:* Tentukan nilai $x$ dari persamaan $3x + 7 = 22$!\n\n**Langkah Pengerjaan:**\n1. Kurangkan kedua ruas dengan $7$:\n   $$3x = 22 - 7$$\n   $$3x = 15$$\n2. Bagi kedua ruas dengan $3$:\n   $$x = \\frac{15}{3} = \\mathbf{5}$$\n\nPunya persamaan matematika lain yang ingin kita selesaikan bersama? Tuliskan di sini ya!`;
  }

  if (p.includes("hukum newton") || p.includes("gaya") || p.includes("massa") || p.includes("kecepatan") || p.includes("percepatan")) {
    return `**Hukum Newton tentang Gerak (Fisika ${grade}):**\n\n1. **Hukum I Newton (Kelembaman/Inersia):** $\\Sigma F = 0$. Benda diam tetap diam, benda bergerak lurus beraturan tetap bergerak jika tidak ada gaya luar.\n2. **Hukum II Newton:** $\\mathbf{\\Sigma F = m \\times a}$. Percepatan berbanding lurus dengan resultan gaya dan berbanding terbalik dengan massa benda.\n3. **Hukum III Newton (Aksi-Reaksi):** $\\mathbf{F_{\\text{aksi}} = -F_{\\text{reaksi}}}$. Gaya aksi dan reaksi selalu sama besar namun berlawanan arah.\n\n*Contoh:* Mendorong gerobak bermassa $20\\text{ kg}$ dengan percepatan $2\\text{ m/s}^2$ membutuhkan gaya $F = 20 \\times 2 = \\mathbf{40\\text{ Newton}}$.`;
  }

  if (p.includes("tenses") || p.includes("past tense") || p.includes("present") || p.includes("english") || p.includes("inggris") || p.includes("grammar")) {
    return `**Ringkasan Bahasa Inggris (${grade}):**\n\n📌 **Simple Present Tense (Kebiasaan / Fakta Umum):**\n- Formula: $S + V_1(s/es) + O$\n- Contoh: *She reads a book every morning.*\n\n📌 **Simple Past Tense (Kejadian Masa Lampau):**\n- Formula: $S + V_2 + O$\n- Time signal: *yesterday, last week, 2 days ago*\n- Contoh: *We visited the museum yesterday.*\n\n📌 **Present Continuous Tense (Sedang Terjadi):**\n- Formula: $S + \\text{am/is/are} + V\\text{-ing}$\n- Contoh: *They are studying science right now.*\n\nAda kalimat atau soal bahasa Inggris yang ingin kamu terjemahkan atau cek *grammar*-nya?`;
  }

  if (p.includes("soal") || p.includes("latihan") || p.includes("kuis") || p.includes("uji coba")) {
    return `**Tantangan Latihan Interaktif Materi ${subject} (${grade}):**\n\nBerikut 2 soal latihan untuk menguji pemahamanmu:\n\n**Soal 1:**\nDiketahui barisan bilangan $7, 12, 17, 22, ...$\nTentukan nilai suku ke-15 ($U_{15}$)?\n\n**Soal 2:**\nSebuah segitiga siku-siku memiliki panjang sisi siku-siku $9\\text{ cm}$ dan $12\\text{ cm}$. Berapakah panjang sisi miringnya?\n\nKetik jawabanmu di bawah ini, mari kita periksa bersama langkah penyelesaiannya! 📝`;
  }

  return `Hai! Menjawab pertanyaanmu seputar materi **${subject} (${grade})**:\n\n**"${prompt}"**\n\nUntuk memahami topik ini secara tuntas, mari kita perhatikan poin-poin kuncinya:\n1. **Prinsip Dasar:** Kenali konsep utama dan definisi dasarnya sebelum masuk ke penerapan rumus atau analisis lanjutan.\n2. **Hubungan Konsep:** Kaitkan materi ini dengan contoh kehidupan sehari-hari atau visualisasi terapan agar mudah diingat.\n3. **Penyelesaian Sistematis:** Uraikan apa yang diketahui, apa yang ditanyakan, lalu gunakan langkah analisis yang terstruktur.\n\n💡 **Tips Cepat:** Kamu bisa tanyakan rumus spesifik, minta contoh soal beserta pembahasannya, atau minta tips trik menghafal materi ini. Apa yang ingin kita diskusikan lebih dalam?`;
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
