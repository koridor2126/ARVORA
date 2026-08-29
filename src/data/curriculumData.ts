import {
  MaterialLesson,
  PracticeSet,
  QuickQuizItem,
  ExamSimulationConfig,
  LearningRecommendation,
  ResumeLearningState,
  PracticeQuestion,
} from "../types";

/**
 * ARVORA Comprehensive Indonesian Curriculum Data (Kurikulum Merdeka)
 * Strict separation: SMP Kelas 8, SD Kelas 3, SMA Kelas 11, PAUD/TK
 */

// =========================================================================
// 1. MATERIAL LESSONS (Rich Content Reader)
// =========================================================================

export const CURRICULUM_LESSONS: Record<string, MaterialLesson> = {
  // MATEMATIKA SMP KELAS 8 - BAB 1: POLA BILANGAN
  les_smp_mat_1: {
    id: "les_smp_mat_1",
    chapter_id: "ch_smp_mat_1",
    subject_id: "sub_smp_mat",
    education_level: "smp",
    grade: "Kelas 8",
    lesson_number: 1,
    total_lessons_in_chapter: 4,
    title: "Pola Bilangan, Barisan Aritmetika & Geometri",
    subtitle: "Memahami pola keteraturan angka, rumus suku ke-n, dan deret aritmetika",
    estimated_read_minutes: 8,
    xp_reward: 35,
    illustration_type: "math",
    overview:
      "Pola bilangan adalah susunan angka yang memiliki aturan atau pola tertentu. Di SMP Kelas 8, kita mempelajari cara menemukan aturan pola, menentukan suku ke-n (Un), serta menghitung jumlah n suku pertama (Sn) secara sistematis.",
    sections: [
      {
        type: "highlight",
        title: "Konsep Dasar",
        content:
          "Dalam kehidupan nyata, pola bilangan ditemui pada penataan kursi bioskop, pertumbuhan sel bakteri, hingga susunan kelopak bunga matahari (deret Fibonacci).",
        highlightTag: "Penting untuk SAS / Ujian",
      },
      {
        type: "text",
        title: "1. Mengenal Barisan Aritmetika",
        content:
          "Barisan aritmetika adalah barisan bilangan yang memiliki selisih (beda) tetap antar dua suku yang berurutan. Selisih tersebut dilambangkan dengan huruf b (beda), dan suku pertama dilambangkan dengan a atau U₁.",
      },
      {
        type: "formula",
        title: "Rumus Suku ke-n (Un) Barisan Aritmetika",
        formula: "Un = a + (n - 1)b",
        explanation:
          "Keterangan:\n• Un = Suku ke-n yang dicari\n• a = Suku pertama (U₁)\n• n = Nomor urutan suku (1, 2, 3, ...)\n• b = Beda atau selisih antar suku (b = U₂ - U₁)",
      },
      {
        type: "example",
        title: "Contoh Soal 1: Menentukan Suku ke-20",
        exampleProblem:
          "Diberikan barisan bilangan: 3, 7, 11, 15, 19, ... Tentukan nilai suku ke-20 (U₂₀) dari barisan tersebut!",
        exampleSolution: [
          "Langkah 1: Identifikasi suku pertama (a) ➔ a = 3",
          "Langkah 2: Hitung beda (b) ➔ b = 7 - 3 = 4",
          "Langkah 3: Masukkan ke rumus Un = a + (n - 1)b",
          "U₂₀ = 3 + (20 - 1) × 4",
          "U₂₀ = 3 + (19 × 4)",
          "U₂₀ = 3 + 76 = 79",
          "Kesimpulan: Suku ke-20 dari barisan tersebut adalah 79.",
        ],
      },
      {
        type: "formula",
        title: "Rumus Deret Aritmetika (Sn)",
        formula: "Sn = n/2 × (2a + (n - 1)b)  atau  Sn = n/2 × (a + Un)",
        explanation:
          "Sn menyatakan jumlah total dari n suku pertama. Sangat berguna ketika kita ingin menghitung total akumulasi nilai secara efisien tanpa menjumlahkan satu per satu.",
      },
      {
        type: "example",
        title: "Contoh Soal 2: Jumlah 10 Suku Pertama",
        exampleProblem:
          "Hitunglah jumlah 10 suku pertama dari deret: 2 + 5 + 8 + 11 + ...",
        exampleSolution: [
          "Langkah 1: a = 2, b = 5 - 2 = 3, n = 10",
          "Langkah 2: S₁₀ = 10/2 × [2(2) + (10 - 1) × 3]",
          "Langkah 3: S₁₀ = 5 × [4 + (9 × 3)] = 5 × [4 + 27]",
          "Langkah 4: S₁₀ = 5 × 31 = 155",
          "Kesimpulan: Jumlah 10 suku pertama adalah 155.",
        ],
      },
      {
        type: "text",
        title: "2. Pola Khusus yang Sering Muncul",
        content:
          "Beberapa pola bilangan memiliki rumus instan yang sering keluar dalam Asesmen Nasional dan Olimpiade Matematika:",
        bulletPoints: [
          "Pola Bilangan Persegi (Kuadrat): Un = n²  (Contoh: 1, 4, 9, 16, 25, ...)",
          "Pola Bilangan Persegi Panjang: Un = n(n + 1)  (Contoh: 2, 6, 12, 20, ...)",
          "Pola Bilangan Segitiga: Un = 1/2 × n(n + 1)  (Contoh: 1, 3, 6, 10, 15, ...)",
          "Pola Bilangan Fibonacci: Un = Un-1 + Un-2  (Contoh: 1, 1, 2, 3, 5, 8, 13, ...)",
        ],
      },
      {
        type: "summary",
        title: "Ringkasan Inti Bab 1",
        bulletPoints: [
          "Barisan aritmetika memiliki selisih tetap (b).",
          "Rumus Un = a + (n - 1)b dipakai untuk mencari nilai suku ke-n.",
          "Rumus Sn = n/2 (2a + (n - 1)b) dipakai untuk mencari jumlah total suku.",
          "Pola khusus seperti persegi (n²) dan segitiga (n(n+1)/2) wajib dihapal polanya.",
        ],
      },
    ],
    key_takeaways: [
      "Un = a + (n - 1)b",
      "b = U₂ - U₁",
      "Sn = n/2 (a + Un)",
      "Pola kuadrat: n²",
    ],
    is_completed: true,
    is_bookmarked: true,
  },

  // MATEMATIKA SMP KELAS 8 - BAB 2: KOORDINAT KARTESIUS
  les_smp_mat_2: {
    id: "les_smp_mat_2",
    chapter_id: "ch_smp_mat_2",
    subject_id: "sub_smp_mat",
    education_level: "smp",
    grade: "Kelas 8",
    lesson_number: 1,
    total_lessons_in_chapter: 3,
    title: "Sistem Koordinat Kartesius & Jarak Titik",
    subtitle: "Menentukan posisi titik pada 4 kuadran, kedudukan garis, dan jarak dua titik",
    estimated_read_minutes: 7,
    xp_reward: 30,
    illustration_type: "math",
    overview:
      "Sistem koordinat Kartesius ditemukan oleh René Descartes. Sistem ini menggunakan dua sumbu berpotongan tegak lurus di titik (0,0), yaitu sumbu horizontal (sumbu-X/absis) dan sumbu vertikal (sumbu-Y/ordinat).",
    sections: [
      {
        type: "highlight",
        title: "Konsep 4 Kuadran",
        content:
          "Bidang koordinat terbagi menjadi 4 kuadran:\n• Kuadran I: x > 0, y > 0 (+, +)\n• Kuadran II: x < 0, y > 0 (-, +)\n• Kuadran III: x < 0, y < 0 (-, -)\n• Kuadran IV: x > 0, y < 0 (+, -)",
      },
      {
        type: "formula",
        title: "Rumus Jarak Dua Titik A(x₁, y₁) dan B(x₂, y₂)",
        formula: "d = √[(x₂ - x₁)² + (y₂ - y₁)²]",
        explanation:
          "Rumus jarak ini diturunkan langsung dari Teorema Pythagoras pada segitiga siku-siku.",
      },
      {
        type: "example",
        title: "Contoh Soal: Menghitung Jarak Titik",
        exampleProblem:
          "Tentukan jarak antara titik P(1, 2) dan titik Q(4, 6) pada bidang Kartesius!",
        exampleSolution: [
          "Langkah 1: Tentukan x₁ = 1, y₁ = 2 dan x₂ = 4, y₂ = 6",
          "Langkah 2: d = √[(4 - 1)² + (6 - 2)²]",
          "Langkah 3: d = √[3² + 4²] = √[9 + 16] = √25 = 5 satuan",
          "Kesimpulan: Jarak antara titik P dan Q adalah 5 satuan panjang.",
        ],
      },
      {
        type: "summary",
        title: "Ringkasan Inti Bab 2",
        bulletPoints: [
          "Posisi titik selalu ditulis (x, y) = (absis, ordinat).",
          "Jarak titik ke sumbu-X adalah nilai mutlak ordinat (|y|).",
          "Jarak titik ke sumbu-Y adalah nilai mutlak absis (|x|).",
        ],
      },
    ],
    key_takeaways: ["Format (x, y)", "Kuadran I-IV", "Jarak d = √((Δx)² + (Δy)²)"],
    is_completed: true,
  },

  // MATEMATIKA SMP KELAS 8 - BAB 3: RELASI DAN FUNGSI
  les_smp_mat_3: {
    id: "les_smp_mat_3",
    chapter_id: "ch_smp_mat_3",
    subject_id: "sub_smp_mat",
    education_level: "smp",
    grade: "Kelas 8",
    lesson_number: 1,
    total_lessons_in_chapter: 5,
    title: "Relasi, Fungsi, dan Notasi Rumus Fungsi",
    subtitle: "Membedakan relasi dan fungsi, daerah asal/kawan/hasil, serta menghitung f(x)",
    estimated_read_minutes: 9,
    xp_reward: 40,
    illustration_type: "math",
    overview:
      "Relasi adalah hubungan antara anggota himpunan A dengan himpunan B. Suatu relasi disebut FUNGSI (pemetaan) jika setiap anggota himpunan A berpasangan tepat satu kali dengan anggota himpunan B.",
    sections: [
      {
        type: "highlight",
        title: "Syarat Mutlak Suatu Fungsi",
        content:
          "1. Setiap anggota di Domain (daerah asal A) HARUS punya pasangan.\n2. Anggota di Domain TIDAK BOLEH bercabang (tidak boleh punya lebih dari 1 pasangan).",
      },
      {
        type: "text",
        title: "Istilah Penting Fungsi",
        bulletPoints: [
          "Domain = Daerah asal (Himpunan A)",
          "Kodomain = Daerah kawan (Himpunan B)",
          "Range = Daerah hasil (anggota himpunan B yang memiliki pasangan di A)",
        ],
      },
      {
        type: "formula",
        title: "Bentuk Umum Fungsi Linear",
        formula: "f(x) = ax + b",
        explanation:
          "x adalah variabel bebas (input), dan f(x) atau y adalah nilai fungsi / output yang dihasilkan.",
      },
      {
        type: "example",
        title: "Contoh Soal: Menentukan Rumus Fungsi",
        exampleProblem:
          "Suatu fungsi dirumuskan dengan f(x) = ax + b. Jika f(2) = 7 dan f(4) = 13, tentukan nilai f(10)!",
        exampleSolution: [
          "Langkah 1: Bentuk sistem persamaan dari data yang diketahui:",
          "f(2) ➔ 2a + b = 7 ... (Persamaan 1)",
          "f(4) ➔ 4a + b = 13 ... (Persamaan 2)",
          "Langkah 2: Eliminasi b dengan mengurangkan Persamaan (2) - Persamaan (1):",
          "(4a - 2a) + (b - b) = 13 - 7 ➔ 2a = 6 ➔ a = 3",
          "Langkah 3: Substitusi a = 3 ke Persamaan 1:",
          "2(3) + b = 7 ➔ 6 + b = 7 ➔ b = 1",
          "Rumus fungsi lengkapnya: f(x) = 3x + 1",
          "Langkah 4: Hitung f(10) ➔ f(10) = 3(10) + 1 = 30 + 1 = 31",
          "Kesimpulan: Nilai f(10) adalah 31.",
        ],
      },
      {
        type: "summary",
        title: "Ringkasan Inti Bab 3",
        bulletPoints: [
          "Fungsi: Setiap elemen asal punya tepat satu kawan.",
          "Banyaknya pemetaan dari A ke B = n(B)^n(A).",
          "Gunakan metode eliminasi-substitusi untuk menemukan rumus f(x) = ax + b.",
        ],
      },
    ],
    key_takeaways: ["Definisi Fungsi", "f(x) = ax + b", "Domain, Kodomain, Range"],
    is_completed: false,
    is_bookmarked: true,
  },

  // IPA SMP KELAS 8 - BAB 1: SISTEM PENCERNAAN
  les_smp_ipa_1: {
    id: "les_smp_ipa_1",
    chapter_id: "ch_smp_ipa_1",
    subject_id: "sub_smp_ipa",
    education_level: "smp",
    grade: "Kelas 8",
    lesson_number: 1,
    total_lessons_in_chapter: 4,
    title: "Nutrisi Makanan & Organ Sistem Pencernaan",
    subtitle: "Uji bahan makanan, organ pencernaan mekanik & kimiawi, serta enzim pencernaan",
    estimated_read_minutes: 8,
    xp_reward: 35,
    illustration_type: "science",
    overview:
      "Sistem pencernaan manusia mengolah makanan menjadi nutrisi mikro yang dapat diserap oleh sel-sel tubuh. Pencernaan berlangsung melalui dua mekanisme: mekanik (mengubah ukuran makanan) dan kimiawi (dipecah oleh enzim).",
    sections: [
      {
        type: "highlight",
        title: "Uji Reagen Nutrisi Makanan (Sering Keluar di Ujian!)",
        content:
          "• Amilum (Karbohidrat) + Lugol/Iodin ➔ Berubah warna menjadi Biru Tua / Kehitaman\n• Glukosa + Benedict / Fehling A+B (Dipanaskan) ➔ Merah Bata\n• Protein + Biuret ➔ Warna Ungu\n• Lemak + Kertas Buram ➔ Kertas menjadi Transparan",
      },
      {
        type: "text",
        title: "Urutan Saluran Pencernaan",
        content:
          "Mulut ➔ Kerongkongan (Esofagus - Gerak Peristaltik) ➔ Lambung ➔ Usus Halus (Duodenum, Jejunum, Ileum) ➔ Usus Besar (Kolon) ➔ Anus.",
      },
      {
        type: "formula",
        title: "Tabel Enzim Penting",
        formula: "Mulut: Ptialin (Amilum ➔ Maltosa)\nLambung: Pepsin (Protein ➔ Pepton) & Renin (Kasein Susu) + HCl\nPankreas: Amilase, Tripsin, Lipase (Lemak ➔ Asam Lemak + Gliserol)",
      },
      {
        type: "summary",
        title: "Ringkasan Inti IPA Bab 1",
        bulletPoints: [
          "Pencernaan kimiawi pertama kali terjadi di mulut dibantu enzim ptialin.",
          "Lambung menghasilkan asam klorida (HCl) untuk membunuh kuman dan mengaktifkan pepsinogen.",
          "Penyerapan sari-sari makanan (absorpsi) terjadi di usus penyerapan (ileum).",
          "Pembusukan sisa makanan dan penyerapan air terjadi di usus besar dengan bantuan bakteri E. coli.",
        ],
      },
    ],
    key_takeaways: [
      "Uji Lugol (Biru)",
      "Uji Biuret (Ungu)",
      "Uji Benedict (Merah Bata)",
      "Enzim Lambung (Pepsin, Renin, HCl)",
    ],
    is_completed: true,
  },

  // BAHASA INDONESIA SMP KELAS 8 - BAB 1: TEKS LHO
  les_smp_indo_1: {
    id: "les_smp_indo_1",
    chapter_id: "ch_smp_indo_1",
    subject_id: "sub_smp_indo",
    education_level: "smp",
    grade: "Kelas 8",
    lesson_number: 1,
    total_lessons_in_chapter: 3,
    title: "Menganalisis Struktur & Kaidah Teks LHO",
    subtitle: "Ciri objektif, pernyataan umum, deskripsi bagian, dan deskripsi manfaat",
    estimated_read_minutes: 6,
    xp_reward: 25,
    illustration_type: "language",
    overview:
      "Teks Laporan Hasil Observasi (LHO) adalah teks yang menyajikan informasi secara objektif dan faktual berdasarkan pengamatan langsung di lapangan.",
    sections: [
      {
        type: "text",
        title: "Struktur Teks LHO",
        bulletPoints: [
          "1. Pernyataan Umum / Klasifikasi: Berisi definisi dan gambaran umum objek yang diamati.",
          "2. Deskripsi Bagian: Berisi rincian detail bagian-bagian objek secara spesifik.",
          "3. Deskripsi Manfaat / Simpulan: Menjelaskan fungsi dan kegunaan objek bagi kehidupan.",
        ],
      },
      {
        type: "highlight",
        title: "Ciri Kebahasaan Teks LHO",
        content:
          "Menggunakan kata benda (nomina), verba relasional (adalah, merupakan), istilah teknis ilmiah, dan kalimat fakta (bukan opini subjektif).",
      },
    ],
    key_takeaways: ["Pernyataan Umum", "Deskripsi Bagian", "Deskripsi Manfaat", "Objektif & Faktual"],
    is_completed: true,
  },
};

