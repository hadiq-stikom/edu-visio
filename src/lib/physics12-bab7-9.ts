import { Physics12TopicContent } from './physics12-types';

export const PHYSICS12_BAB_7_9: Record<string, Physics12TopicContent> = {
  // =========================================================
  // BAB 7: RELATIVITAS
  // =========================================================
  'time-dilation': {
    simulationType: 'time-dilation',
    chapter: 'Bab 7: Relativitas',
    title: 'Postulat Einstein & Dilatasi Waktu',
    tagline: 'Memahami mengapa waktu berjalan lebih lambat bagi pengamat yang bergerak mendekati kecepatan cahaya.',
    estimatedTime: '18 Menit Baca + 10 Menit Simulasi',
    bigIdea: 'Karena kecepatan cahaya c selalu sama bagi semua pengamat—baik yang diam maupun yang melesat di roket—alam semesta "mengorbankan" kemutlakan waktu: semakin mendekati c kecepatanmu bergerak, semakin lambat detak waktumu dibanding orang yang diam!',
    learningObjectives: [
      'Menjelaskan dua postulat Teori Relativitas Khusus Einstein (1905).',
      'Menghitung Faktor Lorentz γ = 1 / √(1 - v²/c²) dan membedakan waktu sejati Δt₀ dengan waktu dilatasi Δt.',
      'Menghubungkan dilatasi waktu dengan kontraksi panjang dan Paradoks Kembar secara tepat.',
    ],
    analogy: {
      title: 'Jam Cahaya di Dalam Kereta Cepat',
      story: 'Bayangkan jam khusus yang berdetak setiap kali seberkas cahaya memantul naik-turun di antara lantai dan langit-langit roket. Bagi astronot di dalam roket, cahaya cukup bergerak lurus vertikal (lintasan pendek → Δt₀ singkat). Namun bagi pengamat di Bumi yang melihat roket melesat ke samping, cahaya itu tampak menempuh lintasan miring segitiga yang JAUH lebih panjang! Karena kelajuan cahaya c tidak boleh bertambah, waktu yang dibutuhkan untuk satu detak jam di mata pengamat Bumi menjadi lebih lama (Δt > Δt₀).',
      connection: 'Di simulasi, lihat jarum jam di Bumi (kiri) berputar normal 100%, sementara jarum jam di Pesawat (kanan) melambat proporsional dengan 1/γ saat fraksi kecepatan cahaya v digeser mendekati 0,99c!',
    },
    concepts: [
      {
        heading: '1. Dua Postulat Relativitas Khusus Einstein',
        body: 'Postulat I (Prinsip Relativitas): Semua hukum fisika berbentuk sama di semua kerangka acuan inersia (bergerak dengan kecepatan tetap). Postulat II (Kekonstanan Laju Cahaya): Kecepatan cahaya di ruang hampa (c ≈ 3 × 10⁸ m/s) bernilai SAMA bagi semua pengamat, tidak bergantung pada gerak sumber cahaya maupun gerak pengamatnya.',
      },
      {
        heading: '2. Dilatasi Waktu (Δt = γ · Δt₀) & Kontraksi Panjang',
        body: 'Akibat kecepatan cahaya konstan, selang waktu tidak lagi universal. Δt₀ disebut WAKTU SEJATI (proper time)—selang waktu dua kejadian yang diukur pengamat yang DIAM relatif terhadap jam/kejadian (misal jam di tangan astronot di dalam pesawat). Sedangkan Δt adalah waktu yang diukur pengamat luar yang melihat jam bergerak (misal pengamat di Bumi): Δt = γ · Δt₀, dengan Faktor Lorentz γ = 1 / √(1 - v²/c²) ≥ 1. Karena γ ≥ 1, maka Δt SELALU lebih besar daripada Δt₀ (waktu astronot melambat!). Sebagai pasangan kembarannya, panjang benda yang bergerak diukur MEMENDEK searah geraknya: L = L₀ / γ (Kontraksi Panjang).',
        highlight: 'Trik angka Triple Pythagoras agar menghitung cepat: v = 0,6c → γ = 1,25 (5/4); v = 0,8c → γ = 1,667 (5/3); v = 0,866c (½√3 c) → γ = 2,0!',
      },
      {
        heading: '3. Paradoks Kembar & Aplikasi GPS',
        body: 'Jika kembar A tinggal di Bumi dan kembar B berangkat dengan roket sangat cepat lalu berbalik arah pulang ke Bumi, kembar B akan pulang dalam usia lebih muda (bukan simetris, karena B mengalami percepatan/perlambatan saat memutar balik roketnya). Efek ini bukan fiksi ilmiah: satelit GPS mengorbit Bumi dengan kecepatan tinggi sehingga jam atomnya mengalami dilatasi waktu relativistik—tanpa koreksi rumus Einstein, navigasi Google Maps akan meleset belasan kilometer setiap harinya!',
      },
    ],
    formulas: [
      {
        name: 'Faktor Lorentz & Dilatasi Waktu',
        expression: 'γ = 1 / √(1 - v²/c²)   |   Δt = γ · Δt₀',
        variables: [
          { symbol: 'γ', meaning: 'Faktor Lorentz (selalu ≥ 1)', unit: 'tak bersatuan' },
          { symbol: 'Δt₀', meaning: 'Waktu sejati (diukur pengamat di kerangka kejadian / pesawat)', unit: 'sekon / tahun' },
          { symbol: 'Δt', meaning: 'Waktu dilatasi (diukur pengamat diam yang melihat jam bergerak)', unit: 'sekon / tahun' },
          { symbol: 'v', meaning: 'Kelajuan relatif pesawat terhadap pengamat', unit: 'm/s atau fraksi c' },
        ],
        readingTip: 'Selalu cek mana yang lebih besar: Δt (pengamat yang melihat pesawat melaju) selalu ≥ Δt₀ (orang di dalam pesawat).',
      },
      {
        name: 'Kontraksi Panjang (Relativitas Panjang)',
        expression: 'L = L₀ / γ = L₀ · √(1 - v²/c²)',
        variables: [
          { symbol: 'L₀', meaning: 'Panjang sejati (benda dalam keadaan diam)', unit: 'meter (m)' },
          { symbol: 'L', meaning: 'Panjang yang terukur oleh pengamat saat benda bergerak (L < L₀)', unit: 'meter (m)' },
        ],
        readingTip: 'Hanya dimensi yang SEJAJAR dengan arah gerak yang memendek; lebar/tinggi tegak lurus arah gerak tidak berubah.',
      },
    ],
    simulationGuide: {
      intro: 'Simulasi membandingkan putaran jarum jam di Bumi (Diam) dan jam di Pesawat Antariksa yang bergerak dengan kecepatan v (0 hingga 0,999c).',
      visualLegend: [
        { element: 'Jam Kiri (Bumi)', meaning: 'Berputar konstan 100% kecepatan normal sebagai kerangka pengamat diam.' },
        { element: 'Jam Kanan (Pesawat)', meaning: 'Berputar lebih lambat sebesar 1/γ kali kecepatan jam Bumi.' },
        { element: 'Faktor Lorentz (γ)', meaning: 'Menunjukkan berapa kali lebih lambat waktu pesawat berjalan dibanding Bumi.' },
      ],
      experiments: [
        {
          title: 'Misi 1: Mengamati Kecepatan Sehari-hari vs Kecepatan Relativistik',
          steps: 'Atur v = 0,100c (sudah 30.000 km/s!), lalu bandingkan saat v = 0,866c dan v = 0,990c.',
          observe: 'Pada 0,1c, γ = 1,005 (hampir tak terasa!). Pada 0,866c, γ = 2,000 (jam pesawat berputar tepat ½ kecepatan Bumi). Pada 0,990c, γ = 7,089 (jam pesawat nyaris 7× lebih lambat!).',
          whyItHappens: 'Kurva γ sangat datar di kecepatan rendah, lalu meroket tajam menuju tak terhingga ketika v mendekati 1,0c.',
        },
        {
          title: 'Misi 2: Mengecek Angka Emas v = 0,600c dan v = 0,800c',
          steps: 'Geser slider ke v = 0,600c dan v = 0,800c dan catat nilai γ serta persentase kecepatan waktu pesawat.',
          observe: 'v = 0,6c → γ = 1,250 (80% kecepatan normal); v = 0,8c → γ = 1,667 (60% kecepatan normal).',
          whyItHappens: 'Nilai √(1 - 0,6²) = 0,8 dan √(1 - 0,8²) = 0,6 membentuk pasangan Pythagoras klasik 3–4–5.',
        },
      ],
    },
    misconceptions: [
      {
        myth: 'Astronot di dalam pesawat berkecepatan 0,866c merasa gerakannya sendiri jadi lambat (slow-motion).',
        truth: 'Bagi astronot itu sendiri, detak jantung dan jam tangannya berjalan 100% normal! Yang tampak berbeda adalah perbandingan saat ia bertemu kembali atau mengamati jam di Bumi.',
        explanation: 'Sesuai Postulat I, semua proses fisika dan biologi berjalan normal di kerangka acuanmu sendiri.',
      },
      {
        myth: 'Waktu sejati Δt₀ selalu berarti waktu di Bumi.',
        truth: 'Δt₀ adalah waktu pada kerangka di mana jam/kejadian tersebut DIAM (di sini: di dalam pesawat), sedangkan Δt adalah waktu menurut pengamat yang melihat jam bergerak.',
        explanation: 'Jangan menghafal label "Bumi vs Pesawat" secara kaku; pahami siapa yang diam bersama jamnya (Δt₀) dan siapa yang melihat jam itu melintas (Δt).',
      },
    ],
    workedExamples: [
      {
        level: 'Dasar',
        title: 'Menghitung Dilatasi Waktu Partikel Muon',
        question: 'Sebuah partikel memiliki umur hidup diam Δt₀ = 2,2 μs. Jika partikel melaju dengan kelajuan v = 0,8c menuju pengamat di laboratorium Bumi, berapa umur hidupnya menurut pengamat di Bumi?',
        known: ['Δt₀ = 2,2 μs', 'v = 0,8c'],
        asked: 'Waktu dilatasi Δt di laboratorium',
        steps: [
          'γ = 1 / √(1 - 0,8²) = 1 / √0,36 = 1 / 0,6 = 5/3',
          'Δt = γ · Δt₀ = (5/3) · 2,2 μs ≈ 3,67 μs',
        ],
        answer: '3,67 μs (lebih lama, itulah sebabnya muon dari atmosfer atas bisa mencapai permukaan Bumi!).',
      },
      {
        level: 'Analisis',
        title: 'Menentukan Kecepatan dari Perbandingan Waktu',
        question: 'Agar waktu perjalanan menurut astronot di pesawat (Δt₀) hanya separuh dari waktu yang berlalu di Bumi (Δt), berapakah kecepatan pesawat tersebut?',
        known: ['Δt₀ = ½ Δt → Δt / Δt₀ = γ = 2'],
        asked: 'Kelajuan pesawat v',
        steps: [
          'γ = 1 / √(1 - v²/c²) = 2',
          '√(1 - v²/c²) = ½ → kuadratkan kedua ruas: 1 - v²/c² = ¼',
          'v²/c² = 3/4 → v = (√3 / 2) c ≈ 0,866c',
        ],
        answer: 'v = ½√3 c ≈ 0,866c.',
      },
    ],
    quickCheck: [
      {
        question: 'Sebuah roket memiliki panjang diam 100 m. Jika roket terbang melewati pengamat dengan kecepatan 0,6c, panjang roket yang terukur oleh pengamat adalah...',
        options: ['125 m', '100 m', '80 m', '60 m'],
        correctIndex: 2,
        explanation: 'Pada v = 0,6c, faktor √(1 - 0,6²) = 0,8. Maka L = L₀ · √(1 - v²/c²) = 100 × 0,8 = 80 m (memendek).',
      },
      {
        question: 'Jika waktu berjalan di dalam pesawat tercatat 6 tahun saat bergerak dengan laju 0,8c, maka waktu yang telah berlalu di Bumi adalah...',
        options: ['3,6 tahun', '4,8 tahun', '8 tahun', '10 tahun'],
        correctIndex: 3,
        explanation: 'Pada v = 0,8c, γ = 1/0,6 = 5/3. Maka Δt = (5/3) × 6 tahun = 10 tahun.',
      },
    ],
    summary: [
      'Kelajuan cahaya c selalu konstan di ruang hampa bagi semua pengamat inersia.',
      'Waktu berjalan lebih lambat di kerangka bergerak: Δt = γ · Δt₀ dengan γ = 1/√(1 - v²/c²) ≥ 1.',
      'Panjang benda yang bergerak tampak memendek searah gerak: L = L₀ / γ.',
    ],
  },

  'relativistic-velocity': {
    simulationType: 'relativistic-velocity',
    chapter: 'Bab 7: Relativitas',
    title: 'Penambahan Kecepatan Relativistik',
    tagline: 'Mengapa 0,8c + 0,8c tidak sama dengan 1,6c dan mengapa cahaya adalah batas laju semesta.',
    estimatedTime: '15 Menit Baca + 10 Menit Simulasi',
    bigIdea: 'Di kehidupan sehari-hari kecepatan tinggal dijumlahkan (Galileo: v₁ + v₂), namun pada kelajuan mendekati cahaya penjumlahan itu harus dibagi faktor koreksi (1 + v₁v₂/c²) agar hasil akhirnya TIDAK PERNAH melampaui kecepatan cahaya c!',
    learningObjectives: [
      'Membandingkan transformasi kecepatan klasik Galileo dengan penjumlahan kecepatan relativistik Einstein.',
      'Menghitung kecepatan relatif benda bergerak menurut pengamat diam maupun menurut benda lain.',
      'Membuktikan secara matematis bahwa menjumlahkan kecepatan dengan cahaya c tetap menghasilkan c.',
    ],
    analogy: {
      title: 'Berlari di Atas Eskalator yang Hampir Mencapai Batas Semesta',
      story: 'Jika kamu berjalan 5 km/jam di atas eskalator yang bergerak 3 km/jam, orang di lantai melihatmu melaju 8 km/jam—karena pada kecepatan kecil faktor koreksi (v₁v₂/c²) nyaris 0. Namun bayangkan eskalatornya melesat 0,8c dan kamu menembakkan laser 1,0c ke depan: karena waktu dan ruang di atas eskalator sudah terkompresi oleh relativitas, orang di lantai tetap mengukur laser itu tepat 1,0c!',
      connection: 'Di simulasi, lihat batang merah "Total Klasik (Galileo - Salah)" langsung melewati 1,0c, sementara batang ungu "Total Relativistik (Einstein)" selalu tertahan di bawah atau tepat 1,000c!',
    },
    concepts: [
      {
        heading: '1. Keterbatasan Transformasi Galileo',
        body: 'Dalam mekanika klasik Newton–Galileo, jika kereta melaju dengan kecepatan v₁ dan kamu melempar bola ke depan dengan kecepatan v₂ relatif terhadap kereta, kecepatan bola menurut stasiun adalah v = v₁ + v₂. Jika rumus ini dipakai pada partikel berkecepatan tinggi (misal v₁ = 0,7c dan v₂ = 0,7c), kita mendapat 1,4c—padahal Postulat II Einstein melarang sinyal atau materi bergerak melebihi c!',
      },
      {
        heading: '2. Rumus Penambahan Kecepatan Einstein & Aturan Tanda',
        body: 'Einstein menurunkan rumus kecepatan total menurut pengamat diam: v = (v₁ + v₂) / (1 + (v₁ · v₂) / c²). Jika v₂ ditembakkan BERLAWANAN arah dengan gerak pesawat v₁ (ke belakang), ganti tanda v₂ menjadi negatif (-v₂). Perhatikan: saat v₁ dan v₂ jauh lebih kecil dari c (seperti mobil 100 km/jam), suku (v₁·v₂)/c² ≈ 10⁻¹⁴ ≈ 0, sehingga rumus Einstein otomatis kembali menjadi v₁ + v₂ (Galileo)!',
        highlight: 'Uji konsistensi: Jika v₂ = c (menembakkan sinar laser dari pesawat berkecepatan v₁), maka v = (v₁ + c)/(1 + v₁c/c²) = (v₁ + c)/((c + v₁)/c) = c!',
      },
    ],
    formulas: [
      {
        name: 'Penambahan Kecepatan Relativistik',
        expression: 'v = (v₁ + v₂) / (1 + (v₁ · v₂) / c²)',
        variables: [
          { symbol: 'v', meaning: 'Kecepatan benda ke-2 menurut pengamat diam (Bumi)', unit: 'm/s atau fraksi c' },
          { symbol: 'v₁', meaning: 'Kecepatan kerangka bergerak (pesawat) terhadap Bumi', unit: 'm/s atau fraksi c' },
          { symbol: 'v₂', meaning: 'Kecepatan benda ke-2 (misil) relatif terhadap pesawat (+ searah, - berlawanan)', unit: 'm/s atau fraksi c' },
        ],
        readingTip: 'Jika v₁ dan v₂ sudah dalam fraksi c (misal 0,5c), cukup masukkan angkanya saja: (v₁ + v₂)/(1 + v₁·v₂).',
      },
    ],
    simulationGuide: {
      intro: 'Simulasi membandingkan batang grafik Galileo (merah) vs Einstein (ungu) secara langsung saat pesawat (v₁) menembakkan misil (v₂) searah geraknya.',
      visualLegend: [
        { element: 'Bar Merah (Galileo)', meaning: 'Hasil penjumlahan naif v₁ + v₂ (akan menyala peringatan merah jika > 1,0c).' },
        { element: 'Bar Ungu (Einstein)', meaning: 'Hasil relativistik sebenarnya yang selalu ≤ 1,000c.' },
      ],
      experiments: [
        {
          title: 'Misi 1: Menjumlahkan 0,5c + 0,5c',
          steps: 'Atur v₁ = 0,50c dan v₂ = 0,50c.',
          observe: 'Fisika klasik memprediksi 1,00c, tetapi hasil relativistik Einstein hanya 0,800c!',
          whyItHappens: 'Pembilang = 1,0, penyebut = 1 + (0,5 × 0,5) = 1,25 → 1,0 / 1,25 = 0,80c.',
        },
        {
          title: 'Misi 2: Menembakkan Cahaya (1,0c) dari Pesawat Supercepat',
          steps: 'Naikkan v₁ = 0,80c dan v₂ = 1,00c (laser cahaya), lalu coba v₁ = 1,00c dan v₂ = 1,00c.',
          observe: 'Meskipun bar Galileo melompat ke 1,80c atau 2,00c, bar Einstein tetap terkunci tepat di 1,000c!',
          whyItHappens: 'Struktur penyebut (1 + v₁·v₂/c²) memastikan laju cahaya c adalah batas kecepatan absolut di alam semesta.',
        },
      ],
    },
    misconceptions: [
      {
        myth: 'Jika dua pesawat saling mendekat masing-masing 0,7c menurut Bumi, maka satu pesawat melihat pesawat lain mendekat secepat 1,4c.',
        truth: 'Menurut pengamat Bumi jarak keduanya memang menyusut pada laju 1,4c, tetapi menurut pilot salah satu pesawat, laju pesawat lawannya adalah (0,7 + 0,7)/(1 + 0,49) ≈ 0,94c!',
        explanation: 'Kecepatan relatif satu objek dilihat dari objek lain harus selalu dihitung dengan rumus relativistik Einstein.',
      },
    ],
    workedExamples: [
      {
        level: 'Dasar',
        title: 'Pesawat Menembakkan Peluru Searah Gerak',
        question: 'Pesawat antariksa melaju 0,6c menjauhi Bumi dan menembakkan rudal searah geraknya dengan kelajuan 0,5c relatif terhadap pesawat. Berapakah kelajuan rudal menurut pengamat di Bumi?',
        known: ['v₁ = 0,6c', 'v₂ = +0,5c (searah)'],
        asked: 'Kelajuan rudal v terhadap Bumi',
        steps: [
          'v = (0,6c + 0,5c) / (1 + (0,6)(0,5))',
          'v = 1,1c / (1 + 0,30) = 1,1c / 1,3 = (11/13)c ≈ 0,846c',
        ],
        answer: '(11/13)c atau sekitar 0,846c.',
      },
      {
        level: 'Analisis',
        title: 'Dua Pesawat Saling Mendekat',
        question: 'Pesawat A bergerak ke kanan 0,8c dan pesawat B bergerak ke kiri 0,6c menurut stasiun ruang angkasa. Berapa laju pesawat A menurut pilot di pesawat B?',
        known: ['Dari sudut pandang B (diamkan B): stasiun bergerak ke kanan 0,6c, dan A bergerak ke kanan 0,8c terhadap stasiun', 'Jadi v₁ = 0,6c dan v₂ = 0,8c searah'],
        asked: 'Kelajuan relatif A terhadap B',
        steps: [
          'v = (0,6c + 0,8c) / (1 + 0,6 · 0,8)',
          'v = 1,4c / (1 + 0,48) = 1,4c / 1,48 ≈ 0,946c',
        ],
        answer: '0,946c (tetap di bawah c!).',
      },
    ],
    quickCheck: [
      {
        question: 'Sebuah roket melaju 0,4c dan menembakkan berkas sinar laser (kecepatan c) ke arah depan. Berapakah kecepatan sinar laser tersebut menurut pengamat di Bumi?',
        options: ['1,4c', '1,0c', '0,7c', '0,6c'],
        correctIndex: 1,
        explanation: 'Sesuai Postulat II dan rumus Einstein: (0,4c + c)/(1 + 0,4) = 1,4c / 1,4 = 1,0c.',
      },
      {
        question: 'Pesawat melaju 0,8c menjauhi Bumi, lalu melepaskan kapsul KE BELAKANG (arah menuju Bumi) dengan laju 0,5c relatif terhadap pesawat. Laju kapsul menurut pengamat di Bumi adalah...',
        options: ['0,5c', '0,3c', '0,21c', '0,93c'],
        correctIndex: 0,
        explanation: 'Karena ke belakang, v₂ = -0,5c. Maka v = (0,8c - 0,5c) / (1 + (0,8)(-0,5)) = 0,3c / (1 - 0,4) = 0,3c / 0,6 = 0,5c.',
      },
    ],
    summary: [
      'Penjumlahan kecepatan relativistik v = (v₁ + v₂)/(1 + v₁v₂/c²) mencegah benda melampaui laju cahaya c.',
      'Jika benda kedua bergerak berlawanan arah, masukkan tanda negatif pada v₂.',
      'Pada kecepatan rendah sehari-hari (v ≪ c), rumus Einstein menyatu dengan rumus klasik Galileo.',
    ],
  },

  // =========================================================
  // BAB 8: GEJALA KUANTUM
  // =========================================================
  'blackbody-radiation': {
    simulationType: 'blackbody-radiation',
    chapter: 'Bab 8: Gejala Kuantum',
    title: 'Radiasi Benda Hitam, Hukum Wien & Kuantum Planck',
    tagline: 'Mengungkap kelahiran fisika kuantum dari kegagalan teori klasik menjelaskan spektrum cahaya benda panas.',
    estimatedTime: '18 Menit Baca + 10 Menit Simulasi',
    bigIdea: 'Setiap benda hangat memancarkan radiasi: makin panas suhunya, total energi pancarannya meledak sangat cepat (T⁴) dan puncak warna cahayanya bergeser ke panjang gelombang lebih pendek (merah → kuning → putih → biru), yang hanya bisa dijelaskan oleh gagasan radikal Planck bahwa energi terkuantisasi!',
    learningObjectives: [
      'Menjelaskan konsep benda hitam ideal dan Hukum Stefan–Boltzmann (P = e·σ·A·T⁴).',
      'Menghitung panjang gelombang puncak radiasi dengan Hukum Pergeseran Wien (λ_max · T = b).',
      'Menjelaskan mengapa fisika klasik mengalami "Bencana Ultraviolet" dan bagaimana hipotesis kuantum Planck E = n·h·f mengatasinya.',
    ],
    analogy: {
      title: 'Besi Membara di Pandai Besi & Anak Tangga Energi',
      story: 'Saat pandai besi memanaskan besi, awalnya besi memancarkan panas tak terlihat (inframerah), lalu membara merah gelap, berubah jingga-kuning terang, hingga akhirnya berpijar putih kebiruan saat sangat panas. Fisika klasik dulu mengira cahaya panas bisa dipancarkan dengan ukuran energi sembarang sehingga menghasilkan radiasi UV tak terhingga ("Bencana Ultraviolet"). Max Planck memecahkan misteri itu dengan membayangkan energi hanya boleh naik-turun lewat "anak tangga" paket energi (E = h·f) sehingga gelombang frekuensi sangat tinggi mahal energinya dan kurvanya kembali turun!',
      connection: 'Di simulasi, saat kamu menggeser suhu T dari 3.000 K ke 10.000 K, lihat puncak kurva bergeser ke KIRI (λ makin kecil/biru) dan warna bintang berubah dari merah-oranye menjadi putih-biru!',
    },
    concepts: [
      {
        heading: '1. Hukum Stefan–Boltzmann & Benda Hitam',
        body: 'Benda hitam ideal (blackbody) adalah penyerap dan pemancar radiasi kalor paling sempurna (emisivitas e = 1). Menurut Josef Stefan dan Ludwig Boltzmann, total daya radiasi kalor per satuan waktu berbanding lurus dengan pangkat empat suhu mutlak (dalam Kelvin!): P = e · σ · A · T⁴, di mana σ = 5,67 × 10⁻⁸ W/(m²·K⁴). Jadi menaikkan suhu Kelvin 2 kali lipat membuat pancaran energinya melonjak 2⁴ = 16 kali lipat!',
      },
      {
        heading: '2. Hukum Pergeseran Wien (λ_max · T = b)',
        body: 'Wilhelm Wien menemukan bahwa panjang gelombang dengan intensitas paling kuat (λ_max) berbanding terbalik dengan suhu mutlaknya: λ_max · T = b, di mana b ≈ 2,898 × 10⁻³ m·K. Itulah sebabnya para astronom bisa mengukur suhu bintang jauh hanya dari warnanya: bintang merah (~3.000 K) lebih dingin daripada Matahari kuning-hijau (~5.800 K), dan bintang biru (> 9.000 K) jauh lebih panas!',
        highlight: 'Suhu pada kedua hukum WAJIB dalam Kelvin (K = °C + 273), bukan Celsius!',
      },
      {
        heading: '3. Bencana Ultraviolet & Kelahiran Kuantum Planck',
        body: 'Hukum klasik Rayleigh–Jeans memprediksi intensitas radiasi akan terus melesat menuju tak terhingga di panjang gelombang pendek (UV), yang jelas bertentangan dengan data percobaan. Pada tahun 1900, Max Planck mengusulkan bahwa osilator atom hanya dapat memancarkan/menyerap energi dalam kelipatan diskrit kuanta: E = n · h · f. Karena pada frekuensi tinggi satu paket energi h·f terlalu "mahal", peluang terisinya menurun drastis sehingga kurva intensitas melengkung turun dan cocok 100% dengan eksperimen!',
      },
    ],
    formulas: [
      {
        name: 'Hukum Pergeseran Wien',
        expression: 'λ_max · T = b   (b = 2,898 × 10⁻³ m·K ≈ 2,9 × 10⁶ nm·K)',
        variables: [
          { symbol: 'λ_max', meaning: 'Panjang gelombang dengan intensitas radiasi maksimum', unit: 'meter (m) atau nm' },
          { symbol: 'T', meaning: 'Suhu mutlak permukaan benda/bintang', unit: 'Kelvin (K)' },
          { symbol: 'b', meaning: 'Tetapan Pergeseran Wien', unit: 'm·K' },
        ],
        readingTip: 'Suhu tinggi (T besar) menghasilkan panjang gelombang puncak pendek (λ kecil = warna kebiruan).',
      },
      {
        name: 'Hukum Stefan–Boltzmann & Kuantum Planck',
        expression: 'P = e · σ · A · T⁴   |   E = n · h · f',
        variables: [
          { symbol: 'P', meaning: 'Daya radiasi total yang dipancarkan', unit: 'Watt (W)' },
          { symbol: 'e', meaning: 'Emisivitas permukaan (0 ≤ e ≤ 1; benda hitam = 1)', unit: 'tak bersatuan' },
          { symbol: 'σ', meaning: 'Konstanta Stefan–Boltzmann = 5,67 × 10⁻⁸', unit: 'W/(m²·K⁴)' },
          { symbol: 'n', meaning: 'Bilangan bulat kuantum (1, 2, 3, ...)', unit: 'tak bersatuan' },
        ],
        readingTip: 'Gunakan perbandingan P₂/P₁ = (T₂/T₁)⁴ agar cepat menghitung perubahan daya radiasi.',
      },
    ],
    simulationGuide: {
      intro: 'Simulasi memplot Kurva Planck (Intensitas vs Panjang Gelombang λ) sekaligus memvisualisasikan warna bintang pijar saat Suhu Mutlak T diubah antara 3.000 K dan 10.000 K.',
      visualLegend: [
        { element: 'Pita Pelangi (400–700 nm)', meaning: 'Rentang Spektrum Cahaya Tampak; di kirinya adalah UV dan di kanannya adalah Inframerah.' },
        { element: 'Garis Vertikal Putus-Putus (λ_max)', meaning: 'Posisi panjang gelombang puncak yang bergeser sesuai Hukum Wien.' },
        { element: 'Bola Bintang Bercahaya', meaning: 'Warna dominan permukaan benda/bintang pada suhu T tersebut.' },
      ],
      experiments: [
        {
          title: 'Misi 1: Menemukan Suhu Permukaan Matahari (~5.800 K)',
          steps: 'Geser suhu T dari 3.000 K perlahan naik sampai puncak λ_max tepat berada di ~500 nm (tengah spektrum hijau).',
          observe: 'Pada T ≈ 5.800 K, puncak kurva berada di ~500 nm dan warna bintang tampak kuning-putih hangat—itulah suhu Matahari kita!',
          whyItHappens: 'λ_max = 2,898 × 10⁶ / 5796 ≈ 500 nm.',
        },
        {
          title: 'Misi 2: Mengamati Bintang Dingin vs Bintang Superpanas',
          steps: 'Bandingkan posisi kurva dan warna bintang di 3.000 K vs 9.500 K.',
          observe: 'Pada 3.000 K, bintang merah dan puncaknya berada di luar spektrum tampak (Inframerah ~966 nm). Pada 9.500 K, bintang biru menyilaukan dan puncaknya bergeser ke Ultraviolet (~305 nm).',
          whyItHappens: 'Suhu lebih tinggi memancarkan energi total jauh lebih besar dan menggeser puncak ke energi foton lebih tinggi (λ lebih pendek).',
        },
      ],
    },
    misconceptions: [
      {
        myth: 'Api atau bintang berwarna MERAH adalah yang paling panas, sedangkan warna BIRU itu dingin (mengikuti label keran air!).',
        truth: 'Dalam fisika radiasi termal, justru sebaliknya: benda memijar MERAH bersuhu lebih rendah (~3.000 K), sedangkan pijar BIRU bersuhu jauh lebih panas (> 9.000 K)!',
        explanation: 'Warna biru memiliki panjang gelombang lebih pendek (energi foton lebih tinggi) sehingga hanya dominan di suhu sangat tinggi.',
      },
    ],
    workedExamples: [
      {
        level: 'Dasar',
        title: 'Mengukur Suhu Bintang dengan Hukum Wien',
        question: 'Spektrum bintang Rigel memiliki puncak intensitas pada panjang gelombang 240 nm. Jika b = 2,88 × 10⁻³ m·K, berapakah suhu permukaannya?',
        known: ['λ_max = 240 nm = 2,4 × 10⁻⁷ m', 'b = 2,88 × 10⁻³ m·K'],
        asked: 'Suhu permukaan T',
        steps: [
          'T = b / λ_max = (2,88 × 10⁻³) / (2,4 × 10⁻⁷)',
          'T = 1,2 × 10⁴ = 12.000 Kelvin',
        ],
        answer: '12.000 Kelvin (tergolong bintang raksasa biru yang sangat panas!).',
      },
      {
        level: 'Analisis',
        title: 'Perbandingan Daya Radiasi Stefan–Boltzmann',
        question: 'Sebuah filamen lampu memancarkan daya 20 W pada suhu 1.000 K. Jika suhunya dinaikkan menjadi 2.000 K (luas dan emisivitas tetap), berapa daya radiasinya sekarang?',
        known: ['P₁ = 20 W pada T₁ = 1.000 K', 'T₂ = 2.000 K = 2 T₁'],
        asked: 'Daya radiasi P₂',
        steps: [
          'P₂ / P₁ = (T₂ / T₁)⁴ = (2.000 / 1.000)⁴ = 2⁴ = 16',
          'P₂ = 16 × 20 W = 320 Watt',
        ],
        answer: '320 Watt.',
      },
    ],
    quickCheck: [
      {
        question: 'Jika suhu mutlak sebuah benda hitam diturunkan menjadi setengah dari suhu awalnya, maka panjang gelombang puncak radiasinya (λ_max) menjadi...',
        options: ['¼ kali semula', '½ kali semula', '2 kali semula', '4 kali semula'],
        correctIndex: 2,
        explanation: 'Karena λ_max · T = konstan, menurunkan T menjadi ½× membuat λ_max naik menjadi 2× semula.',
      },
      {
        question: 'Solusi Max Planck untuk mengatasi kegagalan teori klasik ("Bencana Ultraviolet") pada radiasi benda hitam adalah...',
        options: [
          'Energi gelombang elektromagnetik merambat dengan laju berubah-ubah',
          'Energi radiasi dipancarkan dalam paket-paket diskrit sebesar E = n·h·f',
          'Cahaya hanya merambat dalam medium eter',
          'Emisivitas semua benda bernilai nol di suhu tinggi',
        ],
        correctIndex: 1,
        explanation: 'Kuantisasi energi E = n·h·f membatasi pancaran di frekuensi sangat tinggi sehingga kurva teoretis cocok dengan hasil eksperimen.',
      },
    ],
    summary: [
      'Daya radiasi benda hitam sebanding dengan T⁴ (P = eσAT⁴).',
      'Hukum Pergeseran Wien: λ_max · T = b (benda lebih panas memancarkan puncak ke arah biru/λ pendek).',
      'Teori Kuantum Planck (E = nhf) menjelaskan spektrum radiasi benda hitam secara akurat dan mengawali fisika kuantum.',
    ],
  },

  'photoelectric-effect': {
    simulationType: 'photoelectric-effect',
    chapter: 'Bab 8: Gejala Kuantum',
    title: 'Efek Fotolistrik & Teori Foton Einstein',
    tagline: 'Mengapa cahaya redup berfrekuensi tinggi bisa melepaskan elektron sementara cahaya terang berfrekuensi rendah gagal total.',
    estimatedTime: '18 Menit Baca + 10 Menit Simulasi',
    bigIdea: 'Setiap foton cahaya menumbuk satu elektron secara pribadi (satu-lawan-satu). Jika energi satu foton (E = hf) belum melampaui energi ikat logam (Fungsi Kerja W₀), berjuta-juta foton sekalipun (intensitas tinggi) TIDAK akan sanggup melepaskan satu elektron pun!',
    learningObjectives: [
      'Menjelaskan syarat terjadinya efek fotolistrik: frekuensi f > f₀ (atau λ < λ₀, E > W₀).',
      'Membedakan pengaruh FREKUENSI (mengatur energi kinetik Ek_max) dan INTENSITAS (mengatur jumlah elektron/arus fotolistrik).',
      'Menghitung energi kinetik maksimum elektron dan potensial henti (e·V_s = hf - W₀).',
    ],
    analogy: {
      title: 'Koin Masuk Wahana: Nilai Koin vs Jumlah Koin',
      story: 'Misalkan tiket masuk wahana adalah 1 koin emas (W₀ = 4,3 eV untuk Seng). Meski kamu datang membawa sekarung penuh berisi 10.000 koin perak bernilai masing-masing 2 eV (intensitas tinggi, frekuensi di bawah ambang), penjaga tetap menolakmu karena satu koinnya kurang dari 4,3 eV! Namun jika kamu punya cukup 1 koin berlian 5 eV (frekuensi di atas ambang), kamu langsung masuk dan dapat kembalian 0,7 eV (Energi Kinetik Ek)! Semakin banyak koin berlian (intensitas diperbesar), semakin banyak orang yang masuk.',
      connection: 'Di simulasi, ubah slider Frekuensi untuk mengubah warna dan energi tiap foton (apakah Ek > 0); ubah slider Intensitas untuk memperbanyak jumlah gelombang foton yang ditembakkan.',
    },
    concepts: [
      {
        heading: '1. Mengapa Teori Gelombang Klasik Gagal?',
        body: 'Teori klasik mengira cahaya adalah gelombang kontinu sehingga cahaya apa pun—asal sangat terang (intensitas besar)—lambat laun akan mengumpulkan cukup energi untuk melepaskan elektron. Kenyataannya di laboratorium: (1) jika frekuensi f < frekuensi ambang f₀, cahaya seterang apa pun TIDAK melepaskan elektron; (2) jika f > f₀, cahaya paling redup pun langsung melepaskan elektron seketika tanpa jeda waktu; (3) kelajuan elektron hanya bergantung pada frekuensi f, bukan intensitas!',
      },
      {
        heading: '2. Persamaan Efek Fotolistrik Einstein (Nobel Fisika 1921)',
        body: 'Albert Einstein menerapkan teori foton Planck: 1 foton membawa energi E = h·f dan menyerahkannya sekaligus ke 1 elektron. Sebagian energi sebesar W₀ = h·f₀ (Fungsi Kerja logam) dipakai elektron untuk membebaskan diri dari tarikan logam, dan sisanya menjadi Energi Kinetik Maksimum: Ek_max = h·f - W₀ = h·(f - f₀). Jika dipasang tegangan penahan hingga arus nol (Potensial Henti V_s), berlaku e · V_s = Ek_max.',
        highlight: 'Frekuensi (f) menentukan Energi Kinetik (Ek_max); Intensitas (I) menentukan Jumlah Elektron terlepas (kuat arus) JIKA f > f₀!',
      },
    ],
    formulas: [
      {
        name: 'Persamaan Fotolistrik Einstein',
        expression: 'Ek_max = h·f - W₀ = h·(f - f₀) = e · V_s',
        variables: [
          { symbol: 'Ek_max', meaning: 'Energi kinetik maksimum fotoelektron', unit: 'Joule (J) atau eV' },
          { symbol: 'h', meaning: 'Konstanta Planck (6,63×10⁻³⁴ J·s atau 4,14×10⁻¹⁵ eV·s)', unit: 'J·s atau eV·s' },
          { symbol: 'W₀', meaning: 'Fungsi kerja / energi ambang logam = h·f₀ = hc/λ₀', unit: 'Joule (J) atau eV' },
          { symbol: 'f₀', meaning: 'Frekuensi ambang minimum logam', unit: 'Hertz (Hz)' },
          { symbol: 'V_s', meaning: 'Potensial henti (stopping potential)', unit: 'Volt (V)' },
        ],
        readingTip: 'Pada grafik Ek_max terhadap f, kemiringan (gradien) garis lurusnya selalu bernilai konstanta Planck h untuk logam apa pun!',
      },
    ],
    simulationGuide: {
      intro: 'Simulasi menembakkan laser foton (kiri) ke pelat logam sasaran (Na, Zn, atau Cu) dengan pengatur Frekuensi (f) dan Intensitas cahaya.',
      visualLegend: [
        { element: 'Garis Gelombang Berwarna (Kiri)', meaning: 'Foton cahaya dengan warna sesuai panjang gelombang; jumlahnya naik saat Intensitas digeser.' },
        { element: 'Pelat Logam (Tengah)', meaning: 'Sasaran dengan Fungsi Kerja khas: Natrium (2,28 eV), Seng (4,30 eV), Tembaga (4,70 eV).' },
        { element: 'Titik Biru (e⁻) Melaju ke Kanan', meaning: 'Fotoelektron yang berhasil lepas (hanya muncul jika E_foton > W₀).' },
      ],
      experiments: [
        {
          title: 'Misi 1: Membuktikan Intensitas Tak Menolong di Bawah Ambang',
          steps: 'Pilih logam Seng (Zn, W₀ = 4,3 eV) dan atur frekuensi di f = 6,0 × 10¹⁴ Hz (cahaya hijau). Naikkan Intensitas dari 1 sampai maksimal 10!',
          observe: 'Banyak sekali foton hijau menabrak pelat Seng, tetapi TIDAK SATU PUN elektron biru terlepas (Ek = 0,00 eV)!',
          whyItHappens: 'Energi satu foton hijau hanya ~2,48 eV (< 4,3 eV), sehingga tidak ada elektron yang sanggup menembus fungsi kerja Seng.',
        },
        {
          title: 'Misi 2: Menemukan Frekuensi Ambang & Efek Intensitas di Atas Ambang',
          steps: 'Tetap di Seng (Zn). Naikkan frekuensi perlahan melewati 10,4 × 10¹⁴ Hz (UV) hingga Ek > 0. Lalu ubah Intensitas dari 2 ke 9.',
          observe: 'Elektron mulai terlepas tepat di atas ~10,4 × 10¹⁴ Hz. Saat intensitas dinaikkan, jumlah elektron yang lepas makin ramai, tetapi nilai Ek_max tidak berubah!',
          whyItHappens: 'Intensitas memperbanyak jumlah foton (menambah arus fotoelektron), bukan energi tiap foton.',
        },
      ],
    },
    misconceptions: [
      {
        myth: 'Cahaya yang lebih terang (intensitas tinggi) membuat elektron terpental lebih cepat (Ek lebih besar).',
        truth: 'Intensitas hanya menambah JUMLAH elektron yang keluar; yang memperbesar kecepatan/Ek elektron adalah menaikkan FREKUENSI (atau memperpendek panjang gelombang).',
        explanation: '1 foton berinteraksi dengan 1 elektron; intensitas tinggi berarti lebih banyak foton datang per detik, bukan energi per fotonnya lebih besar.',
      },
    ],
    workedExamples: [
      {
        level: 'Dasar',
        title: 'Menghitung Energi Kinetik dan Potensial Henti',
        question: 'Logam Natrium (W₀ = 2,28 eV) disinari cahaya ungu dengan energi foton 3,10 eV. Berapakah Ek_max elektron yang lepas dan potensial hentinya?',
        known: ['W₀ = 2,28 eV', 'E = 3,10 eV'],
        asked: 'Ek_max (eV) dan Potensial Henti V_s (Volt)',
        steps: [
          'Ek_max = E - W₀ = 3,10 - 2,28 = 0,82 eV',
          'Karena e · V_s = Ek_max dalam satuan eV, maka V_s = 0,82 Volt',
        ],
        answer: 'Ek_max = 0,82 eV dan Potensial Henti V_s = 0,82 Volt.',
      },
      {
        level: 'Analisis',
        title: 'Menentukan Panjang Gelombang Maksimum (Ambang)',
        question: 'Sebuah logam memiliki fungsi kerja W₀ = 4,0 eV (gunakan hc = 1240 eV·nm). Berapa panjang gelombang maksimum cahaya yang masih mampu melepaskan elektron?',
        known: ['W₀ = 4,0 eV', 'hc = 1240 eV·nm'],
        asked: 'Panjang gelombang ambang λ₀',
        steps: [
          'Syarat batas: hc / λ₀ = W₀ → λ₀ = hc / W₀',
          'λ₀ = 1240 / 4,0 = 310 nm (daerah Ultraviolet)',
        ],
        answer: 'λ₀ = 310 nm (cahaya tampak 400–700 nm tidak bisa melepaskan elektron dari logam ini).',
      },
    ],
    quickCheck: [
      {
        question: 'Pada percobaan efek fotolistrik dengan f > f₀, jika kita menaikkan INTENSITAS cahaya tanpa mengubah warnanya, maka yang meningkat adalah...',
        options: [
          'Energi kinetik maksimum elektron',
          'Fungsi kerja logam',
          'Jumlah elektron yang terlepas per detik (arus fotolistrik)',
          'Potensial henti (V_s)',
        ],
        correctIndex: 2,
        explanation: 'Intensitas sebanding dengan jumlah foton yang datang per detik, sehingga menambah jumlah fotoelektron (kuat arus) tanpa mengubah Ek_max atau V_s.',
      },
      {
        question: 'Jika frekuensi ambang suatu logam adalah 6 × 10¹⁴ Hz dan logam disinari cahaya berfrekuensi 8 × 10¹⁴ Hz (h = 6,6 × 10⁻³⁴ J·s), energi kinetik maksimum fotoelektron adalah...',
        options: ['1,32 × 10⁻¹⁹ J', '3,96 × 10⁻¹⁹ J', '5,28 × 10⁻¹⁹ J', '9,24 × 10⁻¹⁹ J'],
        correctIndex: 0,
        explanation: 'Ek_max = h(f - f₀) = (6,6 × 10⁻³⁴) × (8 - 6) × 10¹⁴ = 6,6 × 10⁻³⁴ × 2 × 10¹⁴ = 1,32 × 10⁻¹⁹ J.',
      },
    ],
    summary: [
      'Efek fotolistrik hanya terjadi jika frekuensi cahaya melebihi frekuensi ambang (f > f₀ atau E > W₀).',
      'Ek_max = hf - W₀ = e·V_s bergantung pada frekuensi cahaya dan jenis logam, bukan intensitas.',
      'Jika f > f₀ sudah terpenuhi, memperbesar intensitas akan memperbanyak jumlah elektron yang keluar.',
    ],
  },

  'compton-effect': {
    simulationType: 'compton-effect',
    chapter: 'Bab 8: Gejala Kuantum',
    title: 'Efek Compton & Momentum Foton',
    tagline: 'Bukti langsung bahwa cahaya tidak hanya membawa energi, tetapi juga memiliki momentum seperti partikel!',
    estimatedTime: '15 Menit Baca + 10 Menit Simulasi',
    bigIdea: 'Saat foton Sinar-X menabrak elektron diam layaknya dua bola biliar, foton terpental dengan sudut θ dan elektron terpental ke arah lain. Sebagian energi & momentum foton diberikan ke elektron sehingga panjang gelombang foton hambur SELALU memanjang (Δλ = λ\' - λ₀ > 0)!',
    learningObjectives: [
      'Menghitung momentum foton (p = h / λ) dan membuktikan sifat partikel cahaya.',
      'Menghitung pergeseran panjang gelombang Compton: Δλ = (h / m₀c)(1 - cos θ).',
      'Menganalisis kondisi pergeseran minimal (θ = 0°) dan pergeseran maksimal (θ = 180°).',
    ],
    analogy: {
      title: 'Tumbukan Bola Biliar di Atas Meja',
      story: 'Jika gelombang air biasa menabrak pelampung, frekuensi dan panjang gelombang pantulannya selalu sama dengan asalnya. Namun pada eksperimen Compton, Sinar-X yang menabrak elektron bebas justru keluar dengan warna/frekuensi yang turun (λ memanjang)—persis seperti bola biliar putih yang kehilangan sebagian tenaganya karena membuat bola target terpental meluncur!',
      connection: 'Di simulasi, perhatikan Foton Awal biru (λ₀) menabrak titik elektron merah: semakin besar sudut belok θ yang kamu geser, semakin terpental elektron dan semakin besar pertambahan panjang gelombang Δλ.',
    },
    concepts: [
      {
        heading: '1. Momentum Foton (p = h / λ)',
        body: 'Meskipun massa diam foton nol, menurut relativitas (E = p·c untuk m₀ = 0) dan kuantum (E = h·f = hc/λ), setiap foton membawa momentum sebesar p = E / c = h / λ. Semakin pendek panjang gelombang cahaya (seperti Sinar-X), semakin besar momentum tumbukannya!',
      },
      {
        heading: '2. Hukum Kekekalan Momentum & Energi pada Hamburan Compton',
        body: 'Arthur H. Compton (1923) menembakkan sinar-X berpanjang gelombang λ₀ ke target grafit (elektron diam bermassa m₀). Dengan menerapkan Kekekalan Momentum Vektor 2 dimensi dan Kekekalan Energi Relativistik pada tumbukan elastis foton–elektron, diperoleh pergeseran panjang gelombang: Δλ = λ\' - λ₀ = (h / m₀c)(1 - cos θ), di mana konstanta λ_C = h / (m₀c) ≈ 0,00243 nm disebut Panjang Gelombang Compton elektron.',
        highlight: 'Nilai kunci cos θ: θ = 0° (lurus) → Δλ = 0 | θ = 90° (tegak lurus) → Δλ = λ_C = 0,00243 nm | θ = 180° (terpental balik) → Δλ_max = 2·λ_C = 0,00486 nm!',
      },
    ],
    formulas: [
      {
        name: 'Pergeseran Panjang Gelombang Compton & Momentum Foton',
        expression: 'Δλ = λ\' - λ₀ = (h / (m₀ · c)) · (1 - cos θ)   |   p = h / λ',
        variables: [
          { symbol: 'Δλ', meaning: 'Pertambahan panjang gelombang foton terhambur', unit: 'meter (m) atau nm' },
          { symbol: 'λ₀, λ\'', meaning: 'Panjang gelombang foton datang dan foton terhambur (λ\' ≥ λ₀)', unit: 'meter (m) atau nm' },
          { symbol: 'h / (m₀c)', meaning: 'Panjang gelombang Compton ≈ 2,43 × 10⁻¹² m = 0,00243 nm', unit: 'meter (m) atau nm' },
          { symbol: 'θ', meaning: 'Sudut hamburan foton terhadap arah datang semula', unit: 'derajat (°)' },
        ],
        readingTip: 'Perhatikan bahwa pergeseran Δλ HANYA bergantung pada sudut hamburan θ—tidak bergantung pada panjang gelombang awal λ₀!',
      },
    ],
    simulationGuide: {
      intro: 'Simulasi memvisualisasikan tumbukan foton datang (biru) dengan elektron diam di pusat sumbu, menghasilkan foton hambur (kuning) pada sudut θ dan elektron terpantul (merah).',
      visualLegend: [
        { element: 'Gelombang Biru (λ₀)', meaning: 'Foton Sinar-X datang dari kiri menuju elektron diam.' },
        { element: 'Gelombang Kuning (λ\')', meaning: 'Foton yang terhambur membentuk sudut θ dengan panjang gelombang lebih besar.' },
        { element: 'Garis Merah Putus-Putus', meaning: 'Lintasan elektron yang terpental akibat menerima transfer momentum.' },
      ],
      experiments: [
        {
          title: 'Misi 1: Uji Sudut Nol, 90°, dan 180°',
          steps: 'Geser sudut hamburan θ ke 0°, lalu ke 90°, lalu ke 180° sambil mencatat Δλ.',
          observe: 'Di 0°: Δλ = 0 (tak ada tumbukan). Di 90°: Δλ = +0,00243 nm. Di 180°: Δλ = +0,00486 nm (2× lipat, maksimum!).',
          whyItHappens: 'Nilai (1 - cos θ) berturut-turut bernilai 0 (saat 0°), 1 (saat 90°), dan 2 (saat 180°).',
        },
        {
          title: 'Misi 2: Mengamati Energi yang Hilang dari Foton',
          steps: 'Bandingkan λ\' di θ = 180° (0,10486 nm) dengan λ₀ (0,10000 nm).',
          observe: 'Panjang gelombang bertambah (λ\' > λ₀), yang berarti frekuensi dan energi foton berkurang.',
          whyItHappens: 'Energi foton yang hilang berubah menjadi energi kinetik elektron yang terpental.',
        },
      ],
    },
    misconceptions: [
      {
        myth: 'Setelah menumbuk elektron pada Efek Compton, panjang gelombang foton memendek karena kecepatannya melambat.',
        truth: 'Foton selalu merambat secepat c; energi yang hilang membuat panjang gelombangnya MEMANJANG (λ\' > λ₀, frekuensi turun)!',
        explanation: 'Karena E = hc/λ, energi foton yang lebih kecil selalu berpadanan dengan λ yang lebih besar.',
      },
    ],
    workedExamples: [
      {
        level: 'Dasar',
        title: 'Hamburan Compton pada Sudut 60°',
        question: 'Foton berpanjang gelombang awal 0,2000 nm menumbuk elektron diam dan terhambur dengan sudut 60°. Jika h/(m₀c) = 0,00243 nm, hitung panjang gelombang foton terhambur!',
        known: ['λ₀ = 0,2000 nm', 'θ = 60° (cos 60° = 0,5)', 'h/(m₀c) = 0,00243 nm'],
        asked: 'Panjang gelombang akhir λ\'',
        steps: [
          'Δλ = 0,00243 · (1 - cos 60°) = 0,00243 · (1 - 0,5) = 0,001215 nm',
          'λ\' = λ₀ + Δλ = 0,2000 + 0,001215 = 0,201215 nm',
        ],
        answer: 'λ\' = 0,201215 nm.',
      },
      {
        level: 'Analisis',
        title: 'Pergeseran Maksimal & Energi Elektron Terpental',
        question: 'Foton dengan energi awal 100 keV mengalami hamburan balik (θ = 180°). Jika Δλ = 0,00486 nm dan λ₀ = 0,0124 nm, mana yang energinya berkurang lebih besar: apakah foton tetap punya energi tinggi atau elektron menerima energi besar?',
        known: ['λ₀ = 0,0124 nm', 'λ\' = 0,0124 + 0,00486 = 0,01726 nm', 'hc = 1,24 keV·nm'],
        asked: 'Energi foton akhir dan energi kinetik elektron',
        steps: [
          'E\' = hc / λ\' = 1,24 / 0,01726 ≈ 71,8 keV',
          'Ek_elektron = E₀ - E\' = 100 - 71,8 = 28,2 keV',
        ],
        answer: 'Foton terhambur tinggal 71,8 keV, sementara elektron memperoleh energi kinetik sebesar 28,2 keV.',
      },
    ],
    quickCheck: [
      {
        question: 'Pada Efek Compton, pergeseran panjang gelombang terbesar terjadi ketika foton terhambur dengan sudut θ sebesar...',
        options: ['0°', '60°', '90°', '180°'],
        correctIndex: 3,
        explanation: 'cos 180° = -1, sehingga faktor (1 - cos θ) mencapai nilai maksimum = 2.',
      },
      {
        question: 'Efek Compton bersama Efek Fotolistrik merupakan bukti eksperimental kuat untuk...',
        options: [
          'Sifat gelombang murni cahaya',
          'Sifat partikel cahaya (dualisme gelombang–partikel)',
          'Keberadaan medium eter di luar angkasa',
          'Hukum kekekalan massa mekanika klasik',
        ],
        correctIndex: 1,
        explanation: 'Interaksi tumbukan satu-lawan-satu dengan momentum p = h/λ membuktikan cahaya juga berperilaku sebagai partikel (foton).',
      },
    ],
    summary: [
      'Foton memiliki momentum p = h/λ meskipun tidak memiliki massa diam.',
      'Pada Efek Compton, Δλ = (h/m₀c)(1 - cos θ) membuktikan foton bertumbukan elastis dengan elektron.',
      'Panjang gelombang foton terhambur selalu lebih besar atau sama dengan panjang gelombang awal (λ\' ≥ λ₀).',
    ],
  },

  'x-ray-tube': {
    simulationType: 'x-ray-tube',
    chapter: 'Bab 8: Gejala Kuantum',
    title: 'Produksi Sinar-X (Bremsstrahlung) & Aplikasinya',
    tagline: 'Memahami kebalikan efek fotolistrik di dalam Tabung Coolidge dan batas panjang gelombang minimum Sinar-X.',
    estimatedTime: '15 Menit Baca + 10 Menit Simulasi',
    bigIdea: 'Jika Efek Fotolistrik mengubah foton menjadi gerak elektron, Sinar-X adalah kebalikannya: elektron berkecepatan tinggi dipercepat tegangan ribuan volt (kV) lalu direm mendadak saat menumbuk anoda Tungsten, mengubah energi kinetiknya menjadi foton Sinar-X berdaya tembus tinggi!',
    learningObjectives: [
      'Menjelaskan proses terbentuknya Sinar-X melalui radiasi pengereman (Bremsstrahlung) dan spektrum karakteristik di Tabung Coolidge.',
      'Menghitung energi kinetik elektron dan panjang gelombang minimum Sinar-X (λ_min = hc / eV).',
      'Membedakan Soft X-ray dan Hard X-ray serta pemanfaatannya di dunia medis dan industri.',
    ],
    analogy: {
      title: 'Kebalikan Fotolistrik: Rem Mendadak Mobil Balap',
      story: 'Bayangkan mobil elektron digas sekencang-kencangnya oleh tegangan tinggi (50 kV) dari Katoda ke Anoda. Tiba-tiba mobil itu menabrak tembok atom berat Tungsten dan direm mendadak dalam sekejap! Seluruh energi lajunya terpancar keluar sebagai "percikan" radiasi elektromagnetik berenergi tinggi yang kita kenal sebagai Sinar-X (Bremsstrahlung = radiasi pengereman).',
      connection: 'Di simulasi, menaikkan slider Tegangan Anoda (kV) membuat elektron biru melesat makin cepat menuju anoda dan menurunkan λ_min hingga menghasilkan Hard X-Ray.',
    },
    concepts: [
      {
        heading: '1. Cara Kerja Tabung Sinar-X (Tabung Coolidge)',
        body: 'Di dalam tabung vakum, filamen Katoda (-) dipanaskan hingga memancarkan elektron (emisi termionik). Elektron tersebut dipercepat menuju target logam berat bermassa atom besar seperti Tungsten di Anoda (+) oleh beda potensial tinggi V (puluhan hingga ratusan kilovolt). Saat menabrak target, ~99% energi berubah menjadi panas (itulah sebabnya anoda perlu pendingin!) dan ~1% terpancar sebagai Sinar-X.',
      },
      {
        heading: '2. Bremsstrahlung & Panjang Gelombang Minimum (λ_min)',
        body: 'Ketika elektron melintas dekat inti atom target yang bermuatan positif besar, elektron mengalami perlambatan tajam (Bremsstrahlung) dan memancarkan spektrum kontinu Sinar-X. Foton paling berenergi (panjang gelombang terpendek, λ_min) tercipta saat 100% energi kinetik elektron e·V diubah seketika menjadi 1 foton Sinar-X: e·V = hc / λ_min → λ_min = hc / (e·V).',
        highlight: 'Rumus cepat sangat berguna: λ_min (nm) ≈ 1,24 / V (kV), atau dalam Angstrom: λ_min (Å) ≈ 12,4 / V (kV)!',
      },
      {
        heading: '3. Soft X-Ray vs Hard X-Ray & Aplikasi',
        body: 'Tegangan lebih rendah (~10–30 kV) menghasilkan Soft X-ray dengan daya tembus moderat (misal mamografi). Tegangan tinggi (≥ 100 kV) menghasilkan Hard X-ray dengan λ_min ≤ 0,01 nm berdaya tembus sangat tinggi untuk foto rontgen tulang tebal, CT-scan 3D, inspeksi las baja, hingga pemindai keamanan bandara.',
      },
    ],
    formulas: [
      {
        name: 'Batas Panjang Gelombang Minimum Sinar-X',
        expression: 'e · V = (h · c) / λ_min   →   λ_min = (h · c) / (e · V)',
        variables: [
          { symbol: 'V', meaning: 'Tegangan pemercepat antara katoda dan anoda', unit: 'Volt (V)' },
          { symbol: 'e', meaning: 'Muatan elektron = 1,6 × 10⁻¹⁹', unit: 'Coulomb (C)' },
          { symbol: 'λ_min', meaning: 'Panjang gelombang minimum Sinar-X yang terpancar', unit: 'meter (m) atau nm' },
          { symbol: 'hc', meaning: '1.240 eV·nm = 1,24 keV·nm', unit: 'eV·nm' },
        ],
        readingTip: 'λ_min HANYA bergantung pada tegangan V—tidak bergantung pada bahan logam anoda!',
      },
    ],
    simulationGuide: {
      intro: 'Simulasi memperlihatkan Tabung Sinar-X dari Katoda (kiri) ke Anoda Tungsten (kanan), lengkap dengan medan listrik pemercepat dan pancaran gelombang Sinar-X ungu.',
      visualLegend: [
        { element: 'Titik Biru Meluncur ke Kanan', meaning: 'Elektron yang dipercepat oleh tegangan tinggi V dari Katoda (-) ke Anoda (+).' },
        { element: 'Lingkaran Ungu Memancar dari Anoda', meaning: 'Foton Sinar-X hasil pengereman mendadak (Bremsstrahlung) saat elektron menabrak target.' },
      ],
      experiments: [
        {
          title: 'Misi 1: Menembus Batas Hard X-Ray (λ_min ≤ 0,01 nm)',
          steps: 'Naikkan Tegangan Anoda dari 50 kV bertahap menuju 124 kV atau lebih.',
          observe: 'Elektron melesat makin cepat ke kanan, energi maksimum foton naik ke ≥ 124 keV, dan λ_min turun hingga ≤ 0,0100 nm.',
          whyItHappens: 'Tegangan yang lebih tinggi memberi energi kinetik e·V lebih besar pada tiap elektron sehingga foton maksimal yang terpancar berenergi lebih tinggi (λ_min lebih pendek).',
        },
        {
          title: 'Misi 2: Hubungan Terbalik Tegangan vs λ_min',
          steps: 'Bandingkan nilai λ_min pada V = 25 kV, V = 50 kV, dan V = 100 kV.',
          observe: 'V = 25 kV → 0,0496 nm; V = 50 kV → 0,0248 nm; V = 100 kV → 0,0124 nm.',
          whyItHappens: 'Setiap kali tegangan dinaikkan 2× lipat, panjang gelombang minimum menyusut menjadi tepat setengahnya.',
        },
      ],
    },
    misconceptions: [
      {
        myth: 'Mengganti logam target Anoda dari Tungsten ke logam lain akan mengubah batas λ_min Sinar-X.',
        truth: 'Batas spektrum kontinu λ_min = hc/(eV) hanya ditentukan oleh TEGANGAN V; bahan anoda menentukan puncak garis Sinar-X karakteristik dan ketahanan panasnya.',
        explanation: 'Tungsten dipilih karena titik lelehnya sangat tinggi (3.422 °C) dan nomor atomnya besar (Z = 74) untuk efisiensi Bremsstrahlung.',
      },
    ],
    workedExamples: [
      {
        level: 'Dasar',
        title: 'Menghitung λ_min Tabung Sinar-X Rumah Sakit',
        question: 'Mesin rontgen gigi beroperasi pada tegangan 62 kV. Hitung energi maksimum foton Sinar-X dan panjang gelombang terpendek yang dihasilkan (hc = 1.240 eV·nm)!',
        known: ['V = 62 kV = 62.000 V', 'hc = 1.240 eV·nm'],
        asked: 'E_max (keV) dan λ_min (nm dan Å)',
        steps: [
          'E_max = e · V = 62.000 eV = 62 keV',
          'λ_min = 1.240 / 62.000 = 0,02 nm = 0,2 Å',
        ],
        answer: 'E_max = 62 keV dan λ_min = 0,02 nm (0,2 Å).',
      },
      {
        level: 'Analisis',
        title: 'Mencari Tegangan Minimum yang Dibutuhkan',
        question: 'Sebuah tabung Sinar-X diharapkan mampu memancarkan Sinar-X hingga panjang gelombang minimum 0,1 Å (0,01 nm). Berapa tegangan minimum yang harus dipasang pada tabung?',
        known: ['λ_min = 0,01 nm', 'hc = 1.240 eV·nm'],
        asked: 'Tegangan pemercepat V (kV)',
        steps: [
          'V = hc / (e · λ_min) → dalam satuan eV dan nm: V (Volt) = 1.240 / 0,01',
          'V = 124.000 Volt = 124 kV',
        ],
        answer: 'Minimal 124 kV.',
      },
    ],
    quickCheck: [
      {
        question: 'Sebuah tabung sinar-X yang tadinya bertegangan 40 kV dinaikkan menjadi 80 kV. Panjang gelombang minimum sinar-X yang dihasilkannya menjadi...',
        options: ['2 kali semula', '4 kali semula', '½ kali semula', '¼ kali semula'],
        correctIndex: 2,
        explanation: 'Karena λ_min = hc/(eV), tegangan dinaikkan 2× membuat λ_min menjadi ½ kali semula.',
      },
      {
        question: 'Sebagian besar energi kinetik elektron yang menumbuk anoda pada tabung sinar-X berubah menjadi...',
        options: ['Sinar Gamma', 'Energi panas di target anoda', 'Sinar Ultraviolet', 'Proton baru'],
        correctIndex: 1,
        explanation: 'Sekitar 99% energi elektron berubah menjadi kalor pada anoda (sehingga butuh sistem pendingin), dan hanya ~1% yang menjadi Sinar-X.',
      },
    ],
    summary: [
      'Sinar-X diproduksi melalui perlambatan mendadak elektron berkecepatan tinggi saat menumbuk anoda (Bremsstrahlung).',
      'Panjang gelombang minimumnya memenuhi λ_min = hc/(eV) dan makin pendek jika tegangan dinaikkan.',
      'Produksi Sinar-X adalah kebalikan proses dari Efek Fotolistrik.',
    ],
  },

  // =========================================================
  // BAB 9: FISIKA INTI & RADIOAKTIVITAS
  // =========================================================
  'mass-defect': {
    simulationType: 'mass-defect',
    chapter: 'Bab 9: Fisika Inti & Radioaktivitas',
    title: 'Karakteristik Inti, Defek Massa & Energi Ikat',
    tagline: 'Mengungkap ke mana "hilangnya" sebagian massa inti atom saat proton dan neutron bersatu membentuk E = mc².',
    estimatedTime: '18 Menit Baca + 10 Menit Simulasi',
    bigIdea: 'Jika kamu menimbang sebuah inti atom utuh, massanya SELALU lebih ringan daripada jumlah massa proton dan neutron penyusunnya saat terpisah! Selisih massa itu (Defek Massa Δm) berubah menjadi Energi Ikat Inti (E = Δm·c²) yang merekatkan inti agar tidak meledak oleh tolakan sesama proton.',
    learningObjectives: [
      'Membaca notasi inti atom ᴬ_Z X (jumlah proton Z, neutron N = A - Z, dan nukleon A).',
      'Menjelaskan gaya nuklir kuat yang mengalahkan tolakan elektrostatis antar-proton di dalam inti.',
      'Menghitung Defek Massa (Δm), Energi Ikat Inti (E = Δm × 931,5 MeV), dan Energi Ikat per Nukleon untuk menilai kestabilan inti.',
    ],
    analogy: {
      title: 'Timbangan Ajaib Balok Magnet yang Menyatu',
      story: 'Bayangkan kamu menimbang 2 balok proton dan 2 balok neutron secara terpisah: berat totalnya 4,03188 gram. Anehnya, begitu keempatnya disatukan membentuk satu inti Helium-4 yang kokoh dan kamu letakkan lagi di timbangan super-presisi, jarum timbangan turun menjadi 4,00150 gram! Ke mana perginya 0,03038 gram? Massa itu telah dilepaskan sebagai Energi Ikat raksasa sesuai persamaan paling terkenal Einstein: E = mc²!',
      connection: 'Di simulasi, tarik slider "Penyatuan Inti" dari 0% (Terpisah) menuju 100% (Bersatu) dan lihat langsung angka timbangan digital turun dari 4,03188 u menjadi 4,00150 u sembari memancarkan pancaran Energi Ikat kuning!',
    },
    concepts: [
      {
        heading: '1. Notasi Inti Atom & Gaya Nuklir Kuat',
        body: 'Suatu inti atom dilambangkan ᴬ_Z X, dengan Z = Nomor Atom (jumlah proton), A = Nomor Massa (jumlah total nukleon = proton + neutron), dan jumlah neutron N = A - Z. Karena proton bermuatan (+), seharusnya inti atom langsung pecah tolak-menolak. Namun pada jarak sangat dekat (~10⁻¹⁵ m), bekerja Gaya Nuklir Kuat (Strong Nuclear Force) yang jauh lebih kuat daripada gaya Coulomb sehingga menjaga proton dan neutron tetap menyatu.',
      },
      {
        heading: '2. Defek Massa (Δm) & Energi Ikat Inti (E_ikat)',
        body: 'Massa inti selalu lebih kecil dari total massa penyusun bebasnya. Selisih ini disebut Defek Massa: Δm = [Z·m_p + (A - Z)·m_n] - m_inti. Menurut kesetaraan massa–energi Einstein (E = Δm·c²), hilangnya 1 satuan massa atom (1 u atau 1 sma) melepaskan energi sebesar 931,5 MeV! Maka E_ikat = Δm × 931,5 MeV.',
        highlight: 'Semakin besar Energi Ikat per Nukleon (E_ikat / A), semakin STABIL inti atom tersebut! Puncak kestabilan di alam semesta berada di sekitar Besi-56 (Fe-56).',
      },
    ],
    formulas: [
      {
        name: 'Defek Massa & Energi Ikat Inti',
        expression: 'Δm = [Z · m_p + (A - Z) · m_n] - m_inti   |   E_ikat = Δm · 931,5 MeV',
        variables: [
          { symbol: 'Δm', meaning: 'Defek massa (selisih massa penyusun dan massa inti)', unit: 'u / sma' },
          { symbol: 'Z', meaning: 'Jumlah proton (nomor atom)', unit: 'buah' },
          { symbol: 'A - Z', meaning: 'Jumlah neutron dalam inti', unit: 'buah' },
          { symbol: 'm_p, m_n', meaning: 'Massa 1 proton (≈ 1,00728 u) dan 1 neutron (≈ 1,00866 u)', unit: 'u / sma' },
          { symbol: 'E_ikat', meaning: 'Energi pengikat total inti (1 u = 931,5 MeV)', unit: 'MeV' },
        ],
        readingTip: 'Jika soal memberi massa atom netral (m_atom) alih-alih m_inti, gunakan m_H (massa atom hidrogen = 1 proton + 1 elektron) menggantikan m_p agar massa elektron saling meniadakan!',
      },
    ],
    simulationGuide: {
      intro: 'Simulasi memvisualisasikan 2 proton merah dan 2 neutron biru di atas timbangan digital presisi untuk inti Helium-4 (⁴₂He).',
      visualLegend: [
        { element: 'Bola Merah (p) & Biru (n)', meaning: 'Nukleon penyusun inti Helium-4.' },
        { element: 'Layar Timbangan Digital (u)', meaning: 'Menunjukkan perubahan massa total dari keadaan terpisah hingga bersatu membentuk inti.' },
        { element: 'Cahaya Kuning "Energi Ikat (+)"', meaning: 'Energi sebesar ~28,3 MeV yang dilepaskan/mengikat nukleon saat bersatu 100%.' },
      ],
      experiments: [
        {
          title: 'Misi 1: Mengamati Penurunan Massa Saat Inti Bersatu',
          steps: 'Perhatikan angka timbangan saat Penyatuan Inti = 0% (Terpisah), lalu geser ke 100% (Bersatu).',
          observe: 'Angka timbangan turun dari 4,03188 u menjadi 4,00150 u (berkurang Δm = 0,03038 u) dan muncul pendaran Energi Ikat.',
          whyItHappens: 'Sebagian massa sebesar 0,03038 u berubah menjadi energi pengikat nukleon sebesar 0,03038 × 931,5 ≈ 28,3 MeV.',
        },
        {
          title: 'Misi 2: Menghitung & Menebak Energi Ikat',
          steps: 'Biarkan Penyatuan Inti di 100% Bersatu, lalu geser "Tebak Energi Ikat (MeV)" hingga 28,3 MeV.',
          observe: 'Tantangan terpecahkan tepat pada ~28,3 MeV (yaitu sekitar 7,07 MeV per nukleon!).',
          whyItHappens: 'Energi ikat per nukleon Helium-4 sangat tinggi dibanding isotop ringan lain, membuat inti Helium (partikel alfa) luar biasa stabil.',
        },
      ],
    },
    misconceptions: [
      {
        myth: 'Energi ikat inti adalah energi yang tersimpan tambahan sehingga membuat inti atom lebih berat dari proton dan neutronnya.',
        truth: 'Sebaliknya! Karena energi telah dilepaskan keluar saat inti terbentuk, massa inti yang bersatu justru LEBIH RINGAN daripada komponen terpisahnya.',
        explanation: 'Untuk memisahkan kembali inti He-4 menjadi 2 proton dan 2 neutron bebas, kita harus menyuntikkan kembali energi sebesar 28,3 MeV.',
      },
    ],
    workedExamples: [
      {
        level: 'Dasar',
        title: 'Menghitung Jumlah Proton, Neutron, dan Defek Massa',
        question: 'Inti Deuterium (²₁H) tersusun dari 1 proton (1,0073 u) dan 1 neutron (1,0087 u). Jika massa inti Deuterium 2,0136 u dan 1 u = 931,5 MeV, hitung defek massa dan energi ikatnya!',
        known: ['Z = 1, N = 2 - 1 = 1', 'm_p = 1,0073 u, m_n = 1,0087 u', 'm_inti = 2,0136 u'],
        asked: 'Δm dan E_ikat',
        steps: [
          'Massa penyusun = 1,0073 + 1,0087 = 2,0160 u',
          'Δm = 2,0160 - 2,0136 = 0,0024 u',
          'E_ikat = 0,0024 × 931,5 = 2,2356 MeV',
        ],
        answer: 'Δm = 0,0024 u dan Energi Ikat = 2,2356 MeV.',
      },
      {
        level: 'Analisis',
        title: 'Membandingkan Kestabilan Dua Inti',
        question: 'Inti Litium-7 (A = 7) memiliki energi ikat total 39,2 MeV, sedangkan inti Helium-4 (A = 4) memiliki energi ikat total 28,3 MeV. Manakah yang lebih stabil?',
        known: ['E_ikat(Li-7) = 39,2 MeV, A = 7', 'E_ikat(He-4) = 28,3 MeV, A = 4'],
        asked: 'Inti yang lebih stabil berdasarkan energi ikat per nukleon',
        steps: [
          'Energi ikat per nukleon Li-7 = 39,2 / 7 = 5,60 MeV/nukleon',
          'Energi ikat per nukleon He-4 = 28,3 / 4 = 7,075 MeV/nukleon',
          'Karena 7,075 > 5,60, Helium-4 jauh lebih kuat ikatan rata-ratanya per partikel.',
        ],
        answer: 'Helium-4 lebih stabil karena energi ikat per nukleonnya lebih tinggi (7,075 vs 5,60 MeV/nukleon).',
      },
    ],
    quickCheck: [
      {
        question: 'Pada lambang nuklida Uranium ²³⁵₉₂U, jumlah proton dan neutronnya berturut-turut adalah...',
        options: ['92 dan 235', '235 dan 92', '92 dan 143', '143 dan 92'],
        correctIndex: 2,
        explanation: 'Nomor atom Z = 92 adalah jumlah proton. Jumlah neutron N = A - Z = 235 - 92 = 143.',
      },
      {
        question: 'Suatu inti atom memiliki defek massa 0,02 u. Energi ikat inti tersebut (1 u = 931,5 MeV) adalah...',
        options: ['18,63 MeV', '186,3 MeV', '1,863 MeV', '46,57 MeV'],
        correctIndex: 0,
        explanation: 'E_ikat = Δm × 931,5 = 0,02 × 931,5 = 18,63 MeV.',
      },
    ],
    summary: [
      'Inti atom ᴬ_Z X memiliki Z proton dan (A - Z) neutron yang diikat oleh Gaya Nuklir Kuat.',
      'Defek massa Δm = (Z·m_p + N·m_n) - m_inti berubah menjadi energi ikat E = Δm × 931,5 MeV.',
      'Kestabilan inti diukur dari Energi Ikat per Nukleon (E_ikat / A).',
    ],
  },

  'radioactivity': {
    simulationType: 'radioactivity',
    chapter: 'Bab 9: Fisika Inti & Radioaktivitas',
    title: 'Radioaktivitas, Sinar Peluruhan & Waktu Paruh',
    tagline: 'Mempelajari peluruhan Alfa, Beta, Gamma serta memprediksi sisa unsur radioaktif melalui kurva Waktu Paruh.',
    estimatedTime: '18 Menit Baca + 10 Menit Simulasi',
    bigIdea: 'Inti atom berat atau tak seimbang akan meluruh secara spontan memancarkan sinar Alfa, Beta, atau Gamma. Setiap selang satu Waktu Paruh (T₁/₂), jumlah inti radioaktif yang tersisa SELALU berkurang menjadi tepat separuh (50%) dari sebelumnya—tidak pernah berkurang secara linear!',
    learningObjectives: [
      'Membedakan karakteristik massa, muatan, daya ionisasi, dan daya tembus sinar Alfa (α), Beta (β), dan Gamma (γ).',
      'Menghitung sisa massa/jumlah inti (N) serta aktivitas radiasi (A) menggunakan rumus waktu paruh.',
      'Menerapkan konsep peluruhan radioaktif pada penanggalan fosil Karbon-14 dan kedokteran nuklir.',
    ],
    analogy: {
      title: 'Melempar 100 Koin Sekaligus: Peluruhan Acak yang Teratur',
      story: 'Bayangkan kamu melempar 100 koin, dan setiap koin yang muncul "Gambar" dianggap meluruh lalu disingkirkan. Lemparan ke-1 (1 Waktu Paruh): tersisa ~50 koin. Lemparan ke-2: sisa ~25 koin. Lemparan ke-3: sisa ~12,5 koin! Kamu tidak pernah tahu koin nomor berapa yang akan meluruh duluan, tetapi polanya pasti selalu berkurang setengah setiap periode!',
      connection: 'Di simulasi, lihat titik-titik biru (belum meluruh) berubah menjadi abu-abu (stabil) secara acak, sementara kurva eksponensial turun 100% → 50% → 25% → 12,5% tiap 1 Waktu Paruh.',
    },
    concepts: [
      {
        heading: '1. Tiga Jenis Sinar Radioaktif (α, β, γ)',
        body: '(1) Sinar Alfa (α = ⁴₂He): Bermuatan +2, bermassa berat (4 u), daya ionisasi paling kuat, tetapi daya tembus paling lemah (terhenti selembar kertas). Peluruhan α menurunkan A sebesar 4 dan Z sebesar 2. (2) Sinar Beta (β⁻ = ⁰₋₁e): Elektron berkecepatan tinggi bermuatan -1, daya tembus sedang (terhenti pelat aluminium beberapa mm). Peluruhan β⁻ mengubah neutron menjadi proton sehingga A tetap, Z naik 1. (3) Sinar Gamma (γ): Foton GEM berenergi super tinggi tanpa massa & tanpa muatan; daya tembus paling dahsyat (butuh timbal tebal atau beton); tidak mengubah A maupun Z.',
      },
      {
        heading: '2. Hukum Peluruhan & Waktu Paruh (T₁/₂)',
        body: 'Laju peluruhan sebanding dengan jumlah inti yang masih ada (A = λ · N). Karena jumlah inti terus menyusut, peluruhannya melandai mengikuti kurva eksponensial: N(t) = N₀ · (½)^(t / T₁/₂) atau N₀ · e^(-λt), dengan konstanta peluruhan λ = ln(2) / T₁/₂ ≈ 0,693 / T₁/₂.',
        highlight: 'Hafalkan deret sakti Waktu Paruh: 0 T → 100% | 1 T → 50% (½) | 2 T → 25% (¼) | 3 T → 12,5% (⅛) | 4 T → 6,25% (1/16) | 5 T → 3,125% (1/32)!',
      },
    ],
    formulas: [
      {
        name: 'Rumus Peluruhan Waktu Paruh',
        expression: 'N = N₀ · (½)^(t / T₁/₂)   |   A = A₀ · (½)^(t / T₁/₂)   |   λ = 0,693 / T₁/₂',
        variables: [
          { symbol: 'N, N₀', meaning: 'Jumlah / massa zat sisa setelah waktu t dan jumlah / massa mula-mula', unit: 'gram, mol, atau inti' },
          { symbol: 't', meaning: 'Selang waktu peluruhan yang sudah berlalu', unit: 'detik, hari, atau tahun' },
          { symbol: 'T₁/₂', meaning: 'Waktu paruh (waktu untuk meluruh tinggal separuh)', unit: 'sama dengan satuan t' },
          { symbol: 'A, λ', meaning: 'Aktivitas peluruhan (A = λ·N) dan konstanta peluruhan', unit: 'Bq (peluruhan/s), s⁻¹' },
        ],
        readingTip: 'Hati-hati pertanyaan jebakan: soal sering menanyakan "berapa yang SUDAH MELURUH", yaitu ΔN = N₀ - N_sisa!',
      },
    ],
    simulationGuide: {
      intro: 'Simulasi memadukan grafik kurva peluruhan eksponensial (kiri) dengan visualisasi kotak sampel 100 atom inti radioaktif (kanan).',
      visualLegend: [
        { element: 'Titik Hijau / Cerah', meaning: 'Inti atom radioaktif induk yang belum meluruh.' },
        { element: 'Titik Abu-Abu / Redup', meaning: 'Inti atom yang sudah meluruh menjadi inti anak yang stabil.' },
        { element: 'Kurva Turun Eksponensial', meaning: 'Menunjukkan persentase sisa N/N₀ dari t = 0 hingga 5 Waktu Paruh.' },
      ],
      experiments: [
        {
          title: 'Misi 1: Membuktikan Penurunan Non-Linear (Bukan Habis di 2T!)',
          steps: 'Geser "Waktu Berlalu" dari 0 T → 1 T → 2 T → 3 T → 4 T.',
          observe: 'Pada 1 T tersisa 50%, pada 2 T masih tersisa 25% (bukan 0%!), pada 3 T tersisa 12,5%, dan pada 4 T tersisa 6,25%.',
          whyItHappens: 'Setiap 1 waktu paruh, yang meluruh adalah setengah dari SISA saat itu, bukan setengah dari jumlah awal.',
        },
        {
          title: 'Misi 2: Menebak Sisa Pada 3 Waktu Paruh',
          steps: 'Atur waktu ke 3,0 T₁/₂ lalu cocokkan slider tebakan persentase sisa zat.',
          observe: 'Tepat di 3 waktu paruh, sisa sampel radioaktif adalah (½)³ = 1/8 = 12,5% (dan 87,5% sudah meluruh).',
          whyItHappens: '3 siklus berturut-turut membagi 100% → 50% → 25% → 12,5%.',
        },
      ],
    },
    misconceptions: [
      {
        myth: 'Jika waktu paruh suatu zat adalah 5 tahun, maka dalam 10 tahun (2 × waktu paruh) seluruh zat itu habis 100% meluruh.',
        truth: 'Dalam 10 tahun (2 T₁/₂), zat tersebut masih tersisa 25% (¼ bagian), bukan 0%!',
        explanation: '5 tahun pertama berkurang dari 100% → 50%; 5 tahun kedua berkurang setengah dari 50% → 25%.',
      },
    ],
    workedExamples: [
      {
        level: 'Dasar',
        title: 'Menghitung Massa Sisa dan Massa yang Meluruh',
        question: 'Suatu unsur radioaktif bermassa awal 80 gram memiliki waktu paruh 6 jam. Setelah disimpan selama 24 jam, hitung massa zat yang tersisa dan massa yang telah meluruh!',
        known: ['N₀ = 80 gram', 'T₁/₂ = 6 jam', 't = 24 jam'],
        asked: 'Massa sisa N dan massa yang meluruh ΔN',
        steps: [
          'Jumlah siklus paruh: n = t / T₁/₂ = 24 / 6 = 4 siklus',
          'N_sisa = 80 · (½)⁴ = 80 · (1/16) = 5 gram',
          'Massa yang meluruh = N₀ - N_sisa = 80 - 5 = 75 gram',
        ],
        answer: 'Tersisa 5 gram, dan telah meluruh sebanyak 75 gram.',
      },
      {
        level: 'Analisis',
        title: 'Menentukan Waktu Paruh dari Kurva/Data Peluruhan',
        question: 'Aktivitas sebuah sumber Iodium-131 turun dari 1.600 Bq menjadi 200 Bq dalam waktu 24 hari. Berapakah waktu paruh Iodium-131?',
        known: ['A₀ = 1.600 Bq', 'A = 200 Bq', 't = 24 hari'],
        asked: 'Waktu paruh T₁/₂',
        steps: [
          'A / A₀ = (½)^(t / T₁/₂) → 200 / 1.600 = 1/8 = (½)³',
          'Artinya t / T₁/₂ = 3 siklus',
          '24 / T₁/₂ = 3 → T₁/₂ = 24 / 3 = 8 hari',
        ],
        answer: 'Waktu paruh Iodium-131 adalah 8 hari.',
      },
    ],
    quickCheck: [
      {
        question: 'Sinar radioaktif yang bermuatan listrik netral, tidak dibelokkan oleh medan magnet, dan memiliki daya tembus paling besar adalah...',
        options: ['Sinar Alfa', 'Sinar Beta', 'Sinar Gamma', 'Partikel Proton'],
        correctIndex: 2,
        explanation: 'Sinar Gamma (γ) merupakan gelombang elektromagnetik (foton) tak bermassa dan tak bermuatan, sehingga tak dibelokkan medan magnet dan sangat kuat daya tembusnya.',
      },
      {
        question: 'Setelah meluruh selama 30 hari, suatu zat radioaktif hanya tersisa 12,5% dari jumlah mula-mula. Waktu paruh zat tersebut adalah...',
        options: ['5 hari', '10 hari', '15 hari', '7,5 hari'],
        correctIndex: 1,
        explanation: '12,5% = 1/8 = (½)³, berarti sudah berlalu 3 waktu paruh. Maka T₁/₂ = 30 hari / 3 = 10 hari.',
      },
    ],
    summary: [
      'Alfa (⁴₂He): daya ionisasi kuat, daya tembus lemah; Beta (⁰₋₁e): sedang; Gamma (γ): tak bermuatan, daya tembus tertinggi.',
      'Rumus waktu paruh: N = N₀ · (½)^(t/T₁/₂); jumlah sisa selalu mengecil setengah setiap 1 T₁/₂ secara eksponensial.',
      'Bedakan dengan cermat antara "zat tersisa (N)" dan "zat yang meluruh (N₀ - N)".',
    ],
  },

  'nuclear-reaction': {
    simulationType: 'nuclear-reaction',
    chapter: 'Bab 9: Fisika Inti & Radioaktivitas',
    title: 'Reaksi Inti: Fisi, Fusi & Energi Nuklir',
    tagline: 'Menyeimbangkan persamaan reaksi nuklir serta membandingkan pembangkit PLTN (Fisi) dan energi Matahari (Fusi).',
    estimatedTime: '18 Menit Baca + 10 Menit Simulasi',
    bigIdea: 'Dalam setiap reaksi inti selalu berlaku Kekekalan Nomor Massa (A) dan Kekekalan Nomor Atom (Z), sementara selisih massa antara pereaksi dan produk melepaskan energi nuklir Q = (Σm_awal - Σm_akhir) × 931,5 MeV—jutaan kali lebih dahsyat daripada reaksi kimia pembakaran biasa!',
    learningObjectives: [
      'Menyetarakan persamaan reaksi inti menggunakan hukum kekekalan nomor massa (A) dan nomor atom (Z).',
      'Menghitung energi reaksi inti (nilai Q) untuk menentukan apakah reaksi bersifat eksoterm (melepas energi) atau endoterm.',
      'Membedakan mekanisme, bahan bakar, dan aplikasi Reaksi Fisi (PLTN) vs Reaksi Fusi (Matahari).',
    ],
    analogy: {
      title: 'Memecah Batu Raksasa (Fisi) vs Menggabungkan Tetes Raksa (Fusi)',
      story: 'Reaksi Fisi ibarat menembak sebutir kelereng neutron ke batu besar Uranium yang rapuh hingga terbelah menjadi dua batu lebih kecil sambil memercikkan energi dan 2–3 kelereng neutron baru (memicu reaksi berantai!). Reaksi Fusi adalah kebalikannya: dua tetes kecil hidrogen (Deuterium + Tritium) ditekan dengan suhu jutaan derajat hingga melebur menjadi satu inti Helium yang jauh lebih stabil sambil membebaskan energi jauh lebih besar dan bersih!',
      connection: 'Di simulasi reaksi Fusi Matahari (²₁H + ³₁H → ᴬ_Z He + ¹₀n), kamu menggunakan dua hukum kekekalan untuk menyeimbangkan Nomor Massa (A) dan Nomor Atom (Z) inti Helium yang terbentuk.',
    },
    concepts: [
      {
        heading: '1. Tiga Hukum Kekekalan pada Persamaan Reaksi Inti',
        body: 'Setiap reaksi inti a + X → Y + b wajib mematuhi: (1) Kekekalan Nomor Massa: jumlah angka atas (A) di ruas kiri = ruas kanan; (2) Kekekalan Nomor Atom/Muatan: jumlah angka bawah (Z) di ruas kiri = ruas kanan; (3) Kekekalan Massa–Energi: energi reaksi Q = (m_reaktan - m_produk) × 931,5 MeV. Jika Q > 0 (massa produk lebih kecil), reaksi MELEPAS energi (eksoterm); jika Q < 0, reaksi membutuhkan energi (endoterm).',
        highlight: 'Hafalkan lambang partikel penting: Proton p = ¹₁H | Neutron n = ¹₀n | Elektron/Beta e = ⁰₋₁e | Positron = ⁰₊₁e | Alfa α = ⁴₂He!',
      },
      {
        heading: '2. Reaksi Fisi (Pembelahan Inti Berat)',
        body: 'Fisi terjadi saat inti berat tak stabil seperti Uranium-235 (²³⁵₉₂U) atau Plutonium-239 menangkap neutron termal (lambat), lalu membelah menjadi dua inti sedang (misal Barium dan Kripton) disertai pelepasan ~200 MeV energi dan 2–3 neutron baru. Neutron baru ini dapat memicu pembelahan inti U-235 berikutnya (Reaksi Berantai). Pada reaktor PLTN, reaksi berantai dikendalikan dengan batang kendali (penyerap neutron) dan moderator (air/grafit untuk memperlambat neutron).',
      },
      {
        heading: '3. Reaksi Fusi (Penggabungan Inti Ringan)',
        body: 'Fusi menggabungkan inti-inti ringan (seperti Deuterium ²₁H dan Tritium ³₁H) menjadi Helium (⁴₂He) + neutron + 17,6 MeV. Karena harus mengatasi gaya tolak Coulomb antar-proton sebelum gaya nuklir kuat bekerja, fusi membutuhkan suhu ekstrem puluhan juta Kelvin (reaksi termonuklir)—yang secara alami berlangsung di inti Matahari dan bintang-bintang! Per kilogram bahan bakar, fusi menghasilkan energi ~3–4× lebih besar dari fisi dan nyaris tanpa limbah radioaktif berumur panjang.',
      },
    ],
    formulas: [
      {
        name: 'Kesetaraan & Energi Reaksi Inti (Nilai Q)',
        expression: 'Σ A_kiri = Σ A_kanan   |   Σ Z_kiri = Σ Z_kanan   |   Q = (Σm_reaktan - Σm_produk) · 931,5 MeV',
        variables: [
          { symbol: 'A', meaning: 'Nomor massa (angka atas)', unit: 'nukleon' },
          { symbol: 'Z', meaning: 'Nomor atom / muatan (angka bawah)', unit: 'proton' },
          { symbol: 'Q', meaning: 'Energi yang dilepaskan (Q > 0) atau diserap (Q < 0)', unit: 'MeV' },
        ],
        readingTip: 'Pada soal reaksi inti yang diketahui massa-massa intinya, selalu hitung (Total Massa Kiri - Total Massa Kanan) × 931,5 MeV!',
      },
    ],
    simulationGuide: {
      intro: 'Simulasi menyajikan persamaan Fusi Matahari antara Deuterium (²₁H) dan Tritium (³₁H) yang menghasilkan inti Helium (ᴬ_Z He) dan 1 neutron (¹₀n).',
      visualLegend: [
        { element: '²₁H (Deuterium) & ³₁H (Tritium)', meaning: 'Dua isotop berat Hidrogen sebagai bahan bakar fusi di sisi reaktan (kiri).' },
        { element: 'ᴬ_Z He & ¹₀n', meaning: 'Produk hasil penggabungan di sisi kanan yang harus seimbang nomor massa dan nomor atomnya.' },
      ],
      experiments: [
        {
          title: 'Misi 1: Menyeimbangkan Nomor Massa (A) & Nomor Atom (Z)',
          steps: 'Jumlahkan angka atas di kiri (2 + 3 = 5) dan angka bawah di kiri (1 + 1 = 2). Sesuaikan slider A dan Z untuk Helium agar ruas kanan (+ ¹₀n) tepat seimbang!',
          observe: 'Di kanan sudah ada neutron (A = 1, Z = 0). Agar total atas = 5, A_He harus = 4; agar total bawah = 2, Z_He harus = 2!',
          whyItHappens: 'Hukum kekekalan nukleon dan muatan listrik berlaku mutlak pada semua reaksi inti.',
        },
      ],
    },
    misconceptions: [
      {
        myth: 'Pada reaksi inti, jumlah massa (kg atau u) di kiri sama persis dengan jumlah massa di kanan.',
        truth: 'Jumlah NOMOR MASSA (A = jumlah nukleon) memang kekal, tetapi MASSA SESUNGGUHNYA (u) di kanan sedikit lebih kecil karena sebagian massa berubah menjadi energi Q!',
        explanation: 'Jangan tertukar antara Nomor Massa A (bilangan bulat selalu kekal) dengan Massa Diam m (berubah menjadi energi E = Δm·c²).',
      },
    ],
    workedExamples: [
      {
        level: 'Dasar',
        title: 'Menentukan Partikel X pada Reaksi Transmutasi Inti',
        question: 'Lengkapi reaksi inti penembakan Nitrogen oleh partikel Alfa: ¹⁴₇N + ⁴₂He → ¹⁷₈O + X. Partikel apakah X?',
        known: ['A_kiri = 14 + 4 = 18', 'Z_kiri = 7 + 2 = 9', 'A_O = 17, Z_O = 8'],
        asked: 'Identitas partikel X (A dan Z nya)',
        steps: [
          'Kekekalan A: 18 = 17 + A_X → A_X = 1',
          'Kekekalan Z: 9 = 8 + Z_X → Z_X = 1',
          'Partikel dengan A = 1 dan Z = 1 adalah Proton (¹₁H / ¹₁p).',
        ],
        answer: 'X adalah Proton (¹₁H atau ¹₁p).',
      },
      {
        level: 'Analisis',
        title: 'Menghitung Energi yang Dibebaskan pada Reaksi Fusi',
        question: 'Diketahui massa: m(²₁H) = 2,0141 u, m(³₁H) = 3,0160 u, m(⁴₂He) = 4,0026 u, dan m(¹₀n) = 1,0087 u. Hitung energi yang dibebaskan reaksi ²₁H + ³₁H → ⁴₂He + ¹₀n! (1 u = 931,5 MeV)',
        known: ['Σm_kiri = 2,0141 + 3,0160 = 5,0301 u', 'Σm_kanan = 4,0026 + 1,0087 = 5,0113 u'],
        asked: 'Energi reaksi Q (MeV)',
        steps: [
          'Δm = Σm_kiri - Σm_kanan = 5,0301 - 5,0113 = 0,0188 u',
          'Q = 0,0188 × 931,5 ≈ 17,51 MeV',
        ],
        answer: 'Dilepaskan energi sebesar ≈ 17,51 MeV tiap satu reaksi fusi.',
      },
    ],
    quickCheck: [
      {
        question: 'Pada reaksi fisi: ²³⁵₉₂U + ¹₀n → ¹⁴⁴₅₆Ba + ⁸⁹₃₆Kr + x ¹₀n, banyaknya neutron baru (x) yang dihasilkan adalah...',
        options: ['1', '2', '3', '4'],
        correctIndex: 2,
        explanation: 'Total A di kiri = 235 + 1 = 236. Total A di kanan = 144 + 89 + x(1) = 233 + x. Maka x = 236 - 233 = 3 buah neutron.',
      },
      {
        question: 'Mengapa reaksi fusi nuklir seperti di Matahari sulit diwujudkan di Bumi dibandingkan reaksi fisi PLTN?',
        options: [
          'Karena bahan bakar hidrogen sangat langka di Bumi',
          'Karena dibutuhkan suhu dan tekanan ekstrem untuk mengatasi gaya tolak Coulomb antar inti positif',
          'Karena reaksi fusi menghasilkan limbah radioaktif paling berbahaya',
          'Karena reaksi fusi menyerap energi alih-alih melepaskannya',
        ],
        correctIndex: 1,
        explanation: 'Dua inti bermuatan positif saling tolak-menolak sangat kuat; diperlukan suhu puluhan juta Kelvin agar keduanya cukup cepat untuk bertumbukan hingga jarak gaya nuklir kuat.',
      },
    ],
    summary: [
      'Reaksi inti selalu memenuhi kekekalan Nomor Massa (A) dan Nomor Atom (Z).',
      'Fisi membelah inti berat (seperti U-235 di PLTN); Fusi menggabungkan inti ringan (seperti D+T di Matahari).',
      'Energi reaksi nuklir berasal dari selisih massa reaktan dan produk: Q = (Σm_awal - Σm_akhir) × 931,5 MeV.',
    ],
  },
};
