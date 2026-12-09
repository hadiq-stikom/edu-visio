import { Physics12TopicContent } from './physics12-types';

export const PHYSICS12_BAB_4_6: Record<string, Physics12TopicContent> = {
  // =========================================================
  // BAB 4: ARUS BOLAK-BALIK (AC)
  // =========================================================
  'ac-equation-r': {
    simulationType: 'ac-equation-r',
    chapter: 'Bab 4: Arus Bolak-Balik',
    title: 'Persamaan AC & Rangkaian Resistor Murni',
    tagline: 'Mengenal gelombang arus bolak-balik, tegangan puncak vs efektif (RMS), dan sifat sefase pada resistor.',
    estimatedTime: '16 Menit Baca + 10 Menit Simulasi',
    bigIdea: 'Arus bolak-balik (AC) bergetar maju-mundur secara sinusoidal. Nilai 220 Volt pada stopkontak rumah bukanlah tegangan puncaknya, melainkan nilai EFEKTIF (RMS ≈ 0,707 V_max) yang setara efek pemanasan arus DC!',
    learningObjectives: [
      'Membaca persamaan sinusoidal tegangan V(t) = V_max sin(ωt) dan arus I(t) = I_max sin(ωt).',
      'Membedakan nilai maksimum (puncak), nilai efektif (RMS), dan nilai rata-rata arus bolak-balik.',
      'Menjelaskan mengapa tegangan dan arus selalu sefase pada rangkaian resistor murni.',
    ],
    analogy: {
      title: 'Gergaji Maju-Mundur yang Tetap Memotong Kayu',
      story: 'Pada arus DC (baterai), elektron mengalir terus searah seperti gergaji pita berputar satu arah. Pada arus AC (PLN), elektron hanya bergoyang maju-mundur di tempat sebanyak 50 kali tiap detik (50 Hz)! Meski rata-rata perpindahannya nol, gesekan goyangan maju-mundurnya tetap mampu memanaskan setrika dan menyalakan lampu—sama efektifnya seperti DC sebesar V_max / √2.',
      connection: 'Garis putus-putus V_rms pada simulasi menunjukkan tingkat tegangan DC yang setara daya pemanasannya dengan gelombang AC yang naik-turun sampai V_max.',
    },
    concepts: [
      {
        heading: '1. Persamaan Sesaat & Frekuensi Sudut (ω)',
        body: 'Tegangan AC berubah terus terhadap waktu mengikuti fungsi sinus: V(t) = V_max sin(ωt), di mana ω = 2πf = 2π/T adalah frekuensi sudut (rad/s). Di Indonesia, frekuensi listrik PLN adalah 50 Hz (ω = 100π rad/s), artinya arah arus berbalik 100 kali setiap detik.',
      },
      {
        heading: '2. Tegangan Maksimum (V_max) vs Tegangan Efektif (V_rms)',
        body: 'Jika kamu merata-ratakan gelombang sinus dalam satu siklus penuh, hasilnya 0 karena separuh positif dan separuh negatif saling meniadakan. Karena daya sebanding dengan V²/R (selalu positif!), fisikawan menghitung akar dari rata-rata kuadrat (Root Mean Square / RMS): V_rms = V_max / √2 ≈ 0,707 V_max. Alat ukur multimeter AC (voltmeter/amperemeter) membaca nilai RMS, sedangkan osiloskop menampilkan gelombang lengkap beserta V_max (V_puncak).',
        highlight: 'Listrik PLN 220 V adalah V_rms! Tegangan puncaknya sebenarnya mencapai V_max = 220 × √2 ≈ 311 Volt!',
      },
      {
        heading: '3. Rangkaian Resistor Murni pada Sumber AC',
        body: 'Saat sumber AC dihubungkan ke resistor murni R, elektron langsung merespons dorongan tegangan seketika tanpa hambatan induktif atau kapasitif. Akibatnya, saat tegangan mencapai puncak, arus ikut mencapai puncak; saat tegangan nol, arus juga nol. Kondisi ini disebut SEFASE (beda fase φ = 0°), dan berlaku I_max = V_max / R serta I_rms = V_rms / R.',
      },
    ],
    formulas: [
      {
        name: 'Persamaan Sinusoidal AC pada Resistor',
        expression: 'V(t) = V_max · sin(ωt)   |   I(t) = (V_max / R) · sin(ωt)',
        variables: [
          { symbol: 'V_max, I_max', meaning: 'Amplitudo atau nilai puncak (terlihat di osiloskop)', unit: 'Volt (V), Ampere (A)' },
          { symbol: 'ω', meaning: 'Frekuensi sudut = 2πf', unit: 'rad/s' },
          { symbol: 't', meaning: 'Waktu sesaat', unit: 'sekon (s)' },
        ],
        readingTip: 'Pada resistor murni, sudut di dalam sin(...) untuk V(t) dan I(t) identik (sefase).',
      },
      {
        name: 'Hubungan Nilai Efektif (RMS) & Maksimum',
        expression: 'V_rms = V_max / √2 ≈ 0,707 · V_max   |   I_rms = I_max / √2',
        variables: [
          { symbol: 'V_rms, I_rms', meaning: 'Nilai efektif yang terbaca oleh voltmeter / amperemeter AC', unit: 'Volt (V), Ampere (A)' },
        ],
        readingTip: 'Untuk mencari V_max dari alat ukur (V_rms), cukup kalikan dengan √2 (≈ 1,414).',
      },
    ],
    simulationGuide: {
      intro: 'Simulasi memvisualisasikan getaran bolak-balik muatan di dalam rangkaian resistor (atas) beserta grafik osiloskop gelombang V(t) oranye dan I(t) biru (bawah).',
      visualLegend: [
        { element: 'Kurva Oranye V(t) & Kurva Biru I(t)', meaning: 'Memuncak dan memotong sumbu nol di titik waktu yang sama (tanda sefase pada resistor).' },
        { element: 'Tombol / Garis Putus-Putus V_rms', meaning: 'Menampilkan level nilai efektif sebesar 0,707 dari puncak gelombang oranye.' },
        { element: 'Animasi Kabel Putus-Putus', meaning: 'Muatan berosilasi maju-mundur (bolak-balik) tanpa mengalir satu arah terus-menerus.' },
      ],
      experiments: [
        {
          title: 'Misi 1: Memverifikasi Sifat Sefase Resistor',
          steps: 'Ubah nilai ω dari 50 rad/s ke 150 rad/s sambil mengamati grafik gelombang V dan I.',
          observe: 'Gelombang menjadi 3× lebih rapat (frekuensi naik), tetapi puncak gelombang oranye dan biru selalu jatuh di titik waktu yang sama.',
          whyItHappens: 'Resistor murni tidak menyimpan energi dalam medan magnet maupun medan listrik, sehingga tidak ada keterlambatan fase antara arus dan tegangan.',
        },
        {
          title: 'Misi 2: Rasio Nilai Puncak dan RMS',
          steps: 'Atur V_max = 100 V dan R = 50 Ω. Aktifkan garis V_rms pada grafik.',
          observe: 'V_max = 100 V sedangkan V_rms = 70,7 V; I_max = 2,00 A sedangkan I_rms = 1,41 A.',
          whyItHappens: 'Nilai RMS selalu lebih kecil sebesar faktor 1/√2 ≈ 0,707 dibanding nilai puncaknya.',
        },
      ],
    },
    misconceptions: [
      {
        myth: 'Tegangan listrik rumah tangga 220 V berarti nilai maksimal tegangan PLN adalah 220 V.',
        truth: '220 V adalah nilai EFEKTIF (V_rms); tegangan puncaknya berayun sampai +311 V dan -311 V setiap siklus!',
        explanation: 'Isolator kabel listrik rumah harus dirancang tahan di atas 311 V, bukan hanya 220 V.',
      },
    ],
    workedExamples: [
      {
        level: 'Dasar',
        title: 'Membaca Persamaan Gelombang AC',
        question: 'Suatu sumber tegangan AC memenuhi persamaan V(t) = 120√2 sin(100πt) Volt dan dihubungkan ke resistor 40 Ω. Tentukan frekuensi sumber dan arus efektif (I_rms) yang terbaca amperemeter!',
        known: ['V_max = 120√2 V', 'ω = 100π rad/s', 'R = 40 Ω'],
        asked: 'Frekuensi f dan arus efektif I_rms',
        steps: [
          'ω = 2πf → 100π = 2πf → f = 50 Hz',
          'V_rms = V_max / √2 = (120√2) / √2 = 120 V',
          'I_rms = V_rms / R = 120 / 40 = 3 Ampere',
        ],
        answer: 'f = 50 Hz dan I_rms = 3 Ampere.',
      },
      {
        level: 'Analisis',
        title: 'Menghitung Nilai Tegangan Sesaat',
        question: 'Tegangan efektif PLN 220 V berfrekuensi 50 Hz. Berapa nilai tegangan sesaatnya pada t = 1/300 sekon?',
        known: ['V_rms = 220 V → V_max = 220√2 V', 'ω = 2π(50) = 100π rad/s', 't = 1/300 s'],
        asked: 'Tegangan sesaat V pada t = 1/300 s',
        steps: [
          'Sudut fase: ωt = 100π · (1/300) = π/3 rad = 60°',
          'V(t) = 220√2 · sin(60°) = 220√2 · (½√3) = 110√6 V ≈ 269,4 V',
        ],
        answer: '110√6 Volt (≈ 269,4 V).',
      },
    ],
    quickCheck: [
      {
        question: 'Sebuah osiloskop menampilkan tegangan puncak V_max = 200 V pada sebuah resistor 25 Ω. Berapakah kuat arus efektifnya?',
        options: ['8 A', '4√2 A', '8√2 A', '4 A'],
        correctIndex: 1,
        explanation: 'I_max = 200 / 25 = 8 A. Maka I_rms = I_max / √2 = 8 / √2 = 4√2 A (≈ 5,66 A).',
      },
      {
        question: 'Pada rangkaian AC yang hanya berisi resistor murni, hubungan fase antara tegangan V dan arus I adalah...',
        options: ['V mendahului I sebesar 90°', 'I mendahului V sebesar 90°', 'V dan I sefase (beda fase 0°)', 'V dan I berlawanan fase 180°'],
        correctIndex: 2,
        explanation: 'Pada resistor murni, tegangan dan arus selalu mencapai puncak dan titik nol pada waktu bersamaan (sefase).',
      },
    ],
    summary: [
      'Alat ukur AC membaca nilai efektif (RMS): V_rms = V_max/√2 dan I_rms = I_max/√2.',
      'Osiloskop membaca tegangan puncak V_max dan periode T gelombang AC.',
      'Pada resistor murni, arus dan tegangan selalu sefase (φ = 0°).',
    ],
  },

  'rlc-series': {
    simulationType: 'rlc-series',
    chapter: 'Bab 4: Arus Bolak-Balik',
    title: 'Rangkaian RLC Seri & Diagram Fasor',
    tagline: 'Memahami reaktansi induktor (X_L), reaktansi kapasitor (X_C), impedansi total (Z), dan beda fase.',
    estimatedTime: '20 Menit Baca + 12 Menit Simulasi',
    bigIdea: 'Di rangkaian AC, induktor L dan kapasitor C ikut "menghambat" arus (disebut Reaktansi X_L dan X_C), tetapi keduanya bekerja saling berlawanan fase 180° sehingga hambatan total (Impedansi Z) harus dijumlah secara vektor (Diagram Fasor), bukan penjumlahan biasa!',
    learningObjectives: [
      'Menghitung reaktansi induktif (X_L = ωL) dan reaktansi kapasitif (X_C = 1/ωC).',
      'Menggunakan diagram fasor untuk menghitung Impedansi Z dan sudut beda fase φ rangkaian RLC seri.',
      'Mengidentifikasi sifat rangkaian (Induktif, Kapasitif, atau Resistif/Resonansi) beserta tegangan masing-masing komponen.',
    ],
    analogy: {
      title: 'Tarik Tambang Vertikal di Atas Gerak Maju',
      story: 'Bayangkan kamu mendorong gerobak ke depan sejauh R (horizontal). Di saat bersamaan, induktor menarikmu ke atas sekuat X_L, sedangkan kapasitor menarikmu ke bawah sekuat X_C! Gaya tarik atas-bawah itu saling mengurangi menjadi (X_L - X_C), lalu digabung secara Pythagoras dengan dorongan R untuk menghasilkan resultan total (Impedansi Z).',
      connection: 'Garis miring hijau Z di diagram fasor simulasi adalah hasil Pythagoras antara R (horizontal) dan selisih (X_L - X_C) (vertikal).',
    },
    concepts: [
      {
        heading: '1. Perilaku Induktor (X_L) dan Kapasitor (X_C) pada Arus AC',
        body: 'Induktor (kumparan) menentang perubahan arus mendadak sehingga semakin tinggi frekuensi ω, semakin besar hambatannya: X_L = ω · L, dan tegangan V_L MENDAHULUI arus 90°. Sebaliknya, kapasitor lebih mudah melewatkan arus yang cepat berganti arah sehingga semakin tinggi ω, semakin kecil hambatannya: X_C = 1 / (ω · C), dan tegangan V_C TERTINGGAL dari arus 90°.',
        highlight: 'Jembatan keledai fase: "CIVIL" → Di C (Kapasitor), I mendahului V; di L (Induktor), V mendahului I.',
      },
      {
        heading: '2. Impedansi Total (Z) & Tegangan Total (V)',
        body: 'Karena V_L mengarah +90° (sumbu Y+) dan V_C mengarah -90° (sumbu Y-), keduanya saling mengurangkan secara langsung. Impedansi total adalah: Z = √(R² + (X_L - X_C)²), dan tegangan total sumber memenuhi: V_total = √(V_R² + (V_L - V_C)²). Perhatikan bahwa V_R + V_L + V_C secara aljabar biasa bisa lebih besar dari V_sumber—itu normal karena penjumlahannya berbentuk vektor fasor!',
      },
      {
        heading: '3. Tiga Sifat Rangkaian RLC Seri',
        body: '(1) Induktif (X_L > X_C): sudut φ > 0°, panah Z miring ke atas, arus tertinggal terhadap tegangan. (2) Kapasitif (X_C > X_L): sudut φ < 0°, panah Z miring ke bawah, arus mendahului tegangan. (3) Resistif / Resonansi (X_L = X_C): φ = 0°, impedansi minimal Z = R.',
      },
    ],
    formulas: [
      {
        name: 'Reaktansi Induktif & Kapasitif',
        expression: 'X_L = ω · L   |   X_C = 1 / (ω · C)',
        variables: [
          { symbol: 'X_L', meaning: 'Reaktansi induktif', unit: 'Ohm (Ω)' },
          { symbol: 'X_C', meaning: 'Reaktansi kapasitif', unit: 'Ohm (Ω)' },
          { symbol: 'L', meaning: 'Induktansi induktor (1 mH = 10⁻³ H)', unit: 'Henry (H)' },
          { symbol: 'C', meaning: 'Kapasitansi kapasitor (1 μF = 10⁻⁶ F)', unit: 'Farad (F)' },
          { symbol: 'ω', meaning: 'Frekuensi sudut sumber AC (2πf)', unit: 'rad/s' },
        ],
        readingTip: 'Perhatikan satuan pada soal! L sering ditulis dalam mH (10⁻³) dan C dalam μF (10⁻⁶).',
      },
      {
        name: 'Impedansi & Beda Fase Diagram Fasor',
        expression: 'Z = √(R² + (X_L - X_C)²)   |   tan φ = (X_L - X_C) / R',
        variables: [
          { symbol: 'Z', meaning: 'Impedansi (hambatan total rangkaian AC)', unit: 'Ohm (Ω)' },
          { symbol: 'φ', meaning: 'Sudut beda fase antara V_total dan I', unit: 'derajat (°)' },
        ],
        readingTip: 'Jika |X_L - X_C| = R, maka tan φ = ±1 sehingga sudut fasenya persis ±45°!',
      },
    ],
    simulationGuide: {
      intro: 'Simulasi menggambar Diagram Fasor secara real-time: R ke kanan (oranye), X_L ke atas (merah), X_C ke bawah (biru), dan Impedansi total Z (hijau) beserta sudut φ.',
      visualLegend: [
        { element: 'Panah Oranye (R)', meaning: 'Sumbu resistansi murni (horizontal).' },
        { element: 'Panah Merah ke Atas (X_L) & Biru ke Bawah (X_C)', meaning: 'Dua reaktansi yang saling berlawanan arah 180°.' },
        { element: 'Panah Hijau (Z) & Busur φ', meaning: 'Resultan impedansi total dan sudut pergeseran fase tegangan terhadap arus.' },
      ],
      experiments: [
        {
          title: 'Misi 1: Mengubah Rangkaian Induktif menjadi Kapasitif',
          steps: 'Atur R = 40 Ω, L = 50 mH, C = 250 μF. Geser ω dari nilai tinggi (1.500 rad/s) turun perlahan ke 200 rad/s.',
          observe: 'Pada ω tinggi, X_L panjang ke atas (φ positif, Induktif). Saat ω diturunkan, X_L memendek sementara X_C memanjang ke bawah hingga φ menjadi negatif (Kapasitif).',
          whyItHappens: 'X_L naik seiring ω sedangkan X_C justru membesar saat ω kecil (X_C = 1/ωC).',
        },
        {
          title: 'Misi 2: Mencapai Sudut +45° atau -45°',
          steps: 'Atur R = 50 Ω. Sesuaikan L, C, dan ω hingga |X_L - X_C| = 50 Ω.',
          observe: 'Saat |X_L - X_C| sama dengan R, sudut φ tepat ±45° dan panah Z membentuk diagonal persegi.',
          whyItHappens: 'Karena tan(45°) = 1, maka (X_L - X_C) / R = 1 tercapai ketika X_L - X_C = R.',
        },
      ],
    },
    misconceptions: [
      {
        myth: 'Impedansi total Z pada rangkaian RLC seri tinggal dijumlahkan R + X_L + X_C.',
        truth: 'Salah! R tegak lurus terhadap X_L dan X_C, sedangkan X_L dan X_C saling berlawanan arah, jadi wajib pakai Z = √(R² + (X_L - X_C)²).',
        explanation: 'Hal yang sama berlaku untuk tegangan: V_total = √(V_R² + (V_L - V_C)²), bukan V_R + V_L + V_C.',
      },
    ],
    workedExamples: [
      {
        level: 'Dasar',
        title: 'Menghitung Reaktansi, Impedansi, dan Arus',
        question: 'Rangkaian RLC seri memiliki R = 60 Ω, L = 0,2 H, C = 100 μF dihubungkan ke sumber V_rms = 100 V dengan ω = 500 rad/s. Hitung X_L, X_C, Z, dan arus efektif I_rms!',
        known: ['R = 60 Ω', 'L = 0,2 H', 'C = 100 × 10⁻⁶ F = 10⁻⁴ F', 'ω = 500 rad/s', 'V_rms = 100 V'],
        asked: 'X_L, X_C, Z, dan I_rms',
        steps: [
          'X_L = ω · L = 500 · 0,2 = 100 Ω',
          'X_C = 1 / (ω · C) = 1 / (500 · 10⁻⁴) = 1 / 0,05 = 20 Ω',
          'Z = √(60² + (100 - 20)²) = √(3600 + 6400) = √10000 = 100 Ω',
          'I_rms = V_rms / Z = 100 / 100 = 1 Ampere',
        ],
        answer: 'X_L = 100 Ω, X_C = 20 Ω, Z = 100 Ω, dan I_rms = 1 A (sifat induktif karena X_L > X_C).',
      },
      {
        level: 'Analisis',
        title: 'Tegangan Pada Masing-Masing Komponen',
        question: 'Dari rangkaian di atas (I_rms = 1 A, R = 60 Ω, X_L = 100 Ω, X_C = 20 Ω), berapakah tegangan V_R, V_L, dan V_C? Cek apakah V_total kembali 100 V!',
        known: ['I_rms = 1 A', 'R = 60 Ω, X_L = 100 Ω, X_C = 20 Ω'],
        asked: 'V_R, V_L, V_C, dan pembuktian V_total',
        steps: [
          'V_R = I · R = 1 · 60 = 60 V',
          'V_L = I · X_L = 1 · 100 = 100 V',
          'V_C = I · X_C = 1 · 20 = 20 V',
          'Cek fasor: V_total = √(V_R² + (V_L - V_C)²) = √(60² + (100 - 20)²) = √(3600 + 6400) = 100 V (Cocok!)',
        ],
        answer: 'V_R = 60 V, V_L = 100 V, V_C = 20 V.',
      },
    ],
    quickCheck: [
      {
        question: 'Sebuah rangkaian RLC seri memiliki R = 8 Ω, X_L = 12 Ω, dan X_C = 6 Ω. Berapakah impedansi totalnya?',
        options: ['26 Ω', '14 Ω', '10 Ω', '2 Ω'],
        correctIndex: 2,
        explanation: 'Z = √(R² + (X_L - X_C)²) = √(8² + (12 - 6)²) = √(64 + 36) = √100 = 10 Ω.',
      },
      {
        question: 'Suatu rangkaian RLC memiliki X_C > X_L. Pernyataan yang tepat adalah...',
        options: [
          'Rangkaian bersifat induktif, tegangan mendahului arus',
          'Rangkaian bersifat kapasitif, arus mendahului tegangan',
          'Terjadi resonansi dengan beda fase 0°',
          'Impedansi rangkaian bernilai minimum',
        ],
        correctIndex: 1,
        explanation: 'Bila X_C > X_L, sifat kapasitif dominan sehingga arus mendahului tegangan (sudut φ negatif).',
      },
    ],
    summary: [
      'X_L = ωL membesar di frekuensi tinggi; X_C = 1/(ωC) membesar di frekuensi rendah.',
      'Impedansi total dan tegangan total pada RLC seri dihitung secara fasor: Z = √(R² + (X_L - X_C)²).',
      'X_L > X_C bersifat induktif (V mendahului I); X_C > X_L bersifat kapasitif (I mendahului V).',
    ],
  },

  'ac-resonance-power': {
    simulationType: 'ac-resonance-power',
    chapter: 'Bab 4: Arus Bolak-Balik',
    title: 'Resonansi & Daya Rangkaian AC',
    tagline: 'Mengatur frekuensi resonansi untuk menangkap sinyal radio dan mengoptimalkan faktor daya listrik.',
    estimatedTime: '18 Menit Baca + 10 Menit Simulasi',
    bigIdea: 'Saat frekuensi sumber tepat menyamai frekuensi alami rangkaian (ω₀ = 1/√(LC)), tarikan induktor dan kapasitor saling meniadakan (X_L = X_C): hambatan jatuh ke titik minimum (Z = R), arus melonjak ke puncak tertinggi, dan 100% daya terserap optimal (faktor daya cos φ = 1)!',
    learningObjectives: [
      'Menentukan syarat resonansi (X_L = X_C) serta menghitung frekuensi sudut resonansi ω₀ dan frekuensi resonansi f₀.',
      'Menjelaskan grafik kurva resonansi arus terhadap frekuensi dan peran R dalam ketajaman puncak.',
      'Menghitung daya disipasi sesungguhnya (daya aktif P = V_rms I_rms cos φ) dan faktor daya (cos φ = R/Z).',
    ],
    analogy: {
      title: 'Mendorong Ayunan Anak Tepat Sesuai Irama',
      story: 'Jika kamu mendorong ayunan terlalu cepat atau terlalu lambat, ayunannya tersendat dan energimu terbuang sia-sia. Namun saat doronganmu tepat mengikuti irama alami ayunan (frekuensi resonansi), sedikit dorongan langsung membuat ayunan berayun paling tinggi! Prinsip inilah yang dipakai saat kamu memutar tombol frekuensi radio untuk "menangkap" satu stasiun tertentu dan menolak stasiun lainnya.',
      connection: 'Pada kurva simulasi, garis hijau putus-putus adalah frekuensi resonansi ω₀; geser garis merah ω_sumber hingga tepat menempel di garis hijau untuk melihat arus dan daya melonjak ke puncak!',
    },
    concepts: [
      {
        heading: '1. Kondisi Resonansi Seri (X_L = X_C)',
        body: 'Resonansi pada rangkaian RLC seri terjadi ketika ω·L = 1/(ω·C). Menyelesaikan persamaan untuk ω menghasilkan frekuensi sudut resonansi ω₀ = 1 / √(L · C) atau f₀ = 1 / (2π √(L · C)). Pada titik ini, Z = R (impedansi sekecil-kecilnya) sehingga arus I = V/R mencapai nilai maksimumnya.',
        highlight: 'Frekuensi resonansi ω₀ HANYA bergantung pada L dan C, tidak bergantung pada R! Namun R menentukan seberapa tinggi dan tajam puncak kurva arus.',
      },
      {
        heading: '2. Daya Disipasi & Faktor Daya (cos φ)',
        body: 'Induktor dan kapasitor ideal tidak membakar energi menjadi panas—mereka hanya meminjam lalu mengembalikan energi ke sumber tiap seperempat siklus (daya reaktif). Satu-satunya komponen yang benar-benar mendisipasikan daya rata-rata adalah RESISTOR: P = I_rms² · R = V_rms · I_rms · cos φ. Nilai cos φ = R / Z disebut Faktor Daya (bernilai antara 0 hingga 1).',
        highlight: 'Di industri dengan banyak motor listrik (induktif, cos φ kecil), dipasang bank kapasitor agar X_C mengimbangi X_L sehingga cos φ mendekati 1 dan tidak kena denda PLN!',
      },
    ],
    formulas: [
      {
        name: 'Frekuensi Resonansi RLC',
        expression: 'ω₀ = 1 / √(L · C)   |   f₀ = 1 / (2π · √(L · C))',
        variables: [
          { symbol: 'ω₀', meaning: 'Frekuensi sudut resonansi', unit: 'rad/s' },
          { symbol: 'f₀', meaning: 'Frekuensi resonansi', unit: 'Hertz (Hz)' },
          { symbol: 'L', meaning: 'Induktansi induktor', unit: 'Henry (H)' },
          { symbol: 'C', meaning: 'Kapasitansi kapasitor', unit: 'Farad (F)' },
        ],
        readingTip: 'Memperbesar L atau C akan MENURUNKAN frekuensi resonansi ω₀.',
      },
      {
        name: 'Daya Nyata & Faktor Daya AC',
        expression: 'P = I_rms² · R = V_rms · I_rms · cos φ   |   cos φ = R / Z',
        variables: [
          { symbol: 'P', meaning: 'Daya aktif / disipasi nyata pada rangkaian', unit: 'Watt (W)' },
          { symbol: 'cos φ', meaning: 'Faktor daya (1 saat resonansi)', unit: 'tak bersatuan' },
        ],
        readingTip: 'Saat resonansi, Z = R sehingga cos φ = 1 dan daya mencapai maksimum P_max = V_rms² / R.',
      },
    ],
    simulationGuide: {
      intro: 'Simulasi memplot kurva Arus terhadap Frekuensi Sumber (ω) beserta dua penanda vertikal: garis hijau putus-putus (ω₀ resonansi) dan garis merah (ω sumber yang kamu atur).',
      visualLegend: [
        { element: 'Kurva Puncak Hijau', meaning: 'Grafik besar arus I(ω) untuk semua frekuensi; puncaknya selalu berada tepat di ω₀.' },
        { element: 'Garis Hijau (ω₀) vs Garis Merah (ω Sumber)', meaning: 'Saat garis merah tepat bertumpuk dengan garis hijau, rangkaian berada pada kondisi resonansi.' },
      ],
      experiments: [
        {
          title: 'Misi 1: Menyelaraskan Frekuensi Sumber dengan Resonansi',
          steps: 'Atur L = 40 mH, C = 40 μF, R = 20 Ω. Lihat posisi garis hijau ω₀ (≈ 790 rad/s), lalu geser slider ω Sumber hingga menyamai ω₀.',
          observe: 'Saat garis merah menempel garis hijau, arus I_rms mencapai titik puncak dan Daya (P) sama persis dengan Daya Maksimum!',
          whyItHappens: 'Pada ω = ω₀, X_L dan X_C bernilai sama besar sehingga saling menghapuskan (Z = R).',
        },
        {
          title: 'Misi 2: Pengaruh Resistor R terhadap Ketajaman Puncak',
          steps: 'Pertahankan L, C, dan V. Ubah R dari 10 Ω menjadi 80 Ω.',
          observe: 'Posisi garis hijau ω₀ TIDAK bergeser sama sekali, tetapi tinggi puncak kurva langsung turun drastis dan melebar.',
          whyItHappens: 'Nilai R membatasi arus puncak (V/R) dan memperlebar kurva selektivitas, tanpa mengubah nilai 1/√(LC).',
        },
      ],
    },
    misconceptions: [
      {
        myth: 'Mengubah resistor R akan menggeser frekuensi resonansi ω₀.',
        truth: 'Frekuensi resonansi ω₀ = 1/√(LC) tidak dipengaruhi oleh R sama sekali; R hanya mengatur tinggi puncak arus.',
        explanation: 'Untuk mengubah frekuensi penalaan radio (ω₀), yang diputar adalah kapasitor variabel (C) atau induktor (L), bukan R.',
      },
    ],
    workedExamples: [
      {
        level: 'Dasar',
        title: 'Menghitung Frekuensi Resonansi',
        question: 'Suatu rangkaian RLC seri memiliki L = 0,4 H dan C = 10 μF. Berapa frekuensi sudut resonansi ω₀ dan frekuensi resonansi f₀?',
        known: ['L = 0,4 H', 'C = 10 × 10⁻⁶ F = 10⁻⁵ F'],
        asked: 'ω₀ dan f₀',
        steps: [
          'L · C = 0,4 × 10⁻⁵ = 4 × 10⁻⁶',
          'ω₀ = 1 / √(4 × 10⁻⁶) = 1 / (2 × 10⁻³) = 500 rad/s',
          'f₀ = ω₀ / (2π) = 500 / (2π) = 250/π Hz ≈ 79,6 Hz',
        ],
        answer: 'ω₀ = 500 rad/s dan f₀ = 250/π Hz (≈ 79,6 Hz).',
      },
      {
        level: 'Analisis',
        title: 'Faktor Daya & Daya Disipasi Rangkaian AC',
        question: 'Rangkaian dengan R = 30 Ω dan Z = 50 Ω dihubungkan ke sumber AC V_rms = 200 V. Hitung faktor daya dan daya rata-rata yang terdisipasi!',
        known: ['R = 30 Ω', 'Z = 50 Ω', 'V_rms = 200 V'],
        asked: 'Faktor daya (cos φ) dan daya P',
        steps: [
          'Faktor daya: cos φ = R / Z = 30 / 50 = 0,6',
          'Arus efektif: I_rms = V_rms / Z = 200 / 50 = 4 A',
          'Daya disipasi: P = V_rms · I_rms · cos φ = 200 · 4 · 0,6 = 480 Watt (cek via I²R = 4² · 30 = 480 W)',
        ],
        answer: 'Faktor daya = 0,6 dan Daya P = 480 Watt.',
      },
    ],
    quickCheck: [
      {
        question: 'Agar frekuensi resonansi rangkaian LC turun menjadi ½ kali semula, nilai kapasitansi C dapat diubah menjadi...',
        options: ['½ kali semula', '¼ kali semula', '2 kali semula', '4 kali semula'],
        correctIndex: 3,
        explanation: 'Karena f₀ ∝ 1/√C, untuk menurunkan f₀ menjadi ½×, penyebut √C harus menjadi 2×, yang berarti C dinaikkan menjadi 4× semula.',
      },
      {
        question: 'Pada saat rangkaian RLC seri mengalami resonansi, besar faktor daya (cos φ) adalah...',
        options: ['0', '0,5', '0,707', '1'],
        correctIndex: 3,
        explanation: 'Saat resonansi, Z = R dan φ = 0°, sehingga cos φ = R/Z = 1 (100% daya terserap di resistor).',
      },
    ],
    summary: [
      'Resonansi terjadi saat X_L = X_C pada ω₀ = 1/√(LC), membuat Z = R minimum dan arus maksimum.',
      'Daya aktif AC hanya terdisipasi di resistor: P = I_rms²·R = V_rms·I_rms·cos φ.',
      'Faktor daya cos φ = R/Z mencapai nilai ideal 1 saat terjadi resonansi.',
    ],
  },

  // =========================================================
  // BAB 5: GELOMBANG ELEKTROMAGNETIK
  // =========================================================
  'em-spectrum': {
    simulationType: 'em-spectrum',
    chapter: 'Bab 5: Gelombang Elektromagnetik',
    title: 'Perambatan & Spektrum Gelombang Elektromagnetik',
    tagline: 'Memahami bagaimana medan listrik E dan medan magnet B merambat di ruang hampa membentuk seluruh spektrum GEM.',
    estimatedTime: '15 Menit Baca + 10 Menit Simulasi',
    bigIdea: 'Perubahan medan listrik melahirkan medan magnet, dan perubahan medan magnet melahirkan kembali medan listrik—tarian berantai ini merambat mandiri menembus ruang hampa dengan kelajuan cahaya c = 3 × 10⁸ m/s pada seluruh pita spektrum dari radio hingga gamma!',
    learningObjectives: [
      'Menjelaskan sifat-sifat umum gelombang elektromagnetik (Maxwell) yang membedakannya dari gelombang bunyi.',
      'Mengurutkan 7 pita spektrum GEM berdasarkan frekuensi (f) dan panjang gelombang (λ).',
      'Menghitung hubungan c = λ · f untuk mengonversi antara frekuensi dan panjang gelombang.',
    ],
    analogy: {
      title: 'Tutup Buku Berjalan di Atas Air Tanpa Membutuhkan Tali',
      story: 'Gelombang bunyi tidak bisa terdengar di luar angkasa karena ia butuh udara sebagai medium (seperti riak di permukaan air). Sebaliknya, Gelombang Elektromagnetik (GEM) seperti pelari yang saling menyambung tongkat estafet antara medan listrik E dan medan magnet B—sehingga cahaya Matahari tetap bisa menempuh jutaan kilometer ruang hampa menuju Bumi!',
      connection: 'Di simulasi, gelombang biru (Medan E) dan kuning (Medan B) bergetar saling tegak lurus sembari merambat bersama ke kanan dengan kecepatan konstan c.',
    },
    concepts: [
      {
        heading: '1. Hipotesis Maxwell & Sifat-Sifat Gelombang Elektromagnetik',
        body: 'James Clerk Maxwell menyimpulkan bahwa: (1) GEM merupakan gelombang TRANSVERSAL dengan vektor medan listrik E, medan magnet B, dan arah rambat v saling tegak lurus (E ⊥ B ⊥ v); (2) TIDAK memerlukan medium rambat (dapat merambat di vakum dengan c ≈ 3 × 10⁸ m/s); (3) Tidak bermuatan listrik sehingga TIDAK dibelokkan oleh medan listrik maupun medan magnet luar; (4) Dapat mengalami pemantulan, pembiasan, interferensi, difraksi, dan polarisasi.',
        highlight: 'Semua anggota spektrum GEM (radio, Wi-Fi, cahaya tampak, sinar-X, hingga sinar gamma) merambat dengan laju SAMA c = 3 × 10⁸ m/s di ruang hampa!',
      },
      {
        heading: '2. Urutan Spektrum GEM (Dari f Terkecil ke Terbesar)',
        body: 'Karena c = λ · f selalu tetap, frekuensi (f) dan panjang gelombang (λ) selalu berbanding terbalik. Urutan dari λ paling panjang (f terendah) ke λ paling pendek (f tertinggi): (1) Gelombang Radio → (2) Gelombang Mikro → (3) Inframerah → (4) Cahaya Tampak (Merah ke Ungu) → (5) Ultraviolet → (6) Sinar-X → (7) Sinar Gamma.',
        highlight: 'Jembatan keledai urutan f meningkat: "Ra-Mik-In-Ca-U-X-Gam" (Radio, Mikro, Inframerah, Cahaya tampak, UV, X-ray, Gamma).',
      },
    ],
    formulas: [
      {
        name: 'Persamaan Dasar Gelombang Elektromagnetik',
        expression: 'c = λ · f   (c ≈ 3 × 10⁸ m/s di ruang hampa)',
        variables: [
          { symbol: 'c', meaning: 'Cepat rambat cahaya / GEM di vakum', unit: 'm/s' },
          { symbol: 'λ', meaning: 'Panjang gelombang (lamda)', unit: 'meter (m)' },
          { symbol: 'f', meaning: 'Frekuensi gelombang', unit: 'Hertz (Hz)' },
        ],
        readingTip: 'Makin tinggi frekuensi f, panjang gelombang λ pasti makin pendek dan rapat.',
      },
    ],
    simulationGuide: {
      intro: 'Simulasi memvisualisasikan gelombang transversal 3D E (vertikal) dan B (horizontal/miring) beserta pita 7 spektrum saat kamu menggeser frekuensi dari 10⁴ Hz hingga 10²² Hz.',
      visualLegend: [
        { element: 'Gelombang Biru (Medan E) & Kuning (Medan B)', meaning: 'Kedua medan selalu bergetar sefase tetapi dalam bidang yang saling tegak lurus.' },
        { element: 'Pita Spektrum 7 Warna', meaning: 'Menunjukkan pita aktif tempat frekuensi pilihanmu berada (Radio → Gamma).' },
      ],
      experiments: [
        {
          title: 'Misi 1: Menemukan Pita Cahaya Tampak yang Sangat Sempit',
          steps: 'Geser slider Frekuensi perlahan dari 0 hingga 100 sambil memperhatikan label pita aktif dan kerapatan gelombang.',
          observe: 'Cahaya tampak hanya menempati rentang sangat sempit (~4 × 10¹⁴ hingga 7,5 × 10¹⁴ Hz), sementara gelombang menjadi makin rapat saat frekuensi naik.',
          whyItHappens: 'Mata manusia hanya berevolusi peka terhadap jendela sempit spektrum elektromagnetik (panjang gelombang ~400–700 nm).',
        },
        {
          title: 'Misi 2: Membuktikan Hubungan Terbalik λ dan f',
          steps: 'Bandingkan nilai λ ketika f ≈ 10⁸ Hz (Radio) dan ketika f ≈ 10¹⁸ Hz (Sinar-X).',
          observe: 'Pada f = 10⁸ Hz, λ = 3 m (seukuran mobil). Pada f = 10¹⁸ Hz, λ = 3 × 10⁻¹⁰ m (seukuran atom!).',
          whyItHappens: 'Hasil kali λ × f harus selalu sama dengan 3 × 10⁸ m/s.',
        },
      ],
    },
    misconceptions: [
      {
        myth: 'Sinar Gamma merambat lebih cepat daripada Gelombang Radio karena energinya jauh lebih tinggi.',
        truth: 'Di ruang hampa, seluruh spektrum GEM merambat dengan kelajuan yang SAMA PERSIS (c = 3 × 10⁸ m/s).',
        explanation: 'Yang membedakan sinar gamma dan gelombang radio adalah frekuensi, panjang gelombang, dan energi fotonnya—bukan cepat rambatnya di vakum.',
      },
    ],
    workedExamples: [
      {
        level: 'Dasar',
        title: 'Menghitung Panjang Gelombang Radio FM',
        question: 'Stasiun radio FM mengudara pada frekuensi 100 MHz (10⁸ Hz). Berapakah panjang gelombangnya?',
        known: ['f = 100 MHz = 10⁸ Hz', 'c = 3 × 10⁸ m/s'],
        asked: 'Panjang gelombang λ',
        steps: [
          'λ = c / f = (3 × 10⁸) / 10⁸ = 3 meter',
        ],
        answer: 'λ = 3 meter.',
      },
      {
        level: 'Analisis',
        title: 'Mengurutkan Spektrum berdasarkan Panjang Gelombang',
        question: 'Diberikan tiga jenis GEM: (1) Sinar-X, (2) Gelombang Mikro, (3) Inframerah. Urutkan dari panjang gelombang TERBESAR ke TERKECIL!',
        known: ['Urutan frekuensi naik: Mikro < Inframerah < Sinar-X', 'λ berbanding terbalik dengan f'],
        asked: 'Urutan λ dari terbesar ke terkecil',
        steps: [
          'Frekuensi paling kecil memiliki panjang gelombang paling besar → Gelombang Mikro.',
          'Diikuti Inframerah, dan paling kecil panjang gelombangnya adalah Sinar-X.',
        ],
        answer: 'Gelombang Mikro → Inframerah → Sinar-X.',
      },
    ],
    quickCheck: [
      {
        question: 'Cepat rambat sinar ultraviolet di ruang hampa dibanding gelombang radio adalah...',
        options: ['Lebih cepat', 'Lebih lambat', 'Sama besar (3 × 10⁸ m/s)', 'Bergantung intensitasnya'],
        correctIndex: 2,
        explanation: 'Seluruh spektrum gelombang elektromagnetik di ruang hampa merambat dengan kelajuan c = 3 × 10⁸ m/s.',
      },
      {
        question: 'Sebuah lampu hijau memancarkan cahaya dengan panjang gelombang 500 nm (5 × 10⁻⁷ m). Frekuensi cahaya tersebut adalah...',
        options: ['1,5 × 10¹⁴ Hz', '6 × 10¹⁴ Hz', '6 × 10¹⁵ Hz', '1,5 × 10¹⁵ Hz'],
        correctIndex: 1,
        explanation: 'f = c / λ = (3 × 10⁸) / (5 × 10⁻⁷) = 0,6 × 10¹⁵ = 6 × 10¹⁴ Hz.',
      },
    ],
    summary: [
      'GEM adalah gelombang transversal (E ⊥ B ⊥ arah rambat) yang merambat di vakum dengan laju c = 3 × 10⁸ m/s.',
      'Hubungan dasar: c = λ · f sehingga frekuensi tinggi selalu berarti panjang gelombang pendek.',
      'Urutan spektrum dari frekuensi rendah ke tinggi: Radio → Mikro → Inframerah → Cahaya Tampak → UV → Sinar-X → Gamma.',
    ],
  },

  'em-energy-radiation': {
    simulationType: 'em-energy-radiation',
    chapter: 'Bab 5: Gelombang Elektromagnetik',
    title: 'Energi Foton GEM & Bahaya Radiasi Pengion',
    tagline: 'Memahami mengapa sinar-X dan gamma dapat mengionisasi sel tubuh sementara gelombang Wi-Fi tidak.',
    estimatedTime: '15 Menit Baca + 10 Menit Simulasi',
    bigIdea: 'Menurut Teori Kuantum Planck, energi gelombang elektromagnetik dibawa dalam paket diskrit (foton) sebesar E = h · f. Hanya foton berfrekuensi tinggi (UV-C, Sinar-X, Gamma) dengan E > ~12,4 eV yang cukup kuat menendang elektron keluar dari atom (radiasi pengion)!',
    learningObjectives: [
      'Menghitung energi foton GEM dalam satuan Joule dan elektron-Volt (eV) menggunakan E = h·f = h·c/λ.',
      'Membedakan radiasi non-pengion (Radio, Mikro, IR, Tampak) dengan radiasi pengion (UV berenergi tinggi, Sinar-X, Gamma).',
      'Menjelaskan dampak biologis radiasi pengion dan prinsip proteksi radiasi.',
    ],
    analogy: {
      title: 'Peluru Karet Kecil vs Peluru Baja Berkecepatan Tinggi',
      story: 'Melempar jutaan butir kapas ke jendela kaca (intensitas besar, frekuensi rendah seperti gelombang radio) hanya membuat kaca sedikit hangat, tak akan memecahkannya. Namun sebutir peluru baja kecil (1 foton Sinar-X atau Gamma berenergi tinggi) langsung menghantam elektron atom sampai terpental lepas!',
      connection: 'Di simulasi, ketika energi foton masih di bawah ~12,4 eV atom hanya bergetar hangat (aman); begitu melewati ambang pengion, elektron biru langsung terlepas keluar dari atom!',
    },
    concepts: [
      {
        heading: '1. Energi Foton Planck (E = h · f)',
        body: 'Max Planck (1900) dan Einstein (1905) membuktikan bahwa energi radiasi elektromagnetik terkuantisasi dalam paket bernama foton. Besar energi satu foton berbanding lurus dengan frekuensinya: E = h · f = (h · c) / λ, dengan konstanta Planck h = 6,626 × 10⁻³⁴ J·s. Dalam fisika atom, energi sangat sering dinyatakan dalam elektron-Volt (1 eV = 1,6 × 10⁻¹⁹ Joule).',
      },
      {
        heading: '2. Radiasi Non-Pengion vs Radiasi Pengion',
        body: 'Untuk melepaskan elektron terluar dari atom biologis (air/DNA), dibutuhkan energi sekitar 10–13 eV. Gelombang Radio, Mikro, Inframerah, dan Cahaya Tampak memiliki energi foton jauh di bawah batas ini (0,00001 eV hingga ~3 eV), sehingga dikategorikan NON-PENGION: efek utamanya sekadar getaran termal (pemanasan). Sebaliknya, UV berenergi tinggi, Sinar-X, dan Sinar Gamma memiliki energi puluhan hingga jutaan eV—cukup kuat untuk mengionisasi atom, memutus ikatan DNA, memicu mutasi sel, dan kanker jika paparan berlebihan.',
        highlight: 'Untuk proteksi radiasi pengion berlaku prinsip ALARA: kurangi Waktu paparan, perbesar Jarak, dan gunakan Perisai (timbal/beton).',
      },
    ],
    formulas: [
      {
        name: 'Energi Foton & Konversi ke eV',
        expression: 'E = h · f = (h · c) / λ   |   1 eV = 1,6 × 10⁻¹⁹ Joule',
        variables: [
          { symbol: 'E', meaning: 'Energi satu foton', unit: 'Joule (J) atau eV' },
          { symbol: 'h', meaning: 'Konstanta Planck ≈ 6,63 × 10⁻³⁴', unit: 'J·s' },
          { symbol: 'f', meaning: 'Frekuensi gelombang', unit: 'Hertz (Hz)' },
          { symbol: 'λ', meaning: 'Panjang gelombang', unit: 'meter (m)' },
        ],
        readingTip: 'Rumus praktis cepat dalam eV·nm: E (eV) ≈ 1240 / λ (nm).',
      },
    ],
    simulationGuide: {
      intro: 'Simulasi menembakkan foton (gelombang kuning) ke sebuah atom model Bohr dan menampilkan konversi real-time frekuensi → energi dalam Joule dan eV.',
      visualLegend: [
        { element: 'Foton Kuning Menabrak Atom', meaning: 'Paket energi E = hf yang datang dari sumber radiasi.' },
        { element: 'Atom Bergetar vs Elektron Terlepas', meaning: 'Bergetar = Non-pengion (aman/termal); Elektron biru terlempar keluar = Mengionisasi (berbahaya).' },
      ],
      experiments: [
        {
          title: 'Misi 1: Mencari Ambang Batas Radiasi Pengion (~12,4 eV)',
          steps: 'Geser slider Frekuensi dari kiri (10¹⁰ Hz) ke kanan perlahan hingga status berubah dari Hijau (Aman) menjadi Merah (Mengionisasi).',
          observe: 'Tepat saat energi melewati ~12,4 eV (frekuensi ~3 × 10¹⁵ Hz, daerah UV ekstrem), elektron terluar mulai terpental keluar dari atom.',
          whyItHappens: 'Energi foton telah melampaui energi ikat elektron terluar atom sehingga terjadi ionisasi.',
        },
        {
          title: 'Misi 2: Perbandingan Skala Energi Mikro vs Sinar-X',
          steps: 'Bandingkan nilai eV di posisi slider kiri (Gelombang Mikro) dengan posisi kanan (Sinar-X / Gamma).',
          observe: 'Energi naik berlipat jutaan hingga miliaran kali lipat pada skala logaritmik frekuensi.',
          whyItHappens: 'Setiap kenaikan 1 orde frekuensi (×10) menaikkan energi foton sebesar 10× lipat pula.',
        },
      ],
    },
    misconceptions: [
      {
        myth: 'Semua radiasi gelombang elektromagnetik (seperti sinyal HP, Wi-Fi, dan microwave) menyebabkan kanker lewat ionisasi DNA.',
        truth: 'Sinyal Wi-Fi/HP dan gelombang mikro termasuk radiasi NON-PENGION (energi foton ~10⁻⁵ eV, jutaan kali terlalu lemah untuk memutus ikatan DNA).',
        explanation: 'Hanya radiasi berfrekuensi ≥ UV-B/C, Sinar-X, dan Gamma yang merupakan radiasi pengion.',
      },
    ],
    workedExamples: [
      {
        level: 'Dasar',
        title: 'Menghitung Energi Foton dalam Joule dan eV',
        question: 'Sebuah foton sinar-X memiliki frekuensi f = 2 × 10¹⁸ Hz (h = 6,6 × 10⁻³⁴ J·s, 1 eV = 1,6 × 10⁻¹⁹ J). Hitung energinya dalam Joule dan keV!',
        known: ['f = 2 × 10¹⁸ Hz', 'h = 6,6 × 10⁻³⁴ J·s'],
        asked: 'Energi E (Joule dan keV)',
        steps: [
          'E = h · f = (6,6 × 10⁻³⁴) · (2 × 10¹⁸) = 1,32 × 10⁻¹⁵ Joule',
          'Konversi ke eV: E = (1,32 × 10⁻¹⁵) / (1,6 × 10⁻¹⁹) = 8.250 eV = 8,25 keV',
        ],
        answer: '1,32 × 10⁻¹⁵ J atau 8,25 keV (termasuk radiasi pengion kuat).',
      },
      {
        level: 'Analisis',
        title: 'Membandingkan Energi Dua Foton Berbeda Panjang Gelombang',
        question: 'Foton A berpanjang gelombang 600 nm (cahaya jingga) dan foton B berpanjang gelombang 0,1 nm (sinar-X). Berapa kali lebih besar energi foton B dibanding foton A?',
        known: ['λ_A = 600 nm', 'λ_B = 0,1 nm'],
        asked: 'Rasio E_B / E_A',
        steps: [
          'Karena E = hc / λ, maka E_B / E_A = λ_A / λ_B',
          'E_B / E_A = 600 / 0,1 = 6.000 kali lebih besar!',
        ],
        answer: 'Energi foton sinar-X tersebut 6.000 kali lebih besar daripada cahaya jingga.',
      },
    ],
    quickCheck: [
      {
        question: 'Manakah kelompok GEM berikut yang seluruhnya termasuk radiasi PENGION?',
        options: [
          'Radio, Inframerah, Cahaya Tampak',
          'Gelombang Mikro, UV-A, Radio',
          'Ultraviolet energi tinggi, Sinar-X, Sinar Gamma',
          'Inframerah, Cahaya Tampak, Sinar-X',
        ],
        correctIndex: 2,
        explanation: 'Hanya spektrum berfrekuensi di atas ambang ~12,4 eV (UV jauh, Sinar-X, dan Gamma) yang mampu mengionisasi atom.',
      },
      {
        question: 'Jika frekuensi suatu gelombang elektromagnetik digandakan menjadi 2 kali lipat, energi setiap fotonnya akan...',
        options: ['Tetap sama', 'Menjadi ½ kali', 'Menjadi 2 kali', 'Menjadi 4 kali'],
        correctIndex: 2,
        explanation: 'Sesuai E = h·f, energi satu foton berbanding lurus pangkat 1 terhadap frekuensinya.',
      },
    ],
    summary: [
      'Energi satu foton GEM sebanding dengan frekuensinya: E = h·f = hc/λ.',
      'Radiasi di bawah ~10–12 eV bersifat non-pengion (efek pemanasan); di atas batas itu bersifat pengion (memutus elektron/DNA).',
      'Sinar-X dan Gamma memerlukan perisai timbal/beton dan pembatasan waktu paparan.',
    ],
  },

  'em-applications': {
    simulationType: 'em-applications',
    chapter: 'Bab 5: Gelombang Elektromagnetik',
    title: 'Pemanfaatan Teknologi Gelombang Elektromagnetik',
    tagline: 'Menghubungkan sifat fisis tiap pita spektrum dengan aplikasinya di komunikasi, medis, dan industri.',
    estimatedTime: '15 Menit Baca + 10 Menit Simulasi',
    bigIdea: 'Setiap pita spektrum GEM punya "bakat unik" karena perbedaan panjang gelombang dan energinya: gelombang panjang (Radio) pandai membengkok dan memantul jauh untuk komunikasi, gelombang menengah (IR/Mikro) untuk sensor dan radar, sedangkan gelombang sangat pendek (Sinar-X/Gamma) sanggup menembus tubuh dan membunuh sel kanker.',
    learningObjectives: [
      'Menghubungkan karakteristik fisis tiap spektrum GEM dengan pemanfaatannya dalam kehidupan sehari-hari.',
      'Menjelaskan prinsip kerja Radar, oven microwave, serat optik, rontgen medis, dan radioterapi.',
      'Menghitung jarak objek menggunakan prinsip pantulan gelombang radar (s = c · Δt / 2).',
    ],
    analogy: {
      title: 'Kotak Perkakas Spektrum: Dari Kuas Lebar Hingga Pisau Bedah Mikro',
      story: 'Kamu tidak akan memotong kue dengan martil atau membersihkan lantai dengan sikat gigi. Gelombang Radio berpanjang gelombang meteran sangat ideal melompati gedung dan memantul di ionosfer untuk siaran; Gelombang Mikro cukup kecil untuk menembus awan dan beresonansi dengan molekul air; Sinar-X yang sub-nanometer menembus daging lunak tapi terhalang kalsium tulang; dan Sinar Gamma menjadi "pisau bedah" tak kasat mata penghancur tumor.',
      connection: 'Di simulasi, setiap teknologi yang dipilih langsung menampilkan mekanisme interaksinya dengan materi (antena, makanan/pesawat, remote, tulang, atau sel kanker).',
    },
    concepts: [
      {
        heading: '1. Komunikasi & Navigasi (Radio, Mikro, Cahaya Tampak)',
        body: 'Gelombang Radio (AM/FM) digunakan untuk siaran dan komunikasi jarak jauh—gelombang pendek dipantulkan lapisan ionosfer sementara FM/TV menembusnya menuju satelit/tower. Gelombang Mikro dipakai pada Wi-Fi, komunikasi satelit, Radar pesawat/cuaca (mengukur jarak lewat s = c·Δt / 2), dan oven microwave (menggetarkan molekul air secara resonansi). Cahaya Tampak (laser) digunakan dalam kabel serat optik untuk internet berkecepatan tinggi melalui pemantulan sempurna.',
      },
      {
        heading: '2. Pencitraan, Sensor & Sterilisasi (IR & UV)',
        body: 'Inframerah (IR) dipancarkan oleh setiap benda hangat sehingga digunakan pada kamera termal (penglihatan malam), termometer tembak, dan remote TV. Ultraviolet (UV) membantu kulit mensintesis Vitamin D, dipakai lampu UV-C untuk mensterilkan air minum/ruang operasi, serta mendeteksi tinta pengaman pada uang kertas.',
      },
      {
        heading: '3. Medis & Industri Berat (Sinar-X & Sinar Gamma)',
        body: 'Sinar-X memiliki daya tembus sedang-tinggi: mudah melewati jaringan lunak tetapi diserap oleh tulang padat atau logam, sehingga dipakai pada foto Rontgen, CT-Scan, dan pemindai bagasi bandara. Sinar Gamma memiliki daya tembus dan energi tertinggi: dimanfaatkan dalam radioterapi (membunuh sel kanker secara terarah), sterilisasi alat bedah/makanan kemasan, dan mendeteksi keretakan pipa baja industri.',
      },
    ],
    formulas: [
      {
        name: 'Prinsip Pengukuran Jarak Radar (Gelombang Mikro)',
        expression: 's = (c · Δt) / 2',
        variables: [
          { symbol: 's', meaning: 'Jarak objek/pesawat/awan dari stasiun radar', unit: 'meter (m)' },
          { symbol: 'c', meaning: 'Cepat rambat gelombang radar = 3 × 10⁸', unit: 'm/s' },
          { symbol: 'Δt', meaning: 'Selang waktu dari pulsa dipancarkan sampai pantulannya kembali', unit: 'sekon (s)' },
        ],
        readingTip: 'Jangan lupa membagi 2 karena gelombang menempuh perjalanan pulang-pergi!',
      },
    ],
    simulationGuide: {
      intro: 'Pilih salah satu dari 7 aplikasi teknologi di panel kanan untuk menyaksikan animasi cara kerjanya sekaligus menyesuaikan dengan tantangan pita spektrum target.',
      visualLegend: [
        { element: 'Animasi Tiap Teknologi', meaning: 'Menampilkan interaksi khas: pemantulan, penyerapan tulang, sterilisasi UV, atau radioterapi.' },
        { element: 'Panel Pilihan 7 Teknologi', meaning: 'Memetakan nama aplikasi sehari-hari ke pita spektrum GEM yang sesuai.' },
      ],
      experiments: [
        {
          title: 'Misi 1: Menelusuri Perubahan Daya Tembus Spektrum',
          steps: 'Klik secara berurutan: Remote TV (IR) → Sterilisasi (UV) → Rontgen Tulang (Sinar-X) → Radioterapi (Gamma).',
          observe: 'Amati bagaimana aplikasi bergeser dari sekadar sinyal elektronik permukaan hingga menembus daging, tulang, dan menghancurkan inti sel kanker.',
          whyItHappens: 'Kenaikan frekuensi berarti energi foton E = hf meningkat tajam sehingga daya tembus dan efek ionisasinya meningkat.',
        },
        {
          title: 'Misi 2: Memahami Dua Fungsi Berbeda Gelombang Mikro',
          steps: 'Klik "Oven Microwave & Radar" lalu perhatikan deskripsi mekanismenya.',
          observe: 'Spektrum yang sama dipakai untuk dua hal berbeda: memanaskan molekul air (frekuensi ~2,45 GHz) dan memantul dari badan pesawat (Radar).',
          whyItHappens: 'Molekul polar air menyerap gelombang mikro pada frekuensi resonansi rotasinya, sementara logam pesawat memantulkannya.',
        },
      ],
    },
    misconceptions: [
      {
        myth: 'Remote TV menggunakan gelombang radio atau sinar-X untuk mengganti saluran.',
        truth: 'Remote TV konvensional menggunakan LED Inframerah (IR), itulah sebabnya harus diarahkan lurus ke sensor TV tanpa terhalang tembok.',
        explanation: 'Inframerah terhalang dinding padat, berbeda dengan gelombang radio Bluetooth/Wi-Fi.',
      },
    ],
    workedExamples: [
      {
        level: 'Dasar',
        title: 'Menghitung Jarak Pesawat pada Radar',
        question: 'Radar bandara memancarkan pulsa gelombang mikro ke sebuah pesawat dan menerima gema pantulannya setelah 4 × 10⁻⁴ sekon. Berapa jarak pesawat tersebut?',
        known: ['Δt = 4 × 10⁻⁴ s', 'c = 3 × 10⁸ m/s'],
        asked: 'Jarak pesawat (s)',
        steps: [
          's = (c · Δt) / 2',
          's = (3 × 10⁸ · 4 × 10⁻⁴) / 2 = (1,2 × 10⁵) / 2 = 6 × 10⁴ m = 60 km',
        ],
        answer: '60 km dari menara radar.',
      },
      {
        level: 'Analisis',
        title: 'Memilih Spektrum yang Tepat untuk Kasus Nyata',
        question: 'Seorang dokter ingin menghancurkan sel tumor otak tanpa pembedahan pisau, sedangkan teknisi bandara ingin mengecek isi koper logam tipis tanpa merusak barang. Spektrum apa yang dipakai masing-masing?',
        known: ['Radioterapi butuh energi dan daya tembus sangat tinggi terfokus', 'Pemindai bagasi butuh kontras penyerapan antara benda padat dan ringan'],
        asked: 'Jenis GEM yang tepat untuk kedua kasus',
        steps: [
          'Penghancuran tumor/sel kanker (Gamma Knife) memanfaatkan Sinar Gamma berenergi tertinggi.',
          'Pemindaian isi koper dan foto tulang memanfaatkan Sinar-X karena perbedaan serapan berdasarkan kerapatan atom.',
        ],
        answer: 'Sinar Gamma untuk radioterapi tumor; Sinar-X untuk pemindai bagasi.',
      },
    ],
    quickCheck: [
      {
        question: 'Spektrum gelombang elektromagnetik yang dimanfaatkan untuk memeriksa keaslian uang kertas dan mensterilkan peralatan medis dari bakteri adalah...',
        options: ['Inframerah', 'Gelombang Mikro', 'Ultraviolet', 'Gelombang Radio'],
        correctIndex: 2,
        explanation: 'Sinar Ultraviolet (UV) memicu fluoresensi tinta pengaman pada uang dan merusak DNA mikroorganisme untuk sterilisasi.',
      },
      {
        question: 'Pulsa radar dipancarkan ke sasaran berjarak 45 km. Berapakah selang waktu hingga sinyal pantul diterima kembali oleh radar?',
        options: ['1,5 × 10⁻⁴ s', '3 × 10⁻⁴ s', '6 × 10⁻⁴ s', '1,5 × 10⁻³ s'],
        correctIndex: 1,
        explanation: 'Pulang-pergi = 2 × 45 km = 90 km = 9 × 10⁴ m. Maka Δt = 2s / c = (9 × 10⁴) / (3 × 10⁸) = 3 × 10⁻⁴ s.',
      },
    ],
    summary: [
      'Radio/Mikro untuk komunikasi & radar (s = c·Δt/2); IR untuk sensor termal & remote; Tampak untuk serat optik.',
      'UV untuk sterilisasi & deteksi keaslian; Sinar-X untuk rontgen/pemindai; Gamma untuk radioterapi.',
      'Pemilihan spektrum selalu ditentukan oleh kombinasi panjang gelombang, energi foton, dan daya tembusnya.',
    ],
  },

  // =========================================================
  // BAB 6: SISTEM ELEKTRONIKA
  // =========================================================
  'semiconductor-basics': {
    simulationType: 'semiconductor-basics',
    chapter: 'Bab 6: Sistem Elektronika',
    title: 'Semikonduktor, Dioda, LED, Transistor & IC',
    tagline: 'Memahami bahan tipe-P/N, daerah deplesi sambungan P-N, bias maju/mundur dioda, serta peran transistor dan IC.',
    estimatedTime: '18 Menit Baca + 10 Menit Simulasi',
    bigIdea: 'Dengan menyisipkan sedikit atom pengotor (doping) ke dalam Silikon murni menjadi tipe-P dan tipe-N lalu menggabungkannya, lahir komponen cerdas seperti Dioda (katup arus satu arah), LED (pemancar cahaya), dan Transistor (sakelar/penguat elektronik dasar semua chip IC modern)!',
    learningObjectives: [
      'Membedakan konduktor, isolator, dan semikonduktor serta proses doping tipe-P (hole) dan tipe-N (elektron).',
      'Menjelaskan terbentuknya daerah deplesi pada sambungan P-N dan perbedaan bias maju vs bias mundur pada dioda.',
      'Mengidentifikasi fungsi dasar Dioda (penyearah), LED, Transistor (sakelar & penguat), dan Integrated Circuit (IC).',
    ],
    analogy: {
      title: 'Pintu Satu Arah di Supermarket',
      story: 'Kabel tembaga membiarkan arus lewat ke dua arah. Dioda bekerja seperti pintu putar satu arah di supermarket: jika kamu mendorong dari arah yang benar (Bias Maju), pintu terbuka lebar dan orang-orang mengalir lancar. Jika kamu mencoba mendorong dari sisi berlawanan (Bias Mundur), pintu langsung terkunci rapat (Daerah Deplesi melebar) sehingga tak ada yang bisa lewat!',
      connection: 'Di simulasi, sakelar "Bias Maju" membuang tembok deplesi sehingga elektron (merah) dan hole (biru) bertemu di tengah dan memancarkan foton cahaya LED; sakelar "Bias Mundur" menarik keduanya menjauh dan memperlebar tembok penahan.',
    },
    concepts: [
      {
        heading: '1. Semikonduktor Intrinsik & Doping (Tipe-P dan Tipe-N)',
        body: 'Silikon (Si) dan Germanium (Ge) memiliki 4 elektron valensi. Dalam keadaan murni, daya hantarnya sedang dan meningkat bila dipanaskan. Agar jauh lebih konduktif, dilakukan DOPING: (1) Tipe-N (Negatif) dibuat dengan menambahkan unsur golongan V (Fosfor/Arsen) yang punya 5 elektron valensi sehingga ada kelebihan ELEKTRON bebas; (2) Tipe-P (Positif) dibuat dengan menambahkan unsur golongan III (Boron/Galium) yang punya 3 elektron valensi sehingga muncul ruang kosong bermuatan positif bernama HOLE.',
      },
      {
        heading: '2. Sambungan P-N, Daerah Deplesi, dan Bias Dioda',
        body: 'Ketika tipe-P dan tipe-N ditempelkan, sebagian elektron di dekat batas menyeberang mengisi hole di sisi P. Terbentuklah zona netral kosong muatan bergerak di tengah yang disebut Daerah Deplesi (lapisan pengosongan) yang berfungsi seperti tembok pembatas. Jika diberi BIAS MAJU (+ baterai ke P, - ke N), muatan terdorong ke tengah sehingga daerah deplesi menyempit dan arus mengalir deras (LED menyala!). Jika diberi BIAS MUNDUR (- ke P, + ke N), muatan ditarik menjauh sehingga daerah deplesi melebar dan arus terblokir.',
        highlight: 'Karena hanya meloloskan satu arah, Dioda dimanfaatkan sebagai PENYEARAH (Rectifier) untuk mengubah listrik AC dari stopkontak menjadi DC di charger HP/laptop!',
      },
      {
        heading: '3. Dari Dioda ke LED, Transistor, dan IC',
        body: 'LED (Light Emitting Diode) adalah dioda khusus yang melepaskan energi rekombinasi elektron-hole dalam bentuk cahaya (bukan sekadar panas). Transistor (sambungan PNP atau NPN) memiliki 3 kaki (Basis, Kolektor, Emitor): arus kecil di kaki Basis mampu mengontrol atau menguatkan arus besar antara Kolektor dan Emitor—sehingga berfungsi sebagai PENGUAT sinyal dan SAKELAR supercepat (jutaan kali per detik). Jutaan hingga miliaran transistor ini kemudian dipadatkan di atas satu keping silikon kecil bernama IC (Integrated Circuit / Mikroprosesor).',
      },
    ],
    formulas: [
      {
        name: 'Kaidah Bias Dioda & Tegangan Potensial Penghalang',
        expression: 'Bias Maju: V_P > V_N (V > 0,7 V untuk Si → ON)   |   Bias Mundur: V_P < V_N (OFF)',
        variables: [
          { symbol: 'V_knee (Si)', meaning: 'Tegangan ambang minimum dioda silikon agar mulai menghantar', unit: '≈ 0,7 Volt' },
          { symbol: 'V_knee (Ge)', meaning: 'Tegangan ambang dioda germanium', unit: '≈ 0,3 Volt' },
        ],
        readingTip: 'Kaki Anoda (A) pada simbol dioda terhubung ke tipe-P (segitiga); Katoda (K) ke tipe-N (garis tegak). Arus mengalir dari A ke K hanya pada Bias Maju.',
      },
    ],
    simulationGuide: {
      intro: 'Simulasi memperlihatkan penampang mikroskopis sambungan P-N (Dioda LED) dengan hole biru di sisi kiri (P), elektron merah di sisi kanan (N), dan zona Daerah Deplesi di tengah.',
      visualLegend: [
        { element: 'Sisi Kiri Ungu (Tipe-P) & Bola Biru', meaning: 'Pembawa muatan mayoritas berupa Hole (+) yang bergerak ke arah sambungan saat bias maju.' },
        { element: 'Sisi Kanan Biru (Tipe-N) & Bola Merah', meaning: 'Pembawa muatan mayoritas berupa Elektron (-) bebas.' },
        { element: 'Zona Tengah (Daerah Deplesi)', meaning: 'Tembok penghalang: menyempit/hilang saat Bias Maju, melebar besar saat Bias Mundur.' },
        { element: 'Lingkaran Kuning Berpendar', meaning: 'Foton cahaya yang terpancar saat elektron dan hole berekombinasi pada LED.' },
      ],
      experiments: [
        {
          title: 'Misi 1: Mengamati Pemblokiran Arus pada Bias Mundur',
          steps: 'Pastikan tombol "Bias Mundur (- ke P, + ke N)" aktif dan perhatikan gerakan bola merah/biru serta lebar zona tengah.',
          observe: 'Daerah Deplesi tampak lebar, hole tertarik ke kiri dan elektron tertarik ke kanan menjauhi sambungan. Tidak ada cahaya dan arus terhenti.',
          whyItHappens: 'Kutub baterai menarik pembawa muatan menjauhi batas sambungan sehingga penghalang makin tebal.',
        },
        {
          title: 'Misi 2: Menyalakan LED dengan Bias Maju',
          steps: 'Klik tombol "Bias Maju (+ ke P, - ke N)".',
          observe: 'Daerah deplesi menyempit, elektron dan hole bergerak saling bertabrakan di sambungan tengah, lalu muncul pancaran foton kuning dan LED menyala!',
          whyItHappens: 'Dorongan baterai melampaui potensial penghalang sehingga arus mengalir dan rekombinasi memancarkan cahaya.',
        },
      ],
    },
    misconceptions: [
      {
        myth: 'Semikonduktor tipe-N bermuatan listrik negatif secara keseluruhan dan tipe-P bermuatan positif.',
        truth: 'Secara keseluruhan kristal tipe-P maupun tipe-N tetap NETRAL secara listrik!',
        explanation: 'Atom pengotor membawa jumlah proton dan elektron yang seimbang—disebut tipe-N karena pembawa muatan BEBAS mayoritasnya elektron (-), bukan karena kelebihan muatan bersih.',
      },
    ],
    workedExamples: [
      {
        level: 'Dasar',
        title: 'Menentukan Kondisi Bias Dioda pada Rangkaian',
        question: 'Sebuah dioda Silikon terpasang dengan kaki Anoda (P) di potensial +5 V dan kaki Katoda (N) di potensial +1 V melalui resistor 430 Ω. Apakah dioda menyala, dan berapa arusnya (V_dioda = 0,7 V)?',
        known: ['V_Anoda = +5 V', 'V_Katoda = +1 V', 'V_knee = 0,7 V', 'R = 430 Ω'],
        asked: 'Status dioda dan kuat arus I',
        steps: [
          'Cek beda tegangan maju: V_AK = 5 - 1 = 4 V > 0,7 V → Dioda BIAS MAJU (ON)!',
          'Tegangan pada resistor: V_R = 4 - 0,7 = 3,3 V',
          'I = V_R / R = 3,3 / 430 ≈ 0,0077 A = 7,7 mA',
        ],
        answer: 'Dioda dalam kondisi Bias Maju (ON) dengan arus 7,7 mA.',
      },
      {
        level: 'Analisis',
        title: 'Mengapa Dioda Bisa Mengubah AC Menjadi DC?',
        question: 'Jika sumber AC 50 Hz masuk ke satu buah dioda yang terhubung ke resistor beban, seperti apa bentuk arus yang melewati resistor?',
        known: ['Sumber AC berganti-ganti arah (+) dan (-) setiap setengah siklus'],
        asked: 'Bentuk gelombang keluaran penyearah setengah gelombang',
        steps: [
          'Pada setengah siklus positif, dioda mengalami Bias Maju → arus lolos ke resistor.',
          'Pada setengah siklus negatif, dioda mengalami Bias Mundur → arus diblokir (0 A).',
          'Hasilnya arus hanya mengalir satu arah (DC berdenyut/half-wave rectifier).',
        ],
        answer: 'Arus menjadi satu arah (DC berdenyut) karena bagian negatif gelombang AC dipotong oleh dioda.',
      },
    ],
    quickCheck: [
      {
        question: 'Untuk membuat semikonduktor tipe-P dari silikon murni (valensi 4), atom pengotor yang ditambahkan harus memiliki elektron valensi...',
        options: ['3 (seperti Boron)', '4 (seperti Karbon)', '5 (seperti Fosfor)', '6 (seperti Belerang)'],
        correctIndex: 0,
        explanation: 'Atom bervalensi 3 (akseptor) kekurangan 1 elektron ikatan kovalen, sehingga membentuk hole bermuatan positif (tipe-P).',
      },
      {
        question: 'Komponen elektronika yang berfungsi sebagai sakelar elektronik dan penguat sinyal sehingga menjadi komponen dasar pembentuk chip IC adalah...',
        options: ['Resistor', 'Kapasitor', 'Transistor', 'Induktor'],
        correctIndex: 2,
        explanation: 'Transistor mengontrol arus besar dengan arus/tegangan kecil sehingga dapat bekerja sebagai penguat sekaligus sakelar digital 0/1 dalam IC.',
      },
    ],
    summary: [
      'Doping menghasilkan semikonduktor Tipe-N (dominan elektron) dan Tipe-P (dominan hole).',
      'Dioda hanya menghantar saat Bias Maju (+ ke P, - ke N) dan memblokir arus saat Bias Mundur karena pelebaran daerah deplesi.',
      'Transistor berfungsi sebagai penguat sinyal & sakelar biner, dan jutaan transistor disatukan dalam IC.',
    ],
  },

  'logic-gates': {
    simulationType: 'logic-gates',
    chapter: 'Bab 6: Sistem Elektronika',
    title: 'Gerbang Logika & Aljabar Boolean',
    tagline: 'Menguasai tabel kebenaran AND, OR, NOT, serta merangkai logika biner 0 dan 1 pada sistem digital.',
    estimatedTime: '16 Menit Baca + 10 Menit Simulasi',
    bigIdea: 'Seluruh kecerdasan komputer, ponsel, hingga mikrokontroler dibangun dari sinyal biner sederhana—0 (Mati/LOW) dan 1 (Nyala/HIGH)—yang diolah oleh tiga gerbang logika dasar: AND, OR, dan NOT!',
    learningObjectives: [
      'Menafsirkan logika biner 0 (LOW) dan 1 (HIGH) beserta simbol standar gerbang logika.',
      'Menyusun dan membaca tabel kebenaran untuk gerbang AND, OR, NOT, serta turunannya (NAND, NOR, XOR).',
      'Mengevaluasi output rangkaian kombinasi gerbang logika bertingkat dari input A, B, dan C.',
    ],
    analogy: {
      title: 'Sakelar Lampu Seri (AND) vs Paralel (OR) & Pembalik (NOT)',
      story: 'Bayangkan dua sakelar listrik yang dihubungkan ke satu lampu. Jika dipasang berurutan (AND), lampu hanya menyala jika sakelar A DAN B sama-sama ditekan. Jika dipasang berdampingan paralel (OR), cukup menekan sakelar A ATAU B (atau keduanya), lampu langsung menyala! Sedangkan NOT seperti sakelar pintu kulkas: saat pintu tertutup (input 1), lampu dalam kulkas mati (output 0); saat pintu dibuka (input 0), lampu menyala (output 1)!',
      connection: 'Simulasi memadukan ketiganya: kabel hijau terang menandakan sinyal 1 (HIGH) dan kabel abu-abu gelap menandakan sinyal 0 (LOW).',
    },
    concepts: [
      {
        heading: '1. Tiga Gerbang Dasar: AND, OR, dan NOT',
        body: '(1) Gerbang AND (Y = A · B): Output bernilai 1 HANYA JIKA semua input bernilai 1. (2) Gerbang OR (Y = A + B): Output bernilai 1 jika MINIMAL SALAH SATU input bernilai 1 (hanya 0 jika semua input 0). (3) Gerbang NOT / Inverter (Y = Ā): Memiliki 1 input dan membalik nilainya (0 → 1, 1 → 0).',
      },
      {
        heading: '2. Gerbang Turunan Penting (NAND, NOR, XOR)',
        body: 'Dengan menambahkan lingkaran kecil (NOT) di output, lahir NAND (kebalikan AND: hanya 0 jika semua input 1) dan NOR (kebalikan OR: hanya 1 jika semua input 0). NAND dan NOR disebut "gerbang universal" karena gerbang apa pun bisa dibangun hanya dari NAND saja atau NOR saja! Ada juga XOR (Exclusive-OR) yang bernilai 1 hanya jika kedua inputnya BERBEDA (0 dan 1, atau 1 dan 0).',
        highlight: 'Cara cepat membaca rangkaian bertingkat: hitung output gerbang di tahap paling kiri terlebih dahulu, lalu bawa hasilnya ke input gerbang berikutnya!',
      },
    ],
    formulas: [
      {
        name: 'Ekspresi Aljabar Boolean Dasar',
        expression: 'AND: Y = A · B   |   OR: Y = A + B   |   NOT: Y = Ā',
        variables: [
          { symbol: 'A, B', meaning: 'Sinyal input biner (0 = LOW / 0 V, 1 = HIGH / +5 V)', unit: 'bit (0 atau 1)' },
          { symbol: 'Y', meaning: 'Sinyal output hasil operasi logika', unit: 'bit (0 atau 1)' },
        ],
        readingTip: 'Tanda "+" pada Aljabar Boolean berarti logika OR (1 + 1 = 1), bukan penjumlahan aritmetika biasa!',
      },
    ],
    simulationGuide: {
      intro: 'Simulasi menampilkan rangkaian kombinasi 3 input: (A AND B) masuk ke X, lalu (NOT C) masuk ke Y, dan akhirnya (X OR Y) menyalakan Lampu Output Z!',
      visualLegend: [
        { element: 'Kabel Hijau Menyala', meaning: 'Sinyal biner 1 (HIGH / bertegangan).' },
        { element: 'Kabel Abu-Abu Gelap', meaning: 'Sinyal biner 0 (LOW / 0 Volt).' },
        { element: 'Lingkaran Kecil di Ujung NOT', meaning: 'Tanda inversi (pembalik sinyal 0 ↔ 1).' },
      ],
      experiments: [
        {
          title: 'Misi 1: Menyalakan Lampu Melalui Jalur NOT (Input C)',
          steps: 'Biarkan A = 0 dan B = 0 (sehingga A AND B = 0). Ubah Input C dari 1 menjadi 0.',
          observe: 'Kabel setelah gerbang NOT langsung menyala hijau (Y = 1), masuk ke gerbang OR, dan menyalakan lampu Z = 1!',
          whyItHappens: 'Gerbang NOT membalik C = 0 menjadi 1. Karena gerbang akhir adalah OR, satu masukan bernilai 1 sudah cukup menyalakan lampu.',
        },
        {
          title: 'Misi 2: Menyalakan Lampu Melalui Jalur AND (Input A & B)',
          steps: 'Kembalikan C = 1 (sehingga jalur bawah Y = 0). Coba ubah A = 1, B = 0, lalu ubah B = 1.',
          observe: 'Saat A = 1 dan B = 0, lampu tetap mati. Begitu A = 1 DAN B = 1 secara bersamaan, jalur atas menyala dan lampu Z = 1!',
          whyItHappens: 'Gerbang AND mensyaratkan kedua input (A dan B) bernilai 1 secara bersamaan.',
        },
      ],
    },
    misconceptions: [
      {
        myth: 'Dalam logika Boolean, 1 + 1 = 2 atau 10.',
        truth: 'Dalam gerbang OR, operasi "+" bermakna logika: 1 OR 1 = 1 (tetap HIGH).',
        explanation: 'Logika biner hanya mengenal dua keadaan tegangan (HIGH = 1, LOW = 0), berbeda dari penjumlahan bilangan desimal atau biner aritmetika.',
      },
    ],
    workedExamples: [
      {
        level: 'Dasar',
        title: 'Mengevaluasi Rangkaian Kombinasi Gerbang',
        question: 'Sebuah rangkaian memiliki persamaan output Z = (A AND B) OR (NOT C). Tentukan output Z jika A = 1, B = 0, dan C = 1!',
        known: ['A = 1', 'B = 0', 'C = 1'],
        asked: 'Nilai Z',
        steps: [
          'Hitung X = A AND B = 1 AND 0 = 0',
          'Hitung Y = NOT C = NOT 1 = 0',
          'Hitung Z = X OR Y = 0 OR 0 = 0',
        ],
        answer: 'Z = 0 (Lampu Mati).',
      },
      {
        level: 'Analisis',
        title: 'Membuat Kondisi Output Bernilai 0 pada Gerbang OR',
        question: 'Pada rangkaian Z = (A AND B) OR (NOT C) seperti di simulasi, ada berapa banyak kombinasi (A, B, C) dari total 8 kemungkinan yang membuat lampu MATI (Z = 0)?',
        known: ['Z = X OR Y = 0 hanya jika X = 0 DAN Y = 0 sekaligus'],
        asked: 'Kombinasi (A, B, C) agar Z = 0',
        steps: [
          'Agar Y = NOT C bernilai 0, maka wajib C = 1.',
          'Agar X = A AND B bernilai 0, (A, B) bisa bernilai (0,0), (0,1), atau (1,0) — ada 3 kemungkinan.',
          'Jadi ada 3 kombinasi yang menghasilkan Z = 0: (0,0,1), (0,1,1), dan (1,0,1).',
        ],
        answer: 'Ada 3 kombinasi yang membuat lampu mati, dan 5 kombinasi lainnya membuat lampu menyala.',
      },
    ],
    quickCheck: [
      {
        question: 'Jika input A = 1 dan B = 1 dimasukkan ke gerbang NAND, maka nilai outputnya adalah...',
        options: ['1', '0', '2', 'Tidak terdefinisi'],
        correctIndex: 1,
        explanation: 'NAND adalah kebalikan dari AND. Karena 1 AND 1 = 1, maka 1 NAND 1 = NOT(1) = 0.',
      },
      {
        question: 'Gerbang logika yang outputnya bernilai 1 HANYA ketika kedua inputnya memiliki nilai yang sama-sama 0 adalah...',
        options: ['AND', 'OR', 'NAND', 'NOR'],
        correctIndex: 3,
        explanation: '0 OR 0 = 0, sehingga 0 NOR 0 = NOT(0) = 1. Untuk kombinasi lain (0,1; 1,0; 1,1), NOR selalu menghasilkan 0.',
      },
    ],
    summary: [
      'AND bernilai 1 hanya jika semua input 1; OR bernilai 1 jika minimal satu input 1; NOT membalik nilai input.',
      'NAND dan NOR adalah inversi dari AND dan OR.',
      'Rangkaian logika kompleks selalu dievaluasi bertahap dari sisi input ke arah output.',
    ],
  },
};