// =========================================================================
// 2. PRACTICE QUESTION SETS (10 Interactive Questions per Chapter)
// =========================================================================

export const CURRICULUM_PRACTICE_SETS: Record<string, PracticeSet> = {
  // MATEMATIKA SMP KELAS 8 - BAB 1: POLA BILANGAN (10 SOAL)
  ch_smp_mat_1: {
    id: "prac_smp_mat_1",
    chapter_id: "ch_smp_mat_1",
    subject_id: "sub_smp_mat",
    title: "Latihan Soal: Pola Bilangan & Barisan Aritmetika",
    description: "Uji pemahamanmu mengenai penentuan rumus suku ke-n, beda barisan, dan deret aritmetika.",
    totalQuestions: 10,
    xpRewardTotal: 100,
    questions: [
      {
        id: "q_mat_1_1",
        questionNumber: 1,
        question: "Diketahui barisan bilangan: 4, 9, 14, 19, 24, ... Tentukan beda (b) dan suku ke-15 (U₁₅) dari barisan tersebut!",
        options: ["b = 5, U₁₅ = 74", "b = 5, U₁₅ = 79", "b = 4, U₁₅ = 70", "b = 5, U₁₅ = 84"],
        correctAnswer: 0,
        explanation: "Beda b = 9 - 4 = 5. Suku pertama a = 4. Maka U₁₅ = a + (15 - 1)b = 4 + 14(5) = 4 + 70 = 74.",
        conceptTag: "Barisan Aritmetika",
        difficulty: "Mudah",
        xpReward: 10,
      },
      {
        id: "q_mat_1_2",
        questionNumber: 2,
        question: "Diberikan barisan aritmetika dengan suku ke-3 adalah 11 dan suku ke-8 adalah 26. Berapakah suku pertama (a) dari barisan tersebut?",
        options: ["3", "5", "7", "2"],
        correctAnswer: 1,
        explanation: "U₈ - U₃ = (a + 7b) - (a + 2b) = 5b ➔ 26 - 11 = 15 ➔ 5b = 15 ➔ b = 3. Karena U₃ = a + 2b ➔ 11 = a + 2(3) ➔ a = 11 - 6 = 5.",
        conceptTag: "Suku Aritmetika",
        difficulty: "Sedang",
        xpReward: 10,
      },
      {
        id: "q_mat_1_3",
        questionNumber: 3,
        question: "Berapakah jumlah 20 suku pertama (S₂₀) dari deret aritmetika 3 + 7 + 11 + 15 + ...?",
        options: ["780", "820", "800", "840"],
        correctAnswer: 1,
        explanation: "a = 3, b = 4, n = 20. S₂₀ = 20/2 × [2(3) + (20 - 1) × 4] = 10 × [6 + 76] = 10 × 82 = 820.",
        conceptTag: "Deret Aritmetika",
        difficulty: "Sedang",
        xpReward: 10,
      },
      {
        id: "q_mat_1_4",
        questionNumber: 4,
        question: "Suku ke-n dari suatu barisan bilangan dinyatakan dengan rumus Un = 3n - 5. Nilai dari suku ke-12 adalah...",
        options: ["31", "36", "41", "29"],
        correctAnswer: 0,
        explanation: "U₁₂ = 3(12) - 5 = 36 - 5 = 31.",
        conceptTag: "Rumus Un",
        difficulty: "Mudah",
        xpReward: 10,
      },
      {
        id: "q_mat_1_5",
        questionNumber: 5,
        question: "Pola bilangan segitiga dinyatakan dengan rumus Un = 1/2 × n(n + 1). Berapakah jumlah noktah (titik) pada pola ke-10?",
        options: ["45", "55", "65", "50"],
        correctAnswer: 1,
        explanation: "U₁₀ = 1/2 × 10 × (10 + 1) = 5 × 11 = 55.",
        conceptTag: "Pola Bilangan Segitiga",
        difficulty: "Mudah",
        xpReward: 10,
      },
      {
        id: "q_mat_1_6",
        questionNumber: 6,
        question: "Dalam sebuah gedung pertunjukan, baris pertama memiliki 12 kursi, baris kedua 16 kursi, baris ketiga 20 kursi, dan seterusnya bertambah 4 kursi. Berapa total kursi di gedung tersebut jika ada 15 baris?",
        options: ["580 kursi", "600 kursi", "620 kursi", "640 kursi"],
        correctAnswer: 1,
        explanation: "a = 12, b = 4, n = 15. S₁₅ = 15/2 × [2(12) + (15 - 1) × 4] = 7.5 × [24 + 56] = 7.5 × 80 = 600 kursi.",
        conceptTag: "Penerapan Soal Cerita Aritmetika",
        difficulty: "HOTS",
        xpReward: 10,
      },
      {
        id: "q_mat_1_7",
        questionNumber: 7,
        question: "Tiga suku berikutnya dari barisan bilangan Fibonacci: 1, 1, 2, 3, 5, 8, ... adalah...",
        options: ["13, 21, 34", "11, 15, 20", "12, 20, 32", "10, 16, 24"],
        correctAnswer: 0,
        explanation: "Aturan Fibonacci adalah menjumlahkan dua bilangan sebelumnya: 5 + 8 = 13, 8 + 13 = 21, 13 + 21 = 34.",
        conceptTag: "Barisan Fibonacci",
        difficulty: "Mudah",
        xpReward: 10,
      },
      {
        id: "q_mat_1_8",
        questionNumber: 8,
        question: "Pada barisan geometri: 3, 6, 12, 24, ... Berapakah rasio (r) dan suku ke-7 (U₇)?",
        options: ["r = 2, U₇ = 192", "r = 3, U₇ = 243", "r = 2, U₇ = 384", "r = 2, U₇ = 96"],
        correctAnswer: 0,
        explanation: "Rasio r = 6 / 3 = 2. Rumus geometri: Un = a × r^(n-1). Maka U₇ = 3 × 2^(7-1) = 3 × 2⁶ = 3 × 64 = 192.",
        conceptTag: "Barisan Geometri",
        difficulty: "Sedang",
        xpReward: 10,
      },
      {
        id: "q_mat_1_9",
        questionNumber: 9,
        question: "Diketahui rumus jumlah n suku pertama suatu deret aritmetika adalah Sn = 2n² + 3n. Berapakah nilai suku ke-5 (U₅)?",
        options: ["19", "21", "23", "25"],
        correctAnswer: 1,
        explanation: "U₅ = S₅ - S₄. S₅ = 2(5²) + 3(5) = 50 + 15 = 65. S₄ = 2(4²) + 3(4) = 32 + 12 = 44. Maka U₅ = 65 - 44 = 21.",
        conceptTag: "Hubungan Sn dan Un",
        difficulty: "HOTS",
        xpReward: 10,
      },
      {
        id: "q_mat_1_10",
        questionNumber: 10,
        question: "Banyaknya lingkaran pada pola bilangan persegi ke-15 (Un = n²) adalah...",
        options: ["196", "225", "256", "210"],
        correctAnswer: 1,
        explanation: "U₁₅ = 15² = 225.",
        conceptTag: "Pola Bilangan Kuadrat",
        difficulty: "Mudah",
        xpReward: 10,
      },
    ],
  },

  // MATEMATIKA SMP KELAS 8 - BAB 3: RELASI DAN FUNGSI (10 SOAL)
  ch_smp_mat_3: {
    id: "prac_smp_mat_3",
    chapter_id: "ch_smp_mat_3",
    subject_id: "sub_smp_mat",
    title: "Latihan Soal: Relasi dan Fungsi",
    description: "Kuasai pemetaan, menentukan domain/range, dan mencari nilai fungsi f(x) = ax + b.",
    totalQuestions: 10,
    xpRewardTotal: 100,
    questions: [
      {
        id: "q_mat_3_1",
        questionNumber: 1,
        question: "Himpunan pasangan berurutan berikut yang merupakan FUNGSI (pemetaan) adalah...",
        options: [
          "{(1, a), (1, b), (2, c)}",
          "{(1, a), (2, a), (3, b)}",
          "{(1, a), (2, b), (2, c)}",
          "{(1, a), (1, b), (1, c)}",
        ],
        correctAnswer: 1,
        explanation: "Fungsi mensyaratkan setiap elemen pertama (x) tidak boleh muncul lebih dari satu kali (tidak boleh mendua). Pada pilihan B, elemen pertama {1, 2, 3} semuanya unik.",
        conceptTag: "Konsep Fungsi",
        difficulty: "Mudah",
        xpReward: 10,
      },
      {
        id: "q_mat_3_2",
        questionNumber: 2,
        question: "Diketahui himpunan A = {1, 2, 3} dan B = {p, q}. Banyaknya pemetaan yang mungkin dari himpunan A ke himpunan B adalah...",
        options: ["6", "8", "9", "5"],
        correctAnswer: 1,
        explanation: "Rumus banyaknya pemetaan dari A ke B adalah n(B)^n(A). Di sini n(A) = 3 dan n(B) = 2. Maka 2³ = 8 pemetaan.",
        conceptTag: "Banyak Pemetaan",
        difficulty: "Sedang",
        xpReward: 10,
      },
      {
        id: "q_mat_3_3",
        questionNumber: 3,
        question: "Fungsi f dirumuskan dengan f(x) = 5 - 3x. Jika bayangan dari k adalah -13 (artinya f(k) = -13), maka nilai k adalah...",
        options: ["4", "6", "-6", "5"],
        correctAnswer: 1,
        explanation: "f(k) = 5 - 3k = -13 ➔ -3k = -13 - 5 ➔ -3k = -18 ➔ k = 6.",
        conceptTag: "Nilai Variabel Fungsi",
        difficulty: "Mudah",
        xpReward: 10,
      },
      {
        id: "q_mat_3_4",
        questionNumber: 4,
        question: "Diketahui rumus fungsi f(x) = ax + b. Jika f(2) = 5 dan f(-1) = -4, rumus fungsi f(x) yang tepat adalah...",
        options: ["f(x) = 3x - 1", "f(x) = 2x + 1", "f(x) = 3x + 1", "f(x) = -3x + 11"],
        correctAnswer: 0,
        explanation: "f(2) = 2a + b = 5. f(-1) = -a + b = -4. Kurangkan: 3a = 9 ➔ a = 3. b = 5 - 2(3) = -1. Jadi f(x) = 3x - 1.",
        conceptTag: "Rumus Fungsi Linear",
        difficulty: "HOTS",
        xpReward: 10,
      },
      {
        id: "q_mat_3_5",
        questionNumber: 5,
        question: "Daerah asal fungsi f(x) = 2x - 3 adalah Df = {x | -1 ≤ x ≤ 3, x ∈ Bilangan Bulat}. Daerah hasil (Range) fungsi tersebut adalah...",
        options: ["{-5, -3, -1, 1, 3}", "{-5, -1, 1, 3}", "{-3, -1, 1, 3}", "{-5, -3, 0, 3}"],
        correctAnswer: 0,
        explanation: "x ∈ {-1, 0, 1, 2, 3}. f(-1) = -5, f(0) = -3, f(1) = -1, f(2) = 1, f(3) = 3. Range = {-5, -3, -1, 1, 3}.",
        conceptTag: "Range / Daerah Hasil",
        difficulty: "Sedang",
        xpReward: 10,
      },
    ],
  },
};

// =========================================================================
// 3. QUICK QUIZZES (5 Fast-Paced Questions with Timer)
// =========================================================================

export const CURRICULUM_QUICK_QUIZZES: QuickQuizItem[] = [
  {
    id: "qq_mat_smp_1",
    subject_id: "sub_smp_mat",
    title: "⚡ Kuis Cepat: Aritmetika & Barisan Kilat",
    durationMinutes: 3,
    totalQuestions: 5,
    xpReward: 50,
    questions: [
      {
        id: "qq_1_1",
        questionNumber: 1,
        question: "Dua suku berikutnya dari 2, 5, 8, 11, ... adalah?",
        options: ["14, 17", "13, 16", "14, 18", "15, 19"],
        correctAnswer: 0,
        explanation: "Beda barisan adalah +3. Suku berikutnya: 11+3 = 14, 14+3 = 17.",
        conceptTag: "Pola Bilangan",
        difficulty: "Mudah",
        xpReward: 10,
      },
      {
        id: "qq_1_2",
        questionNumber: 2,
        question: "Rumus suku ke-n dari barisan 5, 8, 11, 14, ... adalah...",
        options: ["Un = 3n + 2", "Un = 3n + 5", "Un = 2n + 3", "Un = 3n - 1"],
        correctAnswer: 0,
        explanation: "a = 5, b = 3. Un = 5 + (n-1)3 = 5 + 3n - 3 = 3n + 2.",
        conceptTag: "Rumus Un",
        difficulty: "Sedang",
        xpReward: 10,
      },
      {
        id: "qq_1_3",
        questionNumber: 3,
        question: "Nilai suku ke-10 dari barisan bilangan kuadrat (1, 4, 9, 16, ...) adalah...",
        options: ["81", "100", "121", "90"],
        correctAnswer: 1,
        explanation: "U₁₀ = 10² = 100.",
        conceptTag: "Bilangan Kuadrat",
        difficulty: "Mudah",
        xpReward: 10,
      },
      {
        id: "qq_1_4",
        questionNumber: 4,
        question: "Jumlah 5 suku pertama dari 1 + 3 + 5 + 7 + 9 adalah...",
        options: ["20", "25", "30", "16"],
        correctAnswer: 1,
        explanation: "Jumlah n bilangan ganjil pertama adalah n². 5² = 25.",
        conceptTag: "Bilangan Ganjil",
        difficulty: "Mudah",
        xpReward: 10,
      },
      {
        id: "qq_1_5",
        questionNumber: 5,
        question: "Jika f(x) = 2x + 7, maka nilai f(4) adalah...",
        options: ["15", "14", "16", "11"],
        correctAnswer: 0,
        explanation: "f(4) = 2(4) + 7 = 8 + 7 = 15.",
        conceptTag: "Fungsi",
        difficulty: "Mudah",
        xpReward: 10,
      },
    ],
  },
  {
    id: "qq_ipa_smp_1",
    subject_id: "sub_smp_ipa",
    title: "⚡ Kuis Cepat: Uji Nutrisi & Enzim Tubuh",
    durationMinutes: 3,
    totalQuestions: 5,
    xpReward: 50,
    questions: [
      {
        id: "qq_ipa_1",
        questionNumber: 1,
        question: "Reagen yang digunakan untuk menguji keberadaan protein pada makanan adalah...",
        options: ["Biuret", "Lugol", "Benedict", "Kertas Buram"],
        correctAnswer: 0,
        explanation: "Biuret menghasilkan warna ungu saat bereaksi dengan ikatan peptida protein.",
        conceptTag: "Uji Nutrisi",
        difficulty: "Mudah",
        xpReward: 10,
      },
      {
        id: "qq_ipa_2",
        questionNumber: 2,
        question: "Enzim pencernaan yang terdapat di dalam rongga mulut adalah...",
        options: ["Ptialin / Amilase", "Pepsin", "Lipase", "Renin"],
        correctAnswer: 0,
        explanation: "Enzim ptialin (amilase ludah) memecah amilum menjadi maltosa di mulut.",
        conceptTag: "Enzim",
        difficulty: "Mudah",
        xpReward: 10,
      },
      {
        id: "qq_ipa_3",
        questionNumber: 3,
        question: "Asam lambung (HCl) berfungsi untuk...",
        options: ["Membunuh kuman dan mengaktifkan pepsinogen", "Mencerna lemak", "Menyerap air", "Mengemulsikan empedu"],
        correctAnswer: 0,
        explanation: "HCl menciptakan suasana asam untuk membunuh bakteri patogen dan mengaktifkan pepsinogen menjadi pepsin.",
        conceptTag: "Lambung",
        difficulty: "Mudah",
        xpReward: 10,
      },
      {
        id: "qq_ipa_4",
        questionNumber: 4,
        question: "Penyerapan sari-sari makanan terjadi terutama di organ...",
        options: ["Usus halus (Ileum)", "Lambung", "Usus besar", "Kerongkongan"],
        correctAnswer: 0,
        explanation: "Jonjot usus (vili) pada ileum memperluas bidang penyerapan nutrisi ke pembuluh darah.",
        conceptTag: "Organ Pencernaan",
        difficulty: "Mudah",
        xpReward: 10,
      },
      {
        id: "qq_ipa_5",
        questionNumber: 5,
        question: "Uji Benedict yang menghasilkan endapan merah bata menandakan adanya kandungan...",
        options: ["Glukosa / Gula Sederhana", "Protein", "Lemak", "Amilum"],
        correctAnswer: 0,
        explanation: "Benedict saat dipanaskan bereaksi dengan gula pereduksi menghasilkan endapan merah bata.",
        conceptTag: "Uji Glukosa",
        difficulty: "Mudah",
        xpReward: 10,
      },
    ],
  },
];

// =========================================================================
// 4. EXAM SIMULATION CONFIGS & QUESTION BANKS
// =========================================================================

export const CURRICULUM_EXAM_CONFIGS: ExamSimulationConfig[] = [
  {
    id: "exam_smp_mat_sas",
    subject_id: "sub_smp_mat",
    subject_name: "Matematika",
    title: "Simulasi Ujian Sumatif Akhir Semester (SAS) Matematika",
    education_level: "smp",
    grade: "Kelas 8",
    totalQuestions: 15,
    durationMinutes: 25,
    difficulty: "Standar Kurikulum",
    instructions: [
      "Periksa kembali koneksi internet dan pastikan layar tetap aktif.",
      "Gunakan tombol nomor soal untuk melompat antar pertanyaan.",
      "Tandai nomor soal jika masih ragu-ragu.",
      "Waktu akan terus berjalan otomatis hingga tombol Selesai ditekan.",
    ],
  },
  {
    id: "exam_smp_ipa_sas",
    subject_id: "sub_smp_ipa",
    subject_name: "Ilmu Pengetahuan Alam (IPA)",
    title: "Simulasi Asesmen Sumatif IPA SMP Kurikulum Merdeka",
    education_level: "smp",
    grade: "Kelas 8",
    totalQuestions: 15,
    durationMinutes: 25,
    difficulty: "Standar Kurikulum",
    instructions: [
      "Soal mencakup materi Sel, Sistem Organ, Usaha Energi, dan Nutrisi.",
      "Pilih salah satu jawaban yang paling tepat.",
      "Analisis hasil ujian akan menunjukkan topik yang sudah dikuasai dan yang perlu penguatan.",
    ],
  },
];

export const EXAM_QUESTION_BANK: Record<string, PracticeQuestion[]> = {
  exam_smp_mat_sas: [
    {
      id: "ex_m_1",
      questionNumber: 1,
      question: "Suku ke-25 dari barisan aritmetika 2, 7, 12, 17, ... adalah...",
      options: ["122", "127", "117", "132"],
      correctAnswer: 0,
      explanation: "a = 2, b = 5. U₂₅ = 2 + 24(5) = 2 + 120 = 122.",
      conceptTag: "Pola Bilangan",
      difficulty: "Mudah",
      xpReward: 15,
    },
    {
      id: "ex_m_2",
      questionNumber: 2,
      question: "Titik A(-3, 5) terletak pada kuadran...",
      options: ["Kuadran II", "Kuadran I", "Kuadran III", "Kuadran IV"],
      correctAnswer: 0,
      explanation: "x bernilai negatif (-3) dan y bernilai positif (5), berada di Kuadran II.",
      conceptTag: "Koordinat Kartesius",
      difficulty: "Mudah",
      xpReward: 15,
    },
    {
      id: "ex_m_3",
      questionNumber: 3,
      question: "Gradien garis yang melalui titik (0, 0) dan (4, 8) adalah...",
      options: ["2", "1/2", "4", "-2"],
      correctAnswer: 0,
      explanation: "m = (8 - 0) / (4 - 0) = 8 / 4 = 2.",
      conceptTag: "Persamaan Garis Lurus",
      difficulty: "Mudah",
      xpReward: 15,
    },
    {
      id: "ex_m_4",
      questionNumber: 4,
      question: "Jika f(x) = 3x - 4, maka nilai dari f(-2) + f(5) adalah...",
      options: ["1", "-1", "21", "-19"],
      correctAnswer: 0,
      explanation: "f(-2) = 3(-2) - 4 = -10. f(5) = 3(5) - 4 = 11. Maka -10 + 11 = 1.",
      conceptTag: "Relasi dan Fungsi",
      difficulty: "Sedang",
      xpReward: 15,
    },
    {
      id: "ex_m_5",
      questionNumber: 5,
      question: "Panjang sisi miring sebuah segitiga siku-siku dengan sisi penyiku 6 cm dan 8 cm adalah...",
      options: ["10 cm", "12 cm", "14 cm", "9 cm"],
      correctAnswer: 0,
      explanation: "c = √(6² + 8²) = √(36 + 64) = √100 = 10 cm (Tripel Pythagoras 6-8-10).",
      conceptTag: "Teorema Pythagoras",
      difficulty: "Mudah",
      xpReward: 15,
    },
    {
      id: "ex_m_6",
      questionNumber: 6,
      question: "Sebuah barisan memiliki rumus Un = n² + 2n. Suku ke-6 dari barisan tersebut adalah...",
      options: ["48", "36", "40", "52"],
      correctAnswer: 0,
      explanation: "U₆ = 6² + 2(6) = 36 + 12 = 48.",
      conceptTag: "Pola Bilangan",
      difficulty: "Mudah",
      xpReward: 15,
    },
    {
      id: "ex_m_7",
      questionNumber: 7,
      question: "Persamaan garis yang bergradien 3 dan melalui titik (0, 4) adalah...",
      options: ["y = 3x + 4", "y = 3x - 4", "y = 4x + 3", "3y = x + 4"],
      correctAnswer: 0,
      explanation: "Bentuk persamaan y = mx + c. Dengan m = 3 dan c = 4, maka y = 3x + 4.",
      conceptTag: "Persamaan Garis Lurus",
      difficulty: "Mudah",
      xpReward: 15,
    },
    {
      id: "ex_m_8",
      questionNumber: 8,
      question: "Jarak titik K(2, -1) ke titik L(6, 2) adalah...",
      options: ["5 satuan", "4 satuan", "7 satuan", "6 satuan"],
      correctAnswer: 0,
      explanation: "d = √[(6-2)² + (2 - (-1))²] = √[4² + 3²] = √25 = 5 satuan.",
      conceptTag: "Koordinat Kartesius",
      difficulty: "Sedang",
      xpReward: 15,
    },
    {
      id: "ex_m_9",
      questionNumber: 9,
      question: "Pasangan garis berikut yang saling SEJAJAR adalah...",
      options: ["y = 2x + 1 dan y = 2x - 5", "y = 2x + 1 dan y = -1/2x + 3", "y = 3x dan y = -3x", "y = x + 2 dan y = 2x + 2"],
      correctAnswer: 0,
      explanation: "Dua garis sejajar memiliki gradien yang sama (m₁ = m₂ = 2).",
      conceptTag: "Persamaan Garis Lurus",
      difficulty: "Sedang",
      xpReward: 15,
    },
    {
      id: "ex_m_10",
      questionNumber: 10,
      question: "Keliling sebuah persegi panjang yang berukuran panjang (2x + 3) cm dan lebar (x + 1) cm adalah 38 cm. Nilai x adalah...",
      options: ["5", "4", "6", "7"],
      correctAnswer: 0,
      explanation: "K = 2(p + l) ➔ 38 = 2((2x+3) + (x+1)) ➔ 38 = 2(3x + 4) ➔ 19 = 3x + 4 ➔ 3x = 15 ➔ x = 5.",
      conceptTag: "SPLDV / Aljabar",
      difficulty: "HOTS",
      xpReward: 20,
    },
  ],
};

// =========================================================================
// 5. PERSONALIZED LEARNING RECOMMENDATIONS
// =========================================================================

export const INITIAL_LEARNING_RECOMMENDATIONS: LearningRecommendation[] = [
  {
    id: "rec_1",
    subjectId: "sub_smp_mat",
    subjectName: "Matematika",
    chapterId: "ch_smp_mat_3",
    chapterTitle: "Relasi dan Fungsi Linear",
    reason: "Berdasarkan hasil kuis terakhir, kamu masih perlu memperkuat rumus f(x) = ax + b.",
    difficulty: "Perlu Penguatan",
    badgeText: "Fokus Remedial 🎯",
    actionText: "Pelajari Konsep Fungsi Sekarang",
    estimatedMinutes: 9,
  },
  {
    id: "rec_2",
    subjectId: "sub_smp_ipa",
    subjectName: "Ilmu Pengetahuan Alam (IPA)",
    chapterId: "ch_smp_ipa_1",
    chapterTitle: "Uji Reagen Nutrisi & Enzim",
    reason: "Materi ini sering keluar dengan bobot 20% pada Ujian Sumatif Semester.",
    difficulty: "Prioritas Ujian",
    badgeText: "Target Ujian 🌟",
    actionText: "Review Tabel Enzim",
    estimatedMinutes: 8,
  },
  {
    id: "rec_3",
    subjectId: "sub_smp_mat",
    subjectName: "Matematika",
    chapterId: "ch_smp_mat_1",
    chapterTitle: "Barisan Aritmetika Bertingkat",
    reason: "Tingkatkan skormu ke tingkat Olimpiade setelah menguasai pola dasar.",
    difficulty: "Lanjutan",
    badgeText: "Tantangan HOTS 🔥",
    actionText: "Coba Soal Bertingkat",
    estimatedMinutes: 12,
  },
];

// =========================================================================
// 6. DEFAULT RESUME STATE
// =========================================================================

export const INITIAL_RESUME_STATE: ResumeLearningState = {
  subjectId: "sub_smp_mat",
  subjectName: "Matematika",
  chapterId: "ch_smp_mat_1",
  chapterTitle: "Bab 1: Pola Bilangan & Barisan",
  lessonId: "les_smp_mat_1",
  lessonTitle: "Pola Bilangan, Barisan Aritmetika & Geometri",
  progressPercentage: 72,
  lastAccessedTime: "Hari ini, 15:30 WIB",
};
