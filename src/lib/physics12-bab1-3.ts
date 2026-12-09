import { Physics12TopicContent } from './physics12-types';

export const PHYSICS12_BAB_1_3: Record<string, Physics12TopicContent> = {
  // =========================================================
  // BAB 1: LISTRIK STATIS
  // =========================================================
  'coulomb-law': {
    simulationType: 'coulomb-law',
    chapter: 'Bab 1: Listrik Statis',
    title: 'Gaya Listrik & Hukum Coulomb',
    tagline: 'Memahami bagaimana dua muatan saling tarik-menarik atau tolak-menolak melalui jarak ruang.',
    estimatedTime: '15 Menit Baca + 10 Menit Simulasi',
    bigIdea: 'Muatan listrik tidak perlu bersentuhan untuk saling memengaruhi: makin besar muatannya makin kuat gayanya, tetapi makin jauh jaraknya gaya menyusut sangat cepat secara kuadrat terbalik (1/r²).',
    learningObjectives: [
      'Menjelaskan sifat interaksi muatan sejenis dan berlawanan jenis beserta hukum aksi-reaksinya.',
      'Menghitung besar gaya elektrostatis menggunakan Hukum Coulomb dan konstanta k.',
      'Menganalisis pengaruh perubahan muatan dan jarak terhadap gaya listrik dengan hukum kuadrat terbalik.',
      'Menentukan arah resultan gaya listrik pada muatan yang segaris maupun membentuk sudut.',
    ],
    analogy: {
      title: 'Dua Magnet Tak Kasatmata di Atas Meja',
      story: 'Bayangkan kamu memegang dua magnet di atas meja yang licin. Saat didekatkan hingga jaraknya tinggal setengah, dorongan atau tarikannya mendadak terasa jauh lebih kuat—bukan cuma 2 kali lipat, melainkan 4 kali lipat! Sebaliknya, jika dijauhkan 2 kali lipat, pengaruhnya langsung melemah hingga tinggal seperempatnya.',
      connection: 'Pada muatan listrik, perannya persis sama seperti kutub magnet, hanya saja pemicunya adalah muatan listrik (q₁ dan q₂), dan besarnya mengikuti hukum kuadrat terbalik 1/r².',
      illustration: {
        id: 'coulomb-analogy',
        title: 'Pengaruh Jarak terhadap Besar Gaya',
        caption: 'Saat jarak diperlebar dari r menjadi 2r, panjang panah gaya dan indikator kekuatan turun drastis menjadi ¼ (25%) dari kondisi awal.',
      },
    },
    concepts: [
      {
        heading: '1. Sifat Interaksi Muatan & Hukum Aksi–Reaksi',
        body: 'Di alam terdapat dua jenis muatan listrik: positif (+) dan negatif (-), serta benda netral (0). Muatan yang sejenis (+ dengan +, atau - dengan -) akan saling tolak-menolak, sedangkan muatan yang berlawanan jenis (+ dengan -) akan saling tarik-menarik. Uniknya, gaya yang dialami q₁ akibat q₂ (F₁₂) selalu sama besar dan berlawanan arah dengan gaya yang dialami q₂ akibat q₁ (F₂₁), meski ukuran muatan keduanya berbeda jauh!',
        highlight: 'Jika q₁ = +1 μC dan q₂ = -3 μC, keduanya tetap mengalami besar gaya F yang sama persis, hanya arah panahnya berlawanan.',
        illustration: {
          id: 'coulomb-action-reaction',
          title: 'Arah Gaya Interaksi & Kesamaan Aksi–Reaksi',
          caption: 'Muatan sejenis saling mendorong keluar, muatan berlawanan saling menarik ke dalam. Meski besar muatan berbeda (+1 vs -3), panjang vektor gaya F₁₂ dan F₂₁ tetap identik.',
        },
      },
      {
        heading: '2. Hukum Kuadrat Terbalik (1/r²)',
        body: 'Charles-Augustin de Coulomb menemukan bahwa gaya listrik berbanding lurus dengan hasil kali besar kedua muatan (|q₁ · q₂|) dan berbanding terbalik dengan kuadrat jaraknya (r²). Ini berarti jarak memiliki dampak yang jauh lebih sensitif dibanding muatan: menggandakan jarak (r → 2r) membuat gaya turun menjadi 1/2² = 1/4 kali semula; memperpendek jarak menjadi setengahnya (r → ½r) membuat gaya melonjak 4 kali lipat.',
        illustration: {
          id: 'coulomb-inverse-square',
          title: 'Kurva Hukum Kuadrat Terbalik (1/r²)',
          caption: 'Perhatikan bagaimana kurva 1/r² (merah) turun jauh lebih tajam dibanding penurunan 1/r biasa (garis putus-putus): di jarak 2r gaya sudah tinggal ¼ F₀.',
        },
      },
      {
        heading: '3. Gaya Listrik sebagai Besaran Vektor (Superposisi)',
        body: 'Karena gaya memiliki besar dan arah, tanda (+) dan (-) pada rumus Coulomb hanya digunakan saat menggambar arah panah gaya—bukan dimasukkan mentah-mentah ke perhitungan besar gaya. Jika ada tiga muatan atau lebih, gaya total pada satu muatan adalah jumlah vektor dari gaya tiap pasangan: searah dijumlahkan, berlawanan dikurangkan, dan yang membentuk sudut θ dihitung dengan aturan kosinus F = √(F₁² + F₂² + 2F₁F₂ cos θ).',
        highlight: 'Selalu gambar dulu arah panah gaya pada muatan yang ditinjau sebelum menghitung resultannya.',
        illustration: {
          id: 'coulomb-superposition',
          title: 'Resultan Vektor Gaya Listrik (Segaris & Sudut θ)',
          caption: 'Kiri: gaya searah pada muatan uji q₂ dijumlahkan langsung. Kanan: jika membentuk sudut θ, resultan dicari menggunakan metode jajaran genjang.',
        },
      },
      {
        heading: '4. Pengaruh Medium (Konstanta Dielektrik εᵣ)',
        body: 'Dalam ruang hampa/udara, konstanta Coulomb bernilai k = 1/(4πε₀) ≈ 8,99 × 10⁹ N·m²/C² (sering dibulatkan 9 × 10⁹). Jika muatan berada di dalam medium penyekat (dielektrik seperti air atau minyak dengan permitivitas relatif εᵣ > 1), gaya listriknya melemah menjadi F_medium = F_udara / εᵣ karena molekul medium ikut terpolarisasi menahan tarikan/tolakan.',
        illustration: {
          id: 'coulomb-medium',
          title: 'Vakum/Udara vs Medium Dielektrik',
          caption: 'Molekul dipol pada medium dielektrik ikut berorientasi menahan interaksi antara q₁ dan q₂, sehingga gaya efektif melemah menjadi F_udara / εᵣ.',
        },
      },
    ],
    formulas: [
      {
        name: 'Hukum Coulomb (Vakum/Udara)',
        expression: 'F = k · (|q₁ · q₂|) / r²',
        variables: [
          { symbol: 'F', meaning: 'Besar gaya listrik (Coulomb)', unit: 'Newton (N)' },
          { symbol: 'k', meaning: 'Konstanta Coulomb = 1/(4πε₀) ≈ 9 × 10⁹', unit: 'N·m²/C²' },
          { symbol: 'q₁, q₂', meaning: 'Besar muatan partikel 1 dan 2 (1 μC = 10⁻⁶ C)', unit: 'Coulomb (C)' },
          { symbol: 'r', meaning: 'Jarak pisah antara pusat kedua muatan', unit: 'meter (m)' },
        ],
        readingTip: 'Pembilang (q₁·q₂) memperbesar gaya secara linear; penyebut (r²) memperkecil gaya secara kuadratik.',
      },
      {
        name: 'Resultan Dua Gaya Membentuk Sudut θ',
        expression: 'F_total = √(F₁² + F₂² + 2·F₁·F₂·cos θ)',
        variables: [
          { symbol: 'F₁, F₂', meaning: 'Besar masing-masing gaya komponen', unit: 'Newton (N)' },
          { symbol: 'θ', meaning: 'Sudut apit antara vektor F₁ dan F₂', unit: 'derajat (°)' },
        ],
        readingTip: 'Jika θ = 0° (searah): F₁ + F₂; jika θ = 180° (berlawanan): |F₁ - F₂|; jika θ = 90° (tegak lurus): √(F₁² + F₂²).',
      },
    ],
    simulationGuide: {
      intro: 'Simulasi menampilkan gaya relatif F ∝ (q₁ · q₂) / r² agar kamu bisa melihat pola perubahan panjang dan arah panah gaya secara langsung tanpa terganggu pangkat 10⁹.',
      visualLegend: [
        { element: 'Bola Merah (+)', meaning: 'Partikel bermuatan positif; ukurannya membesar seiring nilai |q|.' },
        { element: 'Bola Biru (-)', meaning: 'Partikel bermuatan negatif.' },
        { element: 'Bola Abu-abu (0)', meaning: 'Partikel netral sehingga tidak menimbulkan gaya Coulomb.' },
        { element: 'Panah Merah (F₁₂ dan F₂₁)', meaning: 'Vektor gaya listrik aksi-reaksi: mengarah saling mendekat saat tarik-menarik, saling menjauh saat tolak-menolak.' },
      ],
      experiments: [
        {
          title: 'Misi 1: Menguji Efek Hukum Kuadrat Terbalik',
          steps: 'Atur q₁ = +2, q₂ = -2, dan r = 1. Catat nilai Gaya Relatif (F), lalu geser r menjadi 2 dan 4.',
          observe: 'Pada r = 1, F = -4,00; pada r = 2, F = -1,00; pada r = 4, F = -0,25.',
          whyItHappens: 'Menggandakan jarak 2 kali membuat penyebut r² menjadi 4 kali lebih besar, sehingga gaya menyusut menjadi seperempatnya.',
        },
        {
          title: 'Misi 2: Membuktikan Kesamaan Besar Aksi–Reaksi',
          steps: 'Atur q₁ = +3 (besar) dan q₂ = +1 (kecil) pada r = 2.',
          observe: 'Lingkaran q₁ lebih besar dari q₂, tetapi panjang panah F pada q₁ dan q₂ sama persis dan saling menjauh.',
          whyItHappens: 'Sesuai Hukum III Newton, gaya listrik bergantung pada hasil kali q₁·q₂ yang simetris bagi kedua partikel.',
        },
        {
          title: 'Misi 3: Mengubah Jenis Interaksi Tanpa Mengubah Besar Gaya',
          steps: 'Dari q₁ = +2, q₂ = +2, r = 2 (F = +1,00), ubah q₂ menjadi -2.',
          observe: 'Nilai mutlak gaya tetap 1,00, tetapi tanda berubah negatif dan panah F langsung berbalik saling menuju.',
          whyItHappens: 'Tanda (+/-) pada hasil perhitungan menandakan sifat interaksi: (+) tolak-menolak, (-) tarik-menarik.',
        },
      ],
    },
    misconceptions: [
      {
        myth: 'Muatan yang lebih besar selalu mendorong muatan yang lebih kecil dengan gaya yang lebih besar.',
        truth: 'Keduanya selalu mengalami besar gaya listrik yang sama persis.',
        explanation: 'Muatan yang lebih kecil memang bisa terpental lebih cepat jika massanya lebih kecil (a = F/m), tetapi besar gaya Coulomb F yang bekerja pada keduanya tetap identik.',
      },
      {
        myth: 'Saat jarak dijadikan 2 kali lipat, gaya listrik berkurang setengahnya.',
        truth: 'Gaya listrik berkurang menjadi seperempatnya (1/4), karena berbanding terbalik dengan r² (bukan r).',
        explanation: 'Hukum Coulomb berbentuk 1/r² (kuadrat terbalik), bukan 1/r (linear terbalik) maupun eksponensial.',
      },
    ],
    workedExamples: [
      {
        level: 'Dasar',
        title: 'Menghitung Gaya Coulomb Dua Muatan Titik',
        question: 'Dua muatan q₁ = +4 μC dan q₂ = -6 μC terpisah sejauh 3 cm di udara (k = 9 × 10⁹ N·m²/C²). Tentukan besar dan jenis gaya listrik di antara keduanya.',
        known: ['q₁ = 4 μC = 4 × 10⁻⁶ C', 'q₂ = 6 μC = 6 × 10⁻⁶ C (tanda - menunjukkan tarik-menarik)', 'r = 3 cm = 3 × 10⁻² m', 'k = 9 × 10⁹ N·m²/C²'],
        asked: 'Besar gaya F dan sifat interaksinya',
        steps: [
          'Masukkan ke rumus F = k · |q₁ · q₂| / r²',
          'r² = (3 × 10⁻²)² = 9 × 10⁻⁴ m²',
          'F = (9 × 10⁹) · (4 × 10⁻⁶ · 6 × 10⁻⁶) / (9 × 10⁻⁴)',
          'F = (9 × 10⁹ · 24 × 10⁻¹²) / (9 × 10⁻⁴) = 24 × 10⁻¹ = 240 N',
        ],
        answer: 'F = 240 N (Tarik-menarik, karena kedua muatan berlawanan tanda).',
        illustration: {
          id: 'coulomb-example-1',
          title: 'Sketsa Interaksi Contoh Soal 1',
          caption: 'Karena q₁ positif dan q₂ negatif, vektor gaya pada keduanya saling tarik-menarik dengan besar sama (240 N).',
        },
      },
      {
        level: 'Analisis',
        title: 'Resultan Gaya pada Tiga Muatan Segaris',
        question: 'Muatan q₁ = +2 μC di x = 0 cm, q₂ = +4 μC di x = 20 cm, dan q₃ = -8 μC di x = 60 cm. Tentukan besar dan arah gaya total pada q₂!',
        known: ['r₁₂ = 20 cm = 0,2 m', 'r₂₃ = 60 - 20 = 40 cm = 0,4 m', 'k = 9 × 10⁹ N·m²/C²'],
        asked: 'Gaya resultan pada muatan q₂ (F₂)',
        steps: [
          'Analisis arah pada q₂ (+): ditolak q₁ (+) ke KANAN (F₂₁), dan ditarik q₃ (-) ke KANAN (F₂₃). Jadi keduanya searah ke kanan!',
          'Hitung F₂₁ = (9×10⁹)(2×10⁻⁶)(4×10⁻⁶) / (0,2)² = 0,072 / 0,04 = 1,8 N (ke kanan)',
          'Hitung F₂₃ = (9×10⁹)(4×10⁻⁶)(8×10⁻⁶) / (0,4)² = 0,288 / 0,16 = 1,8 N (ke kanan)',
          'Karena searah: F₂ = F₂₁ + F₂₃ = 1,8 + 1,8 = 3,6 N',
        ],
        answer: '3,6 N ke arah kanan (menuju q₃).',
        illustration: {
          id: 'coulomb-example-2',
          title: 'Diagram Vektor Gaya pada q₂',
          caption: 'Kedua gaya pada q₂ (tolakan dari q₁ dan tarikan dari q₃) sama-sama mengarah ke kanan sehingga langsung dijumlahkan menjadi 3,6 N.',
        },
      },
    ],
    quickCheck: [
      {
        question: 'Dua muatan terpisah pada jarak r mengalami gaya tolak 36 N. Jika jarak keduanya diperbesar menjadi 3r tanpa mengubah muatan, gaya tolaknya menjadi...',
        options: ['12 N', '9 N', '4 N', '108 N'],
        correctIndex: 2,
        explanation: 'Karena F ∝ 1/r², jarak menjadi 3× lipat membuat gaya menjadi 1/3² = 1/9 kali semula: 36 N / 9 = 4 N.',
      },
      {
        question: 'Partikel A bermuatan +1 μC dan partikel B bermuatan +5 μC. Perbandingan besar gaya yang dialami A terhadap B adalah...',
        options: ['1 : 5', '5 : 1', '1 : 25', '1 : 1'],
        correctIndex: 3,
        explanation: 'Berdasarkan Hukum III Newton dan sifat simetris q₁·q₂ dalam Hukum Coulomb, besar gaya pada kedua muatan selalu sama (1 : 1).',
      },
    ],
    summary: [
      'Muatan sejenis tolak-menolak, muatan berlawanan jenis tarik-menarik dengan besar gaya aksi-reaksi yang selalu sama.',
      'Gaya Coulomb F = k·|q₁·q₂|/r² sangat sensitif terhadap jarak karena mengikuti hukum kuadrat terbalik (1/r²).',
      'Saat menghitung lebih dari 2 muatan, tentukan arah vektor tiap gaya dulu sebelum dijumlahkan atau dikurangkan.',
    ],
  },

  'electric-field': {
    simulationType: 'electric-field',
    chapter: 'Bab 1: Listrik Statis',
    title: 'Medan Listrik & Kapasitor Keping Sejajar',
    tagline: 'Mengenali "aura gaya" di sekitar muatan listrik serta medan homogen di dalam kapasitor.',
    estimatedTime: '18 Menit Baca + 10 Menit Simulasi',
    bigIdea: 'Medan listrik adalah ruang pengaruh di sekitar muatan sumber Q: tanpa harus ada muatan lain yang masuk, ruang tersebut sudah siap memberi gaya jika ada muatan uji positif (+1 C) diletakkan di titik itu.',
    learningObjectives: [
      'Membedakan muatan sumber (Q) dan titik/muatan uji (q) dalam mendefinisikan kuat medan listrik E = F/q.',
      'Menentukan arah garis medan listrik di sekitar muatan positif, negatif, dan di antara dua keping sejajar.',
      'Menghitung kuat medan listrik E dari muatan titik maupun di antara keping sejajar kapasitor.',
      'Menghubungkan kapasitansi keping sejajar C = ε₀A/d dengan luas keping, jarak keping, dan bahan dielektrik.',
    ],
    analogy: {
      title: 'Aroma Kopi di Ruangan & Terowongan Angin',
      story: 'Bayangkan secangkir kopi panas di sudut kamar. Sekalipun belum ada orang yang mencium, udara di sekitarnya sudah membawa aroma kopi—makin dekat ke cangkir makin menyengat, makin jauh makin tipis. Sedangkan di antara dua keping sejajar kapasitor, medannya mirip terowongan angin lurus yang kekuatannya merata di setiap titik bagian dalam.',
      connection: 'Kopi adalah Muatan Sumber (Q), kekuatan aroma di suatu posisi adalah Kuat Medan Listrik (E), dan hidungmu yang mencium aroma adalah Muatan Uji (q).',
    },
    concepts: [
      {
        heading: '1. Definisi Kuat Medan Listrik (E)',
        body: 'Kuat medan listrik di sebuah titik P didefinisikan sebagai gaya listrik per satuan muatan uji positif yang diletakkan di titik itu (E = F / q_uji). Karena q_uji saling menghilangkan saat disubstitusikan ke Hukum Coulomb, besar medan listrik E di titik P ternyata HANYA bergantung pada Muatan Sumber (Q) dan kuadrat jaraknya (r²), tidak bergantung pada besar muatan ujinya!',
        highlight: 'Secara konvensi internasional, arah medan listrik E selalu didefinisikan sebagai arah gaya yang dialami muatan uji POSITIF: menjauhi muatan sumber (+) dan menuju muatan sumber (-).',
      },
      {
        heading: '2. Garis-Garis Gaya Medan Listrik',
        body: 'Untuk memvisualisasikan medan listrik yang tak terlihat, Michael Faraday memperkenalkan konsep garis gaya listrik. Garis gaya keluar dari muatan positif dan masuk ke muatan negatif, serta TIDAK pernah saling berpotongan. Semakin rapat garis-garis gaya di suatu daerah, semakin kuat medan listrik di daerah tersebut.',
      },
      {
        heading: '3. Medan Homogen & Kapasitor Keping Sejajar',
        body: 'Jika dua pelat logam sejajar seluas A terpisah sejauh d diberi muatan berlawanan (+Q dan -Q) atau dihubungkan ke tegangan V, di antara kedua keping terbentuk medan listrik HOMOGEN (besar dan arahnya seragam di semua titik bagian dalam) sebesar E = σ/ε₀ = V/d. Susunan dua pelat sejajar inilah yang menjadi bentuk dasar Kapasitor Keping Sejajar.',
        highlight: 'Kapasitansi keping sejajar: C = κ · ε₀ · A / d. Memperbesar luas keping (A) atau menyisipkan dielektrik (κ > 1) memperbesar kapasitas, sedangkan menjauhkan jarak keping (d) justru memperkecil kapasitas.',
      },
      {
        heading: '4. Titik Nol Medan (E = 0)',
        body: 'Jika ada dua muatan sumber Q₁ dan Q₂, kita dapat mencari posisi di mana medan totalnya nol (E₁ = E₂ dan arahnya berlawanan). Jika Q₁ dan Q₂ sejenis, titik nol selalu berada DI ANTARA keduanya dan lebih dekat ke muatan yang lebih kecil. Jika berlawanan jenis, titik nol berada DI LUAR ruas penghubung, di sisi muatan yang nilainya lebih kecil.',
      },
    ],
    formulas: [
      {
        name: 'Kuat Medan Listrik Muatan Titik',
        expression: 'E = F / q = k · |Q| / r²',
        variables: [
          { symbol: 'E', meaning: 'Kuat medan listrik di titik uji', unit: 'N/C atau V/m' },
          { symbol: 'Q', meaning: 'Besar muatan sumber penghasil medan', unit: 'Coulomb (C)' },
          { symbol: 'r', meaning: 'Jarak titik uji ke muatan sumber', unit: 'meter (m)' },
        ],
        readingTip: 'Jika jarak r menjadi 2× lebih jauh, medan E melemah menjadi 1/4 kalinya.',
      },
      {
        name: 'Kapasitas & Medan Kapasitor Keping Sejajar',
        expression: 'C = κ · ε₀ · A / d   dan   E = V / d',
        variables: [
          { symbol: 'C', meaning: 'Kapasitas kapasitor keping sejajar', unit: 'Farad (F)' },
          { symbol: 'ε₀', meaning: 'Permitivitas vakum = 8,85 × 10⁻¹²', unit: 'C²/(N·m²)' },
          { symbol: 'κ', meaning: 'Konstanta dielektrik bahan penyekat (udara ≈ 1)', unit: 'tak bersatuan' },
          { symbol: 'A', meaning: 'Luas penampang tiap keping', unit: 'm²' },
          { symbol: 'd', meaning: 'Jarak pisah antar kedua keping', unit: 'meter (m)' },
          { symbol: 'V', meaning: 'Beda potensial antar keping', unit: 'Volt (V)' },
        ],
        readingTip: 'Kapasitor bisa menyimpan muatan lebih banyak (Q = C·V) jika kepingnya lebar (A besar), rapat (d kecil), dan diisi bahan dielektrik (κ besar).',
      },
    ],
    simulationGuide: {
      intro: 'Simulasi menunjukkan satu Muatan Sumber (Q) dan sebuah Titik Uji (P) berjarak r agar kamu bisa mengamati langsung bagaimana tanda Q menentukan arah vektor E dan bagaimana jarak r mengubah panjang panah kuning E.',
      visualLegend: [
        { element: 'Bola Merah (+) / Biru (-)', meaning: 'Muatan Sumber Q yang menciptakan medan listrik di sekelilingnya.' },
        { element: 'Garis Biru Putus-Putus Radial', meaning: 'Garis gaya medan listrik: memancar keluar jika Q > 0, mengarah masuk jika Q < 0.' },
        { element: 'Titik Kuning P', meaning: 'Titik uji pengamatan (selalu dianggap mewakili muatan uji +).' },
        { element: 'Panah Kuning E', meaning: 'Vektor kuat medan listrik yang dirasakan di Titik Uji P.' },
      ],
      experiments: [
        {
          title: 'Misi 1: Membalik Polaritas Muatan Sumber',
          steps: 'Atur r = 2, lalu geser Muatan Sumber Q dari +3 menjadi -3.',
          observe: 'Nilai besar E tetap 0,75, namun panah garis gaya dan panah kuning E langsung berbalik dari menjauhi menjadi menuju Q.',
          whyItHappens: 'Titik uji diasumsikan positif (+). Sumber (+) mendorong menjauh, sedangkan sumber (-) menarik masuk.',
        },
        {
          title: 'Misi 2: Menguji Pengaruh Jarak Titik Uji',
          steps: 'Tetapkan Q = +4. Bandingkan nilai E pada r = 1, r = 2, dan r = 4.',
          observe: 'Pada r = 1: E = 4,00; pada r = 2: E = 1,00; pada r = 4: E = 0,25.',
          whyItHappens: 'Semakin jauh dari sumber, garis gaya makin renggang menyebar ke ruang luas sehingga kerapatannya turun sebanding 1/r².',
        },
        {
          title: 'Misi 3: Kondisi Muatan Netral',
          steps: 'Geser Q tepat ke angka 0.',
          observe: 'Seluruh garis medan menghilang dan panah E di titik P lenyap (E = 0).',
          whyItHappens: 'Benda netral tidak menciptakan medan listrik neto di sekitarnya.',
        },
      ],
    },
    misconceptions: [
      {
        myth: 'Titik uji yang tidak bermuatan atau memiliki muatan berbeda mengubah nilai Kuat Medan Listrik E.',
        truth: 'Kuat medan E di titik P hanya ditentukan oleh Muatan Sumber Q dan jarak r, tidak bergantung pada ada atau tidaknya muatan uji.',
        explanation: 'Jika muatan uji q diperbesar 2 kali, gaya F memang ikut 2 kali lebih besar, sehingga rasio E = F/q tetap sama.',
      },
      {
        myth: 'Medan listrik di dalam kapasitor keping sejajar paling kuat di dekat keping positif dan melemah di tengah.',
        truth: 'Di bagian dalam antara dua keping sejajar yang luas, medan listriknya homogen (sama kuat di setiap titik).',
        explanation: 'Karena garis-garis gayanya sejajar dan berjarak sama rata, kuat medannya konstan E = V/d di mana pun posisi di antara kedua keping.',
      },
    ],
    workedExamples: [
      {
        level: 'Dasar',
        title: 'Kuat Medan Listrik dari Muatan Titik',
        question: 'Sebuah titik P berjarak 30 cm di sebelah kanan muatan Q = -5 μC. Tentukan besar dan arah kuat medan listrik di titik P! (k = 9 × 10⁹ N·m²/C²)',
        known: ['Q = 5 μC = 5 × 10⁻⁶ C (negatif)', 'r = 30 cm = 0,3 m = 3 × 10⁻¹ m', 'k = 9 × 10⁹ N·m²/C²'],
        asked: 'Besar dan arah kuat medan listrik E di titik P',
        steps: [
          'E = k · |Q| / r² = (9 × 10⁹) · (5 × 10⁻⁶) / (0,3)²',
          'E = (45 × 10³) / (9 × 10⁻²) = 5 × 10⁵ N/C',
          'Karena Q bermuatan negatif dan P berada di kanan Q, arah medan menuju ke Q (ke kiri).',
        ],
        answer: 'E = 5 × 10⁵ N/C ke arah kiri (menuju muatan Q).',
      },
      {
        level: 'Analisis',
        title: 'Kapasitor Keping Sejajar & Medan Homogen',
        question: 'Sebuah kapasitor keping sejajar memiliki luas tiap keping 200 cm² dan terpisah jarak 2 mm di udara (ε₀ = 8,85 × 10⁻¹² C²/N·m²). Jika dihubungkan ke sumber 100 V, hitung kapasitas C dan kuat medan E di antara keping!',
        known: ['A = 200 cm² = 2 × 10⁻² m²', 'd = 2 mm = 2 × 10⁻³ m', 'V = 100 V'],
        asked: 'Kapasitas C dan kuat medan homogen E',
        steps: [
          'C = ε₀ · A / d = (8,85 × 10⁻¹²) · (2 × 10⁻²) / (2 × 10⁻³)',
          'C = 8,85 × 10⁻¹¹ F = 88,5 pF',
          'E = V / d = 100 / (2 × 10⁻³) = 5 × 10⁴ V/m',
        ],
        answer: 'C = 88,5 pF dan kuat medan homogen E = 5 × 10⁴ V/m.',
      },
    ],
    quickCheck: [
      {
        question: 'Sebuah titik uji diletakkan di antara keping sejajar berjarak 4 mm yang memiliki beda potensial 200 V. Besar kuat medan listrik di titik tersebut adalah...',
        options: ['0,8 V/m', '50 V/m', '5 × 10⁴ V/m', '8 × 10⁴ V/m'],
        correctIndex: 2,
        explanation: 'Pada keping sejajar berlaku medan homogen E = V / d = 200 V / (4 × 10⁻³ m) = 50.000 V/m = 5 × 10⁴ V/m.',
      },
      {
        question: 'Jika jarak antar keping sebuah kapasitor keping sejajar yang terisolasi diperbesar menjadi 2 kali lipat, kapasitasnya (C) akan...',
        options: ['Menjadi 2 kali lipat', 'Menjadi 4 kali lipat', 'Menjadi setengahnya (½ C)', 'Tetap sama'],
        correctIndex: 2,
        explanation: 'Karena C = ε₀A/d berbanding terbalik dengan jarak d, memperbesar d 2× membuat C turun menjadi setengahnya.',
      },
    ],
    summary: [
      'Medan listrik selalu keluar dari muatan (+) dan masuk menuju muatan (-), dengan besar E = kQ/r² untuk muatan titik.',
      'Di antara keping sejajar kapasitor tercipta medan listrik homogen sebesar E = V/d.',
      'Kapasitansi keping sejajar ditentukan oleh geometri dan mediumnya: C = κ·ε₀·A/d.',
    ],
  },

  'capacitor-circuit': {
    simulationType: 'capacitor-circuit',
    chapter: 'Bab 1: Listrik Statis',
    title: 'Rangkaian Kapasitor (Seri & Paralel)',
    tagline: 'Mengatur kapasitas total rangkaian dengan menyusun kapasitor secara bercabang atau berderet.',
    estimatedTime: '15 Menit Baca + 10 Menit Simulasi',
    bigIdea: 'Berbeda dengan resistor, menyusun kapasitor secara PARALEL justru menambah kapasitas total (seperti menggabungkan dua ember), sedangkan menyusun SERI memperkecil kapasitas total karena jarak antar-keping efektifnya seolah melebar.',
    learningObjectives: [
      'Menghitung kapasitas pengganti (C_total) untuk rangkaian kapasitor seri, paralel, dan campuran.',
      'Membedakan besaran yang sama (muatan Q pada seri vs tegangan V pada paralel) dalam rangkaian kapasitor.',
      'Menentukan muatan dan beda potensial pada masing-masing kapasitor dalam rangkaian.',
    ],
    analogy: {
      title: 'Menggabungkan Tangki Air: Bersebelahan vs Bertingkat',
      story: 'Kapasitor mirip tangki penyimpan air (muatan). Jika dua tangki berkapasitas 3 L dan 3 L dipasang berdampingan (Paralel) di ketinggian yang sama, luas alas totalnya jadi dua kali lipat sehingga daya tampungnya langsung menjadi 6 L. Namun jika dipasang berderet (Seri), muatan hanya bergeser dari satu pelat ke pelat berikutnya dengan jumlah muatan sama, membagi tekanan (tegangan) baterai sehingga kapasitas totalnya lebih kecil dari tangki terkecil.',
      connection: 'Paralel → Luas pelat bertambah → C_total = C₁ + C₂. Seri → Jarak efektif bertambah → 1/C_total = 1/C₁ + 1/C₂.',
    },
    concepts: [
      {
        heading: '1. Kapasitor Seri: Muatan Sama, Tegangan Terbagi',
        body: 'Pada rangkaian seri, semua kapasitor tersambung berurutan pada satu jalur tanpa cabang. Ketika baterai mendorong muatan Q, setiap kapasitor menerima muatan yang SAMA BESAR (Q_total = Q₁ = Q₂), sementara tegangan baterai terbagi (V_total = V₁ + V₂). Akibatnya, kapasitas total dihitung dengan kebalikan: 1/C_s = 1/C₁ + 1/C₂, sehingga nilai C_s SELALU lebih kecil daripada kapasitor terkecil di rangkaian.',
        highlight: 'Pada susunan seri: Q₁ = Q₂ = Q_total, sedangkan V₁ : V₂ = (1/C₁) : (1/C₂) — kapasitor kecil kebagian tegangan lebih besar!',
      },
      {
        heading: '2. Kapasitor Paralel: Tegangan Sama, Muatan Terbagi',
        body: 'Pada rangkaian paralel, kedua ujung setiap kapasitor langsung terhubung ke kutub tegangan yang sama sehingga beda potensial tiap kapasitor SAMA BESAR (V_total = V₁ = V₂). Sementara total muatan yang ditampung adalah jumlah muatan masing-masing cabang (Q_total = Q₁ + Q₂). Karena Q = C·V, maka C_p = C₁ + C₂.',
        highlight: 'Ingat kebalikannya: Rumus Kapasitor Paralel (C₁ + C₂) mirip Resistor Seri, dan rumus Kapasitor Seri (1/C₁ + 1/C₂) mirip Resistor Paralel!',
      },
      {
        heading: '3. Rangkaian Gabungan (Seri–Paralel)',
        body: 'Untuk rangkaian campuran, selesaikan terlebih dahulu bagian yang murni paralel atau murni seri dari bagian paling dalam, lalu gabungkan bertahap hingga didapat satu C_ekivalen. Setelah itu, gunakan Q_total = C_ekivalen · V_sumber lalu urai kembali ke masing-masing cabang.',
      },
    ],
    formulas: [
      {
        name: 'Kapasitor Rangkaian Seri',
        expression: '1 / C_s = 1 / C₁ + 1 / C₂   (Q_s = Q₁ = Q₂)',
        variables: [
          { symbol: 'C_s', meaning: 'Kapasitas ekivalen susunan seri', unit: 'Farad (F) atau μF' },
          { symbol: 'Q', meaning: 'Muatan tersimpan pada tiap kapasitor (Q = C · V)', unit: 'Coulomb (C) atau μC' },
        ],
        readingTip: 'Untuk dua kapasitor seri berlaku rumus cepat: C_s = (C₁ × C₂) / (C₁ + C₂).',
      },
      {
        name: 'Kapasitor Rangkaian Paralel',
        expression: 'C_p = C₁ + C₂   (V_p = V₁ = V₂)',
        variables: [
          { symbol: 'C_p', meaning: 'Kapasitas ekivalen susunan paralel', unit: 'Farad (F) atau μF' },
          { symbol: 'V', meaning: 'Beda potensial pada tiap cabang', unit: 'Volt (V)' },
        ],
        readingTip: 'Susunan paralel selalu menghasilkan kapasitas yang lebih besar dari komponen terbesarnya.',
      },
    ],
    simulationGuide: {
      intro: 'Gunakan sakelar Seri/Paralel di panel kendali untuk melihat perubahan topologi kabel beserta kalkulasi real-time Kapasitas Total (C).',
      visualLegend: [
        { element: 'Dua Garis Putih Sejajar', meaning: 'Simbol kapasitor (dua pelat konduktor yang dipisahkan celah isolator).' },
        { element: 'Jalur Hijau Bercabang vs Lurus', meaning: 'Menunjukkan apakah arus pengisian terbagi dua cabang (Paralel) atau melewati satu jalur berurutan (Seri).' },
        { element: 'Lingkaran Kuning (V)', meaning: 'Sumber tegangan DC yang menyuplai beda potensial.' },
      ],
      experiments: [
        {
          title: 'Misi 1: Membandingkan Nilai C₁ = C₂ pada Seri vs Paralel',
          steps: 'Atur C₁ = 4 μF dan C₂ = 4 μF. Amati C total pada mode Seri lalu ubah sakelar ke mode Paralel.',
          observe: 'Saat Seri, C_total = 2,00 μF (setengahnya). Saat Paralel, C_total = 8,00 μF (dua kali lipatnya).',
          whyItHappens: 'Pada seri 1/4 + 1/4 = 2/4 → C = 2 μF; pada paralel 4 + 4 = 8 μF.',
        },
        {
          title: 'Misi 2: Membuktikan Batas Atas Rangkaian Seri',
          steps: 'Pilih mode Seri. Atur C₁ = 1 μF (kecil) dan naikkan C₂ hingga 10 μF (besar).',
          observe: 'Nilai C_total hanya 0,91 μF—tetap lebih kecil dari 1 μF!',
          whyItHappens: 'Kapasitor terkecil membatasi total muatan yang dapat bergeser dalam satu jalur seri.',
        },
      ],
    },
    misconceptions: [
      {
        myth: 'Rumus seri-paralel kapasitor sama persis dengan resistor (Seri dijumlah, Paralel pecahan).',
        truth: 'Kapasitor justru berkebalikan dengan resistor: Seri dihitung pecahan (1/C), sedangkan Paralel dijumlahkan langsung (C₁ + C₂).',
        explanation: 'Hambatan menghambat aliran (berderet makin berat), sedangkan kapasitor menampung muatan (berdampingan makin luas daya tampungnya).',
      },
    ],
    workedExamples: [
      {
        level: 'Dasar',
        title: 'Kapasitas Pengganti Seri dan Paralel',
        question: 'Dua kapasitor bernilai 6 μF dan 3 μF dirangkai dengan sumber tegangan 12 V. Hitung kapasitas total jika dirangkai (a) Paralel, dan (b) Seri!',
        known: ['C₁ = 6 μF', 'C₂ = 3 μF', 'V = 12 V'],
        asked: 'C_paralel dan C_seri',
        steps: [
          '(a) Paralel: C_p = C₁ + C₂ = 6 + 3 = 9 μF',
          '(b) Seri: 1/C_s = 1/6 + 1/3 = 1/6 + 2/6 = 3/6 → C_s = 6/3 = 2 μF',
        ],
        answer: 'Paralel = 9 μF; Seri = 2 μF.',
      },
      {
        level: 'Analisis',
        title: 'Menentukan Muatan & Tegangan Tiap Kapasitor pada Seri',
        question: 'Dari soal sebelumnya pada susunan SERI dengan sumber 12 V (C₁ = 6 μF, C₂ = 3 μF, C_s = 2 μF), berapakah muatan dan tegangan pada masing-masing kapasitor?',
        known: ['C_s = 2 μF', 'V_total = 12 V'],
        asked: 'Q₁, Q₂, V₁, V₂',
        steps: [
          'Muatan total: Q_total = C_s · V_total = 2 μF × 12 V = 24 μC',
          'Karena seri, Q₁ = Q₂ = Q_total = 24 μC',
          'Tegangan C₁: V₁ = Q₁ / C₁ = 24 μC / 6 μF = 4 V',
          'Tegangan C₂: V₂ = Q₂ / C₂ = 24 μC / 3 μF = 8 V (Cek: V₁ + V₂ = 4 + 8 = 12 V!)',
        ],
        answer: 'Q₁ = Q₂ = 24 μC; V₁ = 4 V; V₂ = 8 V.',
      },
    ],
    quickCheck: [
      {
        question: 'Tiga kapasitor identik masing-masing 6 μF dirangkai seri. Kapasitas penggantinya adalah...',
        options: ['18 μF', '9 μF', '3 μF', '2 μF'],
        correctIndex: 3,
        explanation: '1/C_s = 1/6 + 1/6 + 1/6 = 3/6, maka C_s = 6/3 = 2 μF.',
      },
      {
        question: 'Dua kapasitor C₁ = 2 μF dan C₂ = 4 μF dirangkai paralel pada baterai 10 V. Perbandingan tegangan V₁ : V₂ adalah...',
        options: ['1 : 2', '2 : 1', '1 : 1', '1 : 4'],
        correctIndex: 2,
        explanation: 'Pada rangkaian paralel, semua cabang terhubung ke potensial yang sama sehingga V₁ = V₂ = 10 V (perbandingan 1 : 1).',
      },
    ],
    summary: [
      'Susunan Seri: Q sama (Q₁ = Q₂), V terbagi, 1/C_s = 1/C₁ + 1/C₂ (hasil selalu lebih kecil dari C terkecil).',
      'Susunan Paralel: V sama (V₁ = V₂), Q terbagi, C_p = C₁ + C₂ (hasil makin besar).',
      'Rumus seri-paralel kapasitor berkebalikan dengan resistor.',
    ],
  },

  'capacitor-energy': {
    simulationType: 'capacitor-energy',
    chapter: 'Bab 1: Listrik Statis',
    title: 'Energi Tersimpan pada Kapasitor',
    tagline: 'Memahami bagaimana kapasitor menyimpan energi listrik dan mengapa V berpengaruh kuadratik.',
    estimatedTime: '15 Menit Baca + 10 Menit Simulasi',
    bigIdea: 'Kapasitor menyimpan energi bukan melalui reaksi kimia seperti baterai, melainkan dalam bentuk medan listrik antar-keping sebesar W = ½ C V²—artinya menggandakan tegangan akan melipatgandakan energi menjadi 4 kali lipat!',
    learningObjectives: [
      'Menurunkan dan menggunakan tiga bentuk rumus energi kapasitor (W = ½CV² = ½QV = Q²/2C).',
      'Menjelaskan mengapa ada faktor ½ pada rumus energi kapasitor (luas grafik V–Q).',
      'Menganalisis perubahan energi ketika kapasitor dirangkai seri/paralel dan ketika dielektrik disisipkan.',
    ],
    analogy: {
      title: 'Pegas yang Ditekan & Lampu Blitz Kamera',
      story: 'Menekan pegas semakin dalam butuh tenaga makin besar: dorongan pertama ringan, dorongan terakhir berat, sehingga energi totalnya ½ k x². Mengisi kapasitor pun sama: muatan pertama mudah masuk, muatan berikutnya harus melawan muatan yang sudah ada sehingga tegangan naik bertahap dari 0 ke V. Energi itu lalu dilepaskan seketika untuk menyalakan kilat kamera (flash) atau defibrilator jantung!',
      connection: 'Faktor ½ muncul karena tegangan rata-rata selama pengisian dari 0 hingga V adalah ½ V, bukan V penuh dari awal.',
    },
    concepts: [
      {
        heading: '1. Tiga Bentuk Rumus Energi Kapasitor',
        body: 'Karena Q = C · V, energi potensial listrik yang tersimpan dalam kapasitor dapat ditulis dalam tiga bentuk yang ekuivalen: (1) W = ½ C V² (paling praktis bila V tetap/diketahui), (2) W = ½ Q V, dan (3) W = Q² / (2C) (paling praktis bila kapasitor dilepas dari baterai sehingga Q tetap!).',
        highlight: 'Kunci analisis soal HOTS: Jika kapasitor MASIH terhubung ke baterai → V tetap (pakai ½CV²). Jika baterai SUDAH dilepas → Q tetap (pakai Q²/2C)!',
      },
      {
        heading: '2. Pengaruh Susunan Seri vs Paralel terhadap Energi',
        body: 'Pada tegangan sumber V yang sama, rangkaian paralel menghasilkan kapasitas total C_p yang jauh lebih besar dibanding seri (C_s). Karena W = ½ C_total V², susunan paralel mampu menyimpan energi jauh lebih besar. Itulah sebabnya bank kapasitor penyimpan energi besar (seperti pada blitz kamera atau audio mobil) sering disusun paralel atau menggunakan superkapasitor.',
      },
      {
        heading: '3. Menggabungkan Dua Kapasitor Bermuatan',
        body: 'Jika kapasitor C₁ bermuatan terhubung ke kapasitor C₂ yang kosong secara paralel, sebagian muatan berpindah hingga tegangan keduanya sama: V_gabungan = (Q₁ + Q₂) / (C₁ + C₂). Uniknya, total energi akhir selalu lebih kecil dari total energi awal karena sebagian energi berubah menjadi panas/percikan di kabel penghubung.',
      },
    ],
    formulas: [
      {
        name: 'Energi Potensial Listrik Kapasitor',
        expression: 'W = ½ · C · V² = ½ · Q · V = Q² / (2C)',
        variables: [
          { symbol: 'W', meaning: 'Energi tersimpan dalam medan listrik kapasitor (1 μJ = 10⁻⁶ J)', unit: 'Joule (J)' },
          { symbol: 'C', meaning: 'Kapasitas total kapasitor (1 μF = 10⁻⁶ F)', unit: 'Farad (F)' },
          { symbol: 'V', meaning: 'Beda potensial antar keping', unit: 'Volt (V)' },
          { symbol: 'Q', meaning: 'Muatan tersimpan', unit: 'Coulomb (C)' },
        ],
        readingTip: 'Karena V berpangkat 2, menaikkan tegangan 2× lipat menaikkan energi 4× lipat, jauh lebih efektif daripada menaikkan C 2× lipat.',
      },
    ],
    simulationGuide: {
      intro: 'Simulasi ini menambahkan pengatur Tegangan (V) di samping C₁, C₂, dan sakelar Seri/Paralel agar kamu bisa melihat langsung efek kuadratik V² terhadap energi W (dalam μJ).',
      visualLegend: [
        { element: 'Panel Tegangan (V)', meaning: 'Mengatur besar beda potensial dari baterai (1–12 V).' },
        { element: 'Kotak Hasil Energi (W)', meaning: 'Menampilkan energi tersimpan real-time dalam mikrojoule (μJ) via W = ½ C_total V².' },
      ],
      experiments: [
        {
          title: 'Misi 1: Efek Kuadratik Tegangan (V²)',
          steps: 'Pilih mode Paralel, set C₁ = 2 μF, C₂ = 2 μF (C_total = 4 μF). Ubah V dari 3 V ke 6 V.',
          observe: 'Pada V = 3 V, W = 18 μJ. Saat V digandakan ke 6 V, W melonjak menjadi 72 μJ (4× lipat!).',
          whyItHappens: 'Energi sebanding dengan V², sehingga faktor 2 pada V menghasilkan faktor 2² = 4 pada W.',
        },
        {
          title: 'Misi 2: Membandingkan Energi Seri vs Paralel pada V Tetap',
          steps: 'Atur V = 10 V, C₁ = 4 μF, C₂ = 4 μF. Bandingkan W pada mode Seri dan mode Paralel.',
          observe: 'Pada Seri (C = 2 μF), W = 100 μJ; pada Paralel (C = 8 μF), W = 400 μJ.',
          whyItHappens: 'Dengan V tetap, W berbanding lurus dengan C_total. Kapasitas paralel 4 kali lebih besar daripada seri untuk dua kapasitor identik.',
        },
      ],
    },
    misconceptions: [
      {
        myth: 'Rumus energi kapasitor adalah W = C·V², sama seperti Q = C·V dikali V.',
        truth: 'Harus dikalikan ½, yaitu W = ½ C V², karena tegangan saat pengisian naik bertahap dari 0 hingga V.',
        explanation: 'Jika grafik V terhadap Q berbentuk segitiga dengan alas Q dan tinggi V, maka luas daerah di bawah grafik (usaha pengisian) adalah ½ × Q × V.',
      },
    ],
    workedExamples: [
      {
        level: 'Dasar',
        title: 'Energi Flash Kamera',
        question: 'Sebuah kapasitor blitz kamera berkapasitas 200 μF dimuati hingga tegangan 300 V. Berapa energi yang dilepaskan saat kilat menyala penuh?',
        known: ['C = 200 μF = 2 × 10⁻⁴ F', 'V = 300 V'],
        asked: 'Energi W (Joule)',
        steps: [
          'W = ½ · C · V²',
          'W = 0,5 · (2 × 10⁻⁴) · (300)²',
          'W = 10⁻⁴ · 90.000 = 9 Joule',
        ],
        answer: 'W = 9 Joule.',
      },
      {
        level: 'Analisis',
        title: 'Menyisipkan Dielektrik Saat Baterai Dilepas',
        question: 'Kapasitor udara 4 μF diisi hingga 100 V lalu dilepas dari baterai. Setelah itu celahnya diisi dielektrik dengan κ = 2. Hitung energi sebelum dan sesudah dielektrik dimasukkan!',
        known: ['C₀ = 4 μF', 'V₀ = 100 V', 'Baterai dilepas → Q tetap!', 'κ = 2 → C₁ = 2·C₀ = 8 μF'],
        asked: 'W₀ dan W₁',
        steps: [
          'W₀ = ½ C₀ V₀² = 0,5 · (4×10⁻⁶) · 10⁴ = 0,02 J = 20 mJ',
          'Muatan tetap: Q = C₀ · V₀ = 400 μC',
          'Saat C menjadi 8 μF dengan Q tetap: W₁ = Q² / (2·C₁) = ½ W₀ = 10 mJ (tegangan turun jadi 50 V).',
        ],
        answer: 'W₀ = 20 mJ dan W₁ = 10 mJ (energi berkurang setengahnya karena medan menarik lempeng dielektrik masuk).',
      },
    ],
    quickCheck: [
      {
        question: 'Sebuah kapasitor 10 μF diberi tegangan 20 V. Energi yang tersimpan di dalamnya adalah...',
        options: ['100 μJ', '200 μJ', '2.000 μJ', '4.000 μJ'],
        correctIndex: 2,
        explanation: 'W = ½ · C · V² = 0,5 · 10 μF · (20 V)² = 5 · 400 = 2.000 μJ = 2 mJ.',
      },
      {
        question: 'Jika tegangan pada suatu kapasitor diturunkan menjadi ½ kali semula, maka energi yang tersimpan menjadi...',
        options: ['½ kali semula', '¼ kali semula', '2 kali semula', '4 kali semula'],
        correctIndex: 1,
        explanation: 'W ∝ V². Jika V menjadi ½V, maka (½)² = ¼ kali semula.',
      },
    ],
    summary: [
      'Energi kapasitor tersimpan dalam medan listrik sebesar W = ½CV² = ½QV = Q²/(2C).',
      'Mengubah tegangan berdampak kuadratik terhadap energi.',
      'Perhatikan kondisi baterai: masih tersambung (V konstan) atau sudah dilepas (Q konstan).',
    ],
  },

  // =========================================================
  // BAB 2: LISTRIK ARUS SEARAH
  // =========================================================
  'ohm-law': {
    simulationType: 'ohm-law',
    chapter: 'Bab 2: Listrik Arus Searah',
    title: 'Arus Listrik, Hambatan Jenis & Hukum Ohm',
    tagline: 'Memahami aliran elektron di dalam penghantar dan hubungan tegangan (V), arus (I), dan hambatan (R).',
    estimatedTime: '18 Menit Baca + 10 Menit Simulasi',
    bigIdea: 'Tegangan (V) adalah dorongan, Hambatan (R) adalah rintangan jalur kawat, dan Kuat Arus (I) adalah laju aliran muatan yang berhasil lewat—seperti derasnya air yang keluar dari selang tergantung tekanan pompa dan sempitnya pipa.',
    learningObjectives: [
      'Membedakan arah arus listrik konvensional (+ ke -) dengan arah aliran elektron (- ke +).',
      'Menghitung kuat arus listrik dari jumlah muatan yang mengalir tiap detik (I = Q/t).',
      'Menentukan hambatan kawat penghantar berdasarkan hambatan jenis, panjang, dan luas penampang (R = ρL/A).',
      'Menerapkan Hukum Ohm (V = I·R) pada komponen ohmik dan membaca grafik V–I.',
    ],
    analogy: {
      title: 'Pompa Air, Pipa Sempit, dan Derasnya Aliran',
      story: 'Bayangkan sebuah tandon air di atap rumah yang terhubung ke selang panjang di halaman. Ketinggian tandon menentukan tekanan dorong (Tegangan V). Selang yang panjang, sempit, atau penuh kerikil memberi hambatan besar (Hambatan R). Debit air yang keluar per detik adalah Kuat Arus (I). Tekanan diperbesar → air makin deras; selang makin panjang/sempit → aliran melambat.',
      connection: 'Rumus I = V / R merangkum tiga unsur itu: arus naik sebanding dengan dorongan V, dan turun sebanding dengan rintangan R.',
    },
    concepts: [
      {
        heading: '1. Kuat Arus Listrik & Arah Aliran Elektron',
        body: 'Kuat arus listrik (I) adalah banyaknya muatan listrik (Q) yang melintasi penampang penghantar tiap satuan waktu (I = Q / t = n·e / t). Secara historis, para ilmuwan menetapkan arah arus konvensional mengalir dari potensial tinggi (+) ke potensial rendah (-). Padahal pada logam, pembawa muatan yang sebenarnya bergerak adalah elektron bebas yang bermuatan negatif—sehingga elektron mengalir dari kutub (-) menuju kutub (+)!',
        highlight: 'Arus Konvensional (+ → -) berlawanan arah dengan Gerak Elektron (- → +), tetapi besar kuat arus I bernilai sama.',
      },
      {
        heading: '2. Hambatan Kawat Penghantar (R = ρ · L / A)',
        body: 'Setiap kawat logam memiliki atom-atom yang bergetar dan menghalangi laju elektron. Besarnya hambatan kawat bergantung pada tiga faktor fisik: (1) jenis bahan atau hambatan jenis ρ (tembaga sangat kecil, nikrom besar), (2) panjang kawat L (makin panjang makin banyak tumbukan, R makin besar), dan (3) luas penampang A (makin tebal kawat makin lega jalannya, R makin kecil). Selain itu, pada logam, kenaikan suhu ΔT ikut memperbesar hambatan: R_t = R₀(1 + αΔT).',
        highlight: 'Jika seutas kawat ditarik hingga panjangnya menjadi 2× lipat (volume tetap), luas penampangnya menyusut menjadi ½A, sehingga hambatannya melonjak 4× lipat!',
      },
      {
        heading: '3. Hukum Ohm (V = I · R)',
        body: 'Georg Simon Ohm membuktikan bahwa pada suhu konstan, kuat arus (I) yang mengalir melalui penghantar ohmik berbanding lurus dengan beda potensial (V) di kedua ujungnya. Grafik V terhadap I berupa garis lurus melewati titik (0,0) dengan kemiringan (gradien) sama dengan nilai hambatan R.',
      },
    ],
    formulas: [
      {
        name: 'Definisi Kuat Arus Listrik',
        expression: 'I = Q / t = (n · e) / t',
        variables: [
          { symbol: 'I', meaning: 'Kuat arus listrik', unit: 'Ampere (A)' },
          { symbol: 'Q', meaning: 'Total muatan yang mengalir', unit: 'Coulomb (C)' },
          { symbol: 't', meaning: 'Selang waktu aliran', unit: 'sekon (s)' },
          { symbol: 'n, e', meaning: 'Jumlah elektron dan muatan 1 elektron (1,6 × 10⁻¹⁹ C)', unit: 'buah, C' },
        ],
        readingTip: 'Arus 1 Ampere berarti ada 1 Coulomb muatan (≈ 6,25 × 10¹⁸ elektron) lewat tiap detik.',
      },
      {
        name: 'Hambatan Kawat Penghantar',
        expression: 'R = ρ · (L / A)',
        variables: [
          { symbol: 'R', meaning: 'Hambatan listrik penghantar', unit: 'Ohm (Ω)' },
          { symbol: 'ρ', meaning: 'Hambatan jenis bahan', unit: 'Ω·m' },
          { symbol: 'L', meaning: 'Panjang kawat', unit: 'meter (m)' },
          { symbol: 'A', meaning: 'Luas penampang kawat (πr²)', unit: 'm²' },
        ],
        readingTip: 'Kabel tebal (A besar) dan pendek (L kecil) memiliki hambatan sangat kecil agar tidak cepat panas.',
      },
      {
        name: 'Hukum Ohm',
        expression: 'V = I · R   atau   I = V / R',
        variables: [
          { symbol: 'V', meaning: 'Beda potensial / tegangan listrik', unit: 'Volt (V)' },
          { symbol: 'I', meaning: 'Kuat arus listrik', unit: 'Ampere (A)' },
          { symbol: 'R', meaning: 'Hambatan listrik', unit: 'Ohm (Ω)' },
        ],
        readingTip: 'Tutup huruf yang ingin dicari pada segitiga V di atas, I dan R di bawah.',
      },
    ],
    simulationGuide: {
      intro: 'Simulasi memperlihatkan kawat tembaga di bagian atas yang di dalamnya terdapat partikel elektron biru yang mengalir serta sekat miring gelap sebagai rintangan (hambatan R).',
      visualLegend: [
        { element: 'Bola Biru Terang', meaning: 'Elektron-elektron bebas yang bergerak; makin cepat gerakannya, makin besar arus I.' },
        { element: 'Garis Miring Gelap di Kawat', meaning: 'Representasi hambatan (R)—makin besar R, makin banyak rintangan tumbukan di dalam kawat.' },
        { element: 'Baterai (V)', meaning: 'Sumber tegangan yang memberi gaya dorong listrik.' },
      ],
      experiments: [
        {
          title: 'Misi 1: Menguji Kelurusan Tegangan terhadap Arus',
          steps: 'Tetapkan Hambatan R = 4 Ω. Ubah Tegangan V dari 4 V → 8 V → 16 V.',
          observe: 'Arus I naik beraturan dari 1 A → 2 A → 4 A, dan elektron di kawat tampak bergerak makin cepat.',
          whyItHappens: 'Dengan R tetap, I berbanding lurus dengan V (I = V/R).',
        },
        {
          title: 'Misi 2: Mengamati Dampak Penambahan Rintangan (R)',
          steps: 'Tetapkan Tegangan V = 12 V. Naikkan Hambatan R dari 2 Ω → 6 Ω → 10 Ω.',
          observe: 'Jumlah garis sekat bertambah di kawat, kecepatan elektron melambat, dan arus turun dari 6 A → 2 A → 1,2 A.',
          whyItHappens: 'Rintangan tumbukan di dalam penghantar memperlambat laju aliran muatan meskipun dorongan baterai tetap.',
        },
      ],
    },
    misconceptions: [
      {
        myth: 'Resistor/hambatan membuat baterai kehabisan arus karena arus "dimakan" di kawat.',
        truth: 'Arus yang masuk dan keluar dari sebuah resistor sama besar; yang turun adalah energi potensialnya (tegangan).',
        explanation: 'Elektron tidak musnah di dalam resistor, hanya kecepatannya melambat seragam di sepanjang jalur seri.',
      },
      {
        myth: 'Elektron mengalir dari kutub positif (+) ke kutub negatif (-) baterai.',
        truth: 'Arus konvensional memang didefinisikan dari (+) ke (-), namun elektron sejatinya mengalir dari kutub negatif (-) menuju kutub positif (+).',
        explanation: 'Karena elektron bermuatan negatif, ia ditolak kutub negatif dan ditarik oleh kutub positif baterai.',
      },
    ],
    workedExamples: [
      {
        level: 'Dasar',
        title: 'Hukum Ohm dan Jumlah Muatan Mengalir',
        question: 'Sebuah pemanas berhambatan 20 Ω dipasang pada tegangan 220 V selama 2 menit. Hitung kuat arus I dan total muatan Q yang mengalir!',
        known: ['R = 20 Ω', 'V = 220 V', 't = 2 menit = 120 s'],
        asked: 'Kuat arus I dan muatan Q',
        steps: [
          'I = V / R = 220 / 20 = 11 A',
          'Q = I · t = 11 A × 120 s = 1.320 Coulomb',
        ],
        answer: 'I = 11 Ampere dan Q = 1.320 Coulomb.',
      },
      {
        level: 'Analisis',
        title: 'Membandingkan Hambatan Dua Kawat Sejenis',
        question: 'Kawat tembaga A memiliki panjang L dan diameter d dengan hambatan 4 Ω. Kawat tembaga B panjangnya 2L dan diameternya 2d. Berapa hambatan kawat B?',
        known: ['R_A = 4 Ω', 'ρ_A = ρ_B (sama-sama tembaga)', 'L_B = 2 L_A', 'd_B = 2 d_A → A_B = π(2r)² = 4 A_A'],
        asked: 'Hambatan kawat B (R_B)',
        steps: [
          'R_B / R_A = (L_B / L_A) × (A_A / A_B)',
          'R_B / 4 = (2 / 1) × (1 / 4) = 2 / 4 = ½',
          'R_B = ½ × 4 = 2 Ω',
        ],
        answer: 'Hambatan kawat B adalah 2 Ω (karena penampang 4× lebih luas lebih dominan daripada panjang 2×).',
      },
    ],
    quickCheck: [
      {
        question: 'Kawat sepanjang 10 m dengan luas penampang 2 × 10⁻⁶ m² memiliki hambatan jenis 1,6 × 10⁻⁸ Ω·m. Hambatannya adalah...',
        options: ['0,08 Ω', '0,8 Ω', '8 Ω', '0,32 Ω'],
        correctIndex: 0,
        explanation: 'R = ρ·L/A = (1,6×10⁻⁸ × 10) / (2×10⁻⁶) = 1,6×10⁻⁷ / 2×10⁻⁶ = 0,08 Ω.',
      },
      {
        question: 'Jika suatu resistor dihubungkan ke tegangan 12 V mengalirkan arus 3 A, lalu tegangannya diturunkan menjadi 4 V, arusnya menjadi...',
        options: ['9 A', '3 A', '1 A', '0,5 A'],
        correctIndex: 2,
        explanation: 'Hambatan tetap R = 12/3 = 4 Ω. Saat V = 4 V, I = 4/4 = 1 A.',
      },
    ],
    summary: [
      'Kuat arus I = Q/t; arah arus konvensional (+ → -) berlawanan dengan gerak elektron (- → +).',
      'Hambatan fisik kawat mengikuti R = ρ·L/A (makin panjang makin besar, makin tebal makin kecil).',
      'Hukum Ohm menyatakan V = I·R pada suhu tetap.',
    ],
  },

  'resistor-circuit': {
    simulationType: 'resistor-circuit',
    chapter: 'Bab 2: Listrik Arus Searah',
    title: 'Rangkaian Hambatan (Seri–Paralel) & Daya Listrik',
    tagline: 'Menganalisis pembagi tegangan vs pembagi arus dan alasan instalasi rumah dipasang paralel.',
    estimatedTime: '18 Menit Baca + 10 Menit Simulasi',
    bigIdea: 'Susunan SERI memaksa arus melewati semua rintangan satu per satu (hambatan total membesar, arus mengecil, lampu redup); susunan PARALEL membuka jalan pintas paralel bagi arus (hambatan total mengecil, daya total membesar, lampu terang).',
    learningObjectives: [
      'Menghitung hambatan ekivalen (R_eq) rangkaian seri, paralel, dan kombinasi.',
      'Menentukan arus dan tegangan pada setiap resistor dalam rangkaian pembagi tegangan dan pembagi arus.',
      'Menghitung daya listrik (P) dan energi listrik (W) dengan memilih rumus yang tepat (I²R vs V²/R).',
      'Menjelaskan mengapa lampu rumah tangga selalu dipasang secara paralel.',
    ],
    analogy: {
      title: 'Gerbang Tol Satu Lajur vs Banyak Lajur',
      story: 'Jika ada 2 gerbang tol yang harus dilewati berurutan (Seri), antrean mobil makin terhambat sehingga laju kendaraan sangat pelan. Sebaliknya, jika 2 gerbang tol dibuka sejajar berdampingan (Paralel), mobil bisa memilih lajur sehingga hambatan lalu lintas keseluruhan justru jauh lebih kecil daripada satu gerbang sekalipun!',
      connection: 'Makin banyak cabang paralel, makin kecil R_total sehingga arus total dari baterai makin besar dan lampu menyala lebih terang.',
    },
    concepts: [
      {
        heading: '1. Rangkaian Seri: Pembagi Tegangan (Arus Sama)',
        body: 'Pada susunan seri, hanya ada satu jalur arus: I_total = I₁ = I₂. Hambatan totalnya bertambah: R_s = R₁ + R₂. Tegangan baterai terbagi proporsional sesuai nilai hambatannya (V₁ = I·R₁, V₂ = I·R₂). Jika satu komponen putus, seluruh rangkaian padam.',
        highlight: 'Pada susunan seri (arus I sama), gunakan P = I²R: resistor yang hambatannya LEBIH BESAR justru melepaskan daya/panas lebih besar!',
      },
      {
        heading: '2. Rangkaian Paralel: Pembagi Arus (Tegangan Sama)',
        body: 'Pada susunan paralel, setiap cabang merasakan tegangan penuh baterai: V_total = V₁ = V₂. Arus total terpecah ke tiap cabang (I_total = I₁ + I₂), dengan cabang berhambatan kecil menerima arus lebih besar. Hambatan ekivalen: 1/R_p = 1/R₁ + 1/R₂, yang selalu lebih kecil dari resistor terkecil.',
        highlight: 'Pada susunan paralel (tegangan V sama), gunakan P = V²/R: komponen berhambatan LEBIH KECIL menerima arus lebih besar sehingga dayanya LEBIH BESAR!',
      },
      {
        heading: '3. Daya (P) & Energi Listrik (W)',
        body: 'Daya listrik adalah laju perubahan energi listrik menjadi cahaya/panas tiap detik: P = V·I = I²R = V²/R (satuan Watt). Energi listrik yang terpakai selama waktu t adalah W = P·t = V·I·t (dalam Joule, atau kWh untuk tagihan PLN: 1 kWh = 3,6 × 10⁶ J).',
      },
    ],
    formulas: [
      {
        name: 'Hambatan Pengganti Seri & Paralel',
        expression: 'Seri: R_s = R₁ + R₂   |   Paralel: 1/R_p = 1/R₁ + 1/R₂',
        variables: [
          { symbol: 'R_s, R_p', meaning: 'Hambatan total ekivalen', unit: 'Ohm (Ω)' },
          { symbol: 'R₁, R₂', meaning: 'Nilai masing-masing resistor', unit: 'Ohm (Ω)' },
        ],
        readingTip: 'Pada paralel, makin banyak cabang yang ditambah, R_total makin turun dan arus dari sumber makin naik.',
      },
      {
        name: 'Daya & Energi Listrik',
        expression: 'P = V·I = I²·R = V² / R   dan   W = P · t',
        variables: [
          { symbol: 'P', meaning: 'Daya listrik (energi per detik)', unit: 'Watt (W)' },
          { symbol: 'W', meaning: 'Energi listrik terpakai', unit: 'Joule (J) atau kWh' },
          { symbol: 't', meaning: 'Durasi pemakaian', unit: 'sekon (s) atau jam (h)' },
        ],
        readingTip: 'Gunakan P = V²/R saat membandingkan perangkat yang dipasang paralel pada sumber tegangan tetap (seperti stopkontak PLN 220V).',
      },
    ],
    simulationGuide: {
      intro: 'Simulasi membandingkan susunan Seri dan Paralel dua resistor (R₁, R₂) terhadap kecerahan bohlam lampu (yang merepresentasikan Daya P = V²/R_eq).',
      visualLegend: [
        { element: 'Garis Zig-Zag Kuning', meaning: 'Resistor R₁ dan R₂ yang dilalui arus listrik.' },
        { element: 'Bohlam di Kanan', meaning: 'Indikator Daya Listrik (P): pendaran cahaya makin silau saat P membesar.' },
        { element: 'Kotak Kiri Atas', meaning: 'Nilai Hambatan Pengganti (R_eq) yang berubah otomatis antara Seri dan Paralel.' },
      ],
      experiments: [
        {
          title: 'Misi 1: Seri vs Paralel dengan Nilai Komponen Identik',
          steps: 'Atur V = 6 V, R₁ = 4 Ω, R₂ = 4 Ω. Catat R_eq dan Daya (P) pada mode Seri, lalu pindah ke Paralel.',
          observe: 'Saat Seri: R_eq = 8 Ω, P = 4,5 W (lampu redup). Saat Paralel: R_eq = 2 Ω, P = 18 W (4× lebih terang!).',
          whyItHappens: 'R_eq paralel ¼ kali R_eq seri, sehingga daya P = V²/R_eq melonjak 4 kali lipat.',
        },
        {
          title: 'Misi 2: Efek Jalur Kecil pada Paralel',
          steps: 'Aktifkan mode Paralel, set V = 10 V, R₁ = 10 Ω, R₂ = 2 Ω.',
          observe: 'R_eq menjadi 1,67 Ω—bahkan lebih kecil daripada R₂ (2 Ω)!',
          whyItHappens: 'Meskipun R₁ besar (10 Ω), tambahan jalur kedua tetap membantu arus mengalir lebih banyak dibanding R₂ sendirian.',
        },
      ],
    },
    misconceptions: [
      {
        myth: 'Lampu yang hambatannya lebih besar selalu menyala lebih terang di semua rangkaian.',
        truth: 'Hanya benar di rangkaian SERI (P = I²R). Di rangkaian PARALEL (seperti di rumah), lampu berhambatan KECIL justru lebih terang (P = V²/R)!',
        explanation: 'Selalu cek apakah kedua lampu memiliki ARUS yang sama (seri) atau TEGANGAN yang sama (paralel).',
      },
    ],
    workedExamples: [
      {
        level: 'Dasar',
        title: 'Daya Lampu dengan Spesifikasi Tertera',
        question: 'Sebuah lampu tertulis 60 W / 220 V. Jika lampu dipasang pada tegangan hanya 110 V, berapakah daya nyata yang diserap lampu?',
        known: ['P₁ = 60 W pada V₁ = 220 V', 'V₂ = 110 V', 'Hambatan lampu R dianggap tetap'],
        asked: 'Daya aktual P₂',
        steps: [
          'Karena R tetap, P = V² / R → P₂ / P₁ = (V₂ / V₁)²',
          'P₂ / 60 = (110 / 220)² = (½)² = ¼',
          'P₂ = ¼ × 60 W = 15 W',
        ],
        answer: '15 Watt (turun seperempatnya karena tegangan setengahnya).',
      },
      {
        level: 'Analisis',
        title: 'Menghitung Biaya Listrik Bulanan',
        question: 'Sebuah AC 800 W menyala 5 jam/hari dan 4 lampu masing-masing 15 W menyala 10 jam/hari. Jika tarif listrik Rp1.500/kWh, hitung biaya listrik 30 hari!',
        known: ['AC: 800 W × 5 jam = 4.000 Wh = 4 kWh/hari', 'Lampu: 4 × 15 W × 10 jam = 600 Wh = 0,6 kWh/hari'],
        asked: 'Biaya listrik 30 hari',
        steps: [
          'Total energi per hari = 4 + 0,6 = 4,6 kWh/hari',
          'Total 30 hari = 4,6 × 30 = 138 kWh',
          'Biaya = 138 × Rp1.500 = Rp207.000',
        ],
        answer: 'Rp207.000 per bulan.',
      },
    ],
    quickCheck: [
      {
        question: 'Dua resistor 6 Ω dan 3 Ω dirangkai paralel dan diberi tegangan 12 V. Total daya yang dihasilkan rangkaian adalah...',
        options: ['16 W', '24 W', '72 W', '144 W'],
        correctIndex: 2,
        explanation: 'R_p = (6×3)/(6+3) = 2 Ω. Maka P = V² / R_p = 12² / 2 = 144 / 2 = 72 Watt.',
      },
      {
        question: 'Mengapa peralatan listrik di rumah tangga dipasang secara paralel?',
        options: [
          'Agar arus di setiap alat sama besar',
          'Agar setiap alat mendapat tegangan penuh 220 V dan tetap menyala jika alat lain dimatikan',
          'Agar hambatan total instalasi rumah menjadi sebesar mungkin',
          'Agar biaya listrik per kWh menjadi lebih murah',
        ],
        correctIndex: 1,
        explanation: 'Susunan paralel memastikan setiap perangkat memperoleh tegangan penuh PLN (220 V) dan dapat dinyalakan/dimatikan secara independen.',
      },
    ],
    summary: [
      'Seri: arus sama, tegangan terbagi, R_s = R₁ + R₂, pakai P = I²R.',
      'Paralel: tegangan sama, arus terbagi, 1/R_p = 1/R₁ + 1/R₂, pakai P = V²/R.',
      'Energi listrik W = P · t sering diukur dalam kWh untuk pemakaian rumah tangga.',
    ],
  },

  'kirchhoff-basic': {
    simulationType: 'kirchhoff-basic',
    chapter: 'Bab 2: Listrik Arus Searah',
    title: 'Hukum Kirchhoff I & II (Dasar)',
    tagline: 'Aturan kekekalan muatan di percabangan dan aturan kekekalan energi di satu lintasan tertutup.',
    estimatedTime: '18 Menit Baca + 10 Menit Simulasi',
    bigIdea: 'Di dalam rangkaian listrik mana pun, muatan listrik tidak bisa hilang atau muncul tiba-tiba di persimpangan (Kirchhoff I), dan energi yang diberikan baterai harus habis dipakai melewati hambatan dalam satu putaran penuh (Kirchhoff II).',
    learningObjectives: [
      'Menerapkan Hukum I Kirchhoff (ΣI_masuk = ΣI_keluar) pada titik percabangan (node).',
      'Menerapkan Hukum II Kirchhoff (ΣE + ΣIR = 0) pada loop tunggal dengan aturan tanda yang konsisten.',
      'Menghitung arus listrik dalam rangkaian yang memiliki baterai lebih dari satu beserta hambatan dalam (r).',
    ],
    analogy: {
      title: 'Persimpangan Pipa Air & Pendakian Bukit Energi',
      story: 'Kirchhoff I ibarat persimpangan pipa air: jika 2 liter/detik dan 3 liter/detik masuk ke sambungan T, pasti total 5 liter/detik yang keluar—air tidak menguap di sambungan! Sementara Kirchhoff II ibarat mendaki dan menuruni bukit kembali ke titik awal: total kenaikan ketinggian (dorongan baterai) dikurangi total penurunan (tegangan di resistor) harus kembali nol.',
      connection: 'Simulasi menunjukkan keseimbangan ΣI_masuk = ΣI_keluar: titik simpul berubah hijau hanya jika arus masuk dan keluar seimbang.',
    },
    concepts: [
      {
        heading: '1. Hukum I Kirchhoff (Hukum Titik Cabang / KCL)',
        body: 'Jumlah aljabar kuat arus yang menuju suatu titik percabangan sama dengan jumlah kuat arus yang meninggalkan titik tersebut: ΣI_masuk = ΣI_keluar. Prinsip ini merupakan wujud dari Hukum Kekekalan Muatan Listrik.',
        highlight: 'Jika salah satu arus masuk/keluar belum diketahui, jumlahkan semua arus masuk, samakan dengan semua arus keluar, lalu selesaikan persamaannya.',
      },
      {
        heading: '2. Hukum II Kirchhoff (Hukum Loop / KVL)',
        body: 'Di dalam sebuah rangkaian tertutup (loop), jumlah aljabar gaya gerak listrik (ΣE) dan penurunan tegangan (ΣI·R) sama dengan nol: ΣE + Σ(I·R) = 0. Ini adalah wujud Hukum Kekekalan Energi.',
      },
      {
        heading: '3. Aturan Tanda Penelusuran Loop (Anti-Keliru)',
        body: 'Agar tidak salah tanda (+) dan (-), ikuti 3 langkah konsisten: (1) Tentukan arah arus perkiraan (misal searah jarum jam). (2) Telusuri loop: jika menelusuri baterai dari kutub (-) ke (+), catat E bernilai +E; jika dari (+) ke (-), catat -E. (3) Jika arah penelusuran searah arus I melewati resistor, catat -I·R (atau +I·R sesuai konvensi ΣE = ΣIR). Jika hasil akhir I bertanda negatif, berarti besarnya benar hanya arah aslinya berlawanan dengan tebakan awal!',
        highlight: 'Tips cepat satu loop: I = (E_searah - E_berlawanan) / R_total (termasuk hambatan dalam r baterai jika ada).',
      },
    ],
    formulas: [
      {
        name: 'Hukum I Kirchhoff (Percabangan)',
        expression: 'Σ I_masuk = Σ I_keluar',
        variables: [
          { symbol: 'I_masuk', meaning: 'Arus yang panahnya menuju titik simpul', unit: 'Ampere (A)' },
          { symbol: 'I_keluar', meaning: 'Arus yang panahnya menjauhi titik simpul', unit: 'Ampere (A)' },
        ],
        readingTip: 'Periksa arah setiap anak panah di sekitar node sebelum menjumlahkannya.',
      },
      {
        name: 'Hukum II Kirchhoff (Loop Tertutup)',
        expression: 'Σ E + Σ (I · R) = 0   atau   I = ΣE / ΣR (1 loop)',
        variables: [
          { symbol: 'E', meaning: 'Gaya gerak listrik (GGL) sumber tegangan/baterai', unit: 'Volt (V)' },
          { symbol: 'I', meaning: 'Kuat arus yang mengalir dalam loop', unit: 'Ampere (A)' },
          { symbol: 'R', meaning: 'Hambatan luar + hambatan dalam baterai (R + r)', unit: 'Ohm (Ω)' },
        ],
        readingTip: 'Dua baterai yang kutub (+) nya saling bertemu akan saling melawan sehingga ΣE = |E₁ - E₂|.',
      },
    ],
    simulationGuide: {
      intro: 'Simulasi memodelkan titik percabangan dengan dua jalur masuk (I₁, I₂) dan dua jalur keluar (I₃, I₄). Titik simpul di tengah memberi sinyal visual apakah Hukum Kirchhoff I terpenuhi.',
      visualLegend: [
        { element: 'Panah Biru (I₁, I₂)', meaning: 'Arus yang masuk menuju titik percabangan.' },
        { element: 'Panah Kuning (I₃, I₄)', meaning: 'Arus yang keluar meninggalkan titik percabangan.' },
        { element: 'Titik Simpul Hijau vs Merah', meaning: 'Hijau menandakan seimbang (ΣI_masuk = ΣI_keluar); Merah menandakan tidak seimbang (mustahil terjadi secara nyata).' },
      ],
      experiments: [
        {
          title: 'Misi 1: Mencapai Keseimbangan Titik Cabang',
          steps: 'Atur I₁ = 3 A dan I₂ = 4 A (Total masuk = 7 A). Coba set I₃ = 2 A dan I₄ = 3 A, lalu naikkan I₄ menjadi 5 A.',
          observe: 'Saat I₃ + I₄ = 5 A, titik simpul menyala MERAH; begitu I₄ = 5 A (total keluar = 7 A), simpul langsung berubah HIJAU.',
          whyItHappens: 'Muatan tidak boleh menumpuk atau menghilang di simpul kawat, sehingga ΣI_masuk wajib sama dengan ΣI_keluar.',
        },
        {
          title: 'Misi 2: Membagi Arus Keluar Secara Asimetris',
          steps: 'Pertahankan total masuk 8 A (I₁ = 5 A, I₂ = 3 A). Ubah kombinasi I₃ dan I₄ agar tetap seimbang.',
          observe: 'Baik (4 A + 4 A) maupun (1 A + 7 A) sama-sama valid membuat simpul hijau.',
          whyItHappens: 'Besar arus di masing-masing cabang keluar akan bergantung pada hambatan tiap cabang, asalkan jumlahnya tetap 8 A.',
        },
      ],
    },
    misconceptions: [
      {
        myth: 'Jika hasil perhitungan Hukum Kirchhoff II menghasilkan nilai arus negatif (misal I = -2 A), berarti perhitungannya salah.',
        truth: 'Nilai minus hanya berarti arah arus sesungguhnya berlawanan dengan arah tebakan loop kita; besar arusnya tetap 2 A!',
        explanation: 'Jangan mengganti tanda di tengah jalan—selesaikan sampai akhir lalu tafsirkan tanda minus sebagai arah terbalik.',
      },
    ],
    workedExamples: [
      {
        level: 'Dasar',
        title: 'Mencari Arus Cabang dengan Kirchhoff I',
        question: 'Pada sebuah titik percabangan P, arus I₁ = 6 A dan I₂ = 4 A masuk ke P. Sementara arus keluar melalui I₃ = 3 A dan sisanya melalui I₄. Hitung I₄!',
        known: ['Arus masuk: I₁ = 6 A, I₂ = 4 A', 'Arus keluar: I₃ = 3 A, I₄ = ?'],
        asked: 'Kuat arus I₄',
        steps: [
          'ΣI_masuk = ΣI_keluar',
          'I₁ + I₂ = I₃ + I₄',
          '6 + 4 = 3 + I₄ → 10 = 3 + I₄ → I₄ = 7 A',
        ],
        answer: 'I₄ = 7 Ampere keluar dari titik P.',
      },
      {
        level: 'Analisis',
        title: 'Satu Loop dengan Dua Baterai & Hambatan Dalam',
        question: 'Baterai E₁ = 12 V (r₁ = 1 Ω) dan E₂ = 6 V (r₂ = 1 Ω) dipasang saling berlawanan kutub dalam satu loop tertutup bersama resistor luar R = 4 Ω. Hitung kuat arus loop dan tegangan jepit pada E₁!',
        known: ['E₁ = 12 V, E₂ = 6 V (saling melawan)', 'R_total = R + r₁ + r₂ = 4 + 1 + 1 = 6 Ω'],
        asked: 'Arus loop I dan tegangan jepit V_AB pada E₁',
        steps: [
          'ΣE = E₁ - E₂ = 12 - 6 = 6 V (searah baterai yang lebih kuat, E₁)',
          'I = ΣE / R_total = 6 / 6 = 1 Ampere',
          'Tegangan jepit baterai E₁ yang aktif menyuplai arus: V_jepit = E₁ - I·r₁ = 12 - (1)(1) = 11 V',
        ],
        answer: 'Arus loop I = 1 A, tegangan jepit E₁ = 11 V.',
      },
    ],
    quickCheck: [
      {
        question: 'Arus 8 A dan 3 A masuk ke suatu simpul. Jika 5 A dan I_x keluar dari simpul itu, maka nilai I_x adalah...',
        options: ['4 A', '6 A', '11 A', '16 A'],
        correctIndex: 1,
        explanation: 'ΣI_masuk = 8 + 3 = 11 A. Maka 5 + I_x = 11 → I_x = 6 A.',
      },
      {
        question: 'Dua baterai 9 V dan 3 V dipasang seri saling berlawanan arah dalam loop berhambatan total 3 Ω. Besar arus dalam rangkaian adalah...',
        options: ['4 A', '3 A', '2 A', '1 A'],
        correctIndex: 2,
        explanation: 'Karena saling berlawanan, tegangan netto = 9 - 3 = 6 V. Maka I = 6 V / 3 Ω = 2 A.',
      },
    ],
    summary: [
      'Kirchhoff I (ΣI_masuk = ΣI_keluar) menjamin kekekalan muatan di titik percabangan.',
      'Kirchhoff II (ΣE + ΣIR = 0) menjamin kekekalan energi dalam satu putaran tertutup.',
      'Tanda negatif pada arus hasil perhitungan sekadar mengindikasikan arah arus berlawanan dengan asumsi awal.',
    ],
  },

  'kirchhoff-complex': {
    simulationType: 'kirchhoff-complex',
    chapter: 'Bab 2: Listrik Arus Searah',
    title: 'Rangkaian Majemuk (Multi-Loop & Jembatan)',
    tagline: 'Menyelesaikan rangkaian dengan dua baterai atau lebih dan banyak cabang loop secara sistematis.',
    estimatedTime: '20 Menit Baca + 10 Menit Simulasi',
    bigIdea: 'Ketika dua baterai berada di cabang berbeda (rangkaian majemuk), kamu tidak bisa sekadar menggabung resistor dengan rumus seri-paralel biasa—kamu harus menggabungkan Kirchhoff I dan II menjadi sistem persamaan linear!',
    learningObjectives: [
      'Menyusun persamaan Kirchhoff I dan II secara sistematis untuk rangkaian 2 loop atau lebih.',
      'Menentukan beda potensial antara dua titik (V_AB) dalam rangkaian majemuk.',
      'Mengenali rangkaian Jembatan Wheatstone setimbang dan efek penyederhanaannya.',
    ],
    analogy: {
      title: 'Dua Pompa yang Saling Mendorong di Jaringan Pipa',
      story: 'Jika ada dua pompa air yang dipasang di dua cabang pipa terpisah lalu bertemu di pipa tengah, arah aliran di pipa tengah ditentukan oleh selisih dorongan kedua pompa tersebut. Pompa yang lebih kuat bahkan bisa "mengisi balik" pompa yang lebih lemah (seperti aki mobil yang sedang dicas oleh alternator!).',
      connection: 'Dalam simulasi loop ini, kamu melihat pertarungan dorongan antara baterai V₁ (kiri) dan baterai V₂ (kanan): baterai yang lebih besar menentukan arah aliran arus dominan.',
    },
    concepts: [
      {
        heading: '1. Kapan Rangkaian Disebut Rangkaian Majemuk?',
        body: 'Rangkaian majemuk adalah rangkaian yang memiliki lebih dari satu lintasan tertutup (multi-loop) dengan sumber tegangan di beberapa cabang berbeda sehingga resistor-resistornya tidak bisa disederhanakan hanya dengan rumus seri/paralel.',
      },
      {
        heading: '2. Strategi 4 Langkah Menyelesaikan Rangkaian 2 Loop',
        body: 'Langkah 1: Gambar arah arus cabang (I₁, I₂, I₃) di titik percabangan dan tulis persamaan Kirchhoff I (misal I₁ + I₂ = I₃). Langkah 2: Pilih arah putaran Loop 1 dan Loop 2. Langkah 3: Terapkan ΣE + Σ(I·R) = 0 pada masing-masing loop. Langkah 4: Substitusikan I₃ ke persamaan loop dan selesaikan SPLDV untuk memperoleh I₁, I₂, I₃.',
        highlight: 'Rumus cepat beda potensial dua titik A ke B: telusuri jalur terpendek dari A ke B, V_AB = ΣE + Σ(I·R) sesuai aturan tanda jalan dari A menuju B.',
      },
      {
        heading: '3. Jembatan Wheatstone (Kasus Khusus)',
        body: 'Pada susunan 4 resistor yang membentuk belah ketupat dengan 1 resistor jembatan R₅ di tengah, jika perkalian silang resistor yang berhadapan sama besar (R₁ · R₄ = R₂ · R₃), maka beda potensial di kedua ujung R₅ sama dengan nol sehingga TIDAK ada arus mengalir di R₅ (bisa dianggap putus/dihapus dari rangkaian!).',
      },
    ],
    formulas: [
      {
        name: 'Persamaan Loop Berlawanan & Tegangan Dua Titik',
        expression: 'Σ E + Σ (I · R) = 0   |   V_AB = V_A - V_B = ΣE_AB + Σ(I·R)_AB',
        variables: [
          { symbol: 'V_AB', meaning: 'Beda potensial titik A relatif terhadap B', unit: 'Volt (V)' },
          { symbol: 'I', meaning: 'Arus masing-masing cabang', unit: 'Ampere (A)' },
        ],
        readingTip: 'Pada simulasi dua baterai berlawanan dalam 1 loop: I = (V₁ - V₂) / R. Jika V₁ > V₂ arus searah jarum jam; jika V₂ > V₁ berlawanan jarum jam.',
      },
    ],
    simulationGuide: {
      intro: 'Simulasi menunjukkan pertarungan dua GGL baterai (V₁ di kiri dan V₂ di kanan) dalam satu loop tertutup melewati resistor R—inti dari penyusunan persamaan tiap loop pada rangkaian majemuk.',
      visualLegend: [
        { element: 'Baterai Kiri (V₁) & Kanan (V₂)', meaning: 'Kedua baterai berorientasi kutub (+) ke atas sehingga saling melawan di dalam loop.' },
        { element: 'Panah Biru di Kawat', meaning: 'Menunjukkan arah arus dominan (searah jarum jam jika V₁ > V₂, berlawanan jika V₂ > V₁).' },
        { element: 'Resistor Kuning (R)', meaning: 'Beban yang dilalui arus netto hasil selisih (V₁ - V₂).' },
      ],
      experiments: [
        {
          title: 'Misi 1: Menentukan Siapa Pemenang Dorongan Tegangan',
          steps: 'Atur V₁ = 18 V, V₂ = 6 V, R = 3 Ω. Lalu tukar menjadi V₁ = 6 V, V₂ = 18 V.',
          observe: 'Saat V₁ > V₂, panah biru bergerak searah jarum jam (I = +4 A). Saat V₂ > V₁, panah berbalik arah berlawanan jarum jam (I = -4 A).',
          whyItHappens: 'Baterai dengan GGL lebih besar mendominasi arah arus; baterai lebih kecil mengalami arus masuk ke kutub positif (terisi ulang).',
        },
        {
          title: 'Misi 2: Kondisi Kesetimbangan Tegangan',
          steps: 'Set V₁ = 10 V dan V₂ = 10 V.',
          observe: 'Status menjadi "Berhenti" dan arus loop I = 0 A.',
          whyItHappens: 'Kedua dorongan sama kuat dan saling meniadakan (ΣE = 0), mirip prinsip kerja jembatan setimbang.',
        },
      ],
    },
    misconceptions: [
      {
        myth: 'Pada rangkaian 2 loop yang memiliki 2 baterai, kedua baterai bisa langsung dijumlahkan atau dikurangkan seperti 1 loop.',
        truth: 'Jika baterai berada pada cabang paralel yang berbeda, kita wajib menyusun 2 persamaan loop + 1 persamaan percabangan (SPLDV).',
        explanation: 'Hanya baterai yang berada pada satu jalur seri tanpa percabangan di antara keduanya yang bisa langsung dijumlahkan atau dikurangkan.',
      },
    ],
    workedExamples: [
      {
        level: 'Dasar',
        title: 'Arus Loop dengan Dua Baterai Berlawanan',
        question: 'Pada loop seperti di simulasi, V₁ = 15 V, V₂ = 3 V, dan R = 4 Ω. Hitung arus loop dan ke mana arahnya?',
        known: ['V₁ = 15 V (mendorong searah jarum jam)', 'V₂ = 3 V (melawan berlawanan jarum jam)', 'R = 4 Ω'],
        asked: 'Besar dan arah arus I',
        steps: [
          'ΣE = V₁ - V₂ = 15 - 3 = 12 V',
          'I = ΣE / R = 12 / 4 = 3 A',
          'Karena V₁ > V₂, arus mengalir searah jarum jam.',
        ],
        answer: '3 Ampere searah jarum jam.',
      },
      {
        level: 'Analisis',
        title: 'Menyelesaikan Rangkaian 2 Loop (Majemuk)',
        question: 'Dua loop berbagi cabang tengah berhambatan R₃ = 2 Ω. Cabang kiri berisi E₁ = 12 V seri dengan R₁ = 2 Ω; cabang kanan berisi E₂ = 6 V seri dengan R₂ = 2 Ω (keduanya kutub + di atas). Hitung arus I₃ di cabang tengah!',
        known: ['Cabang tengah: R₃ = 2 Ω', 'Cabang kiri: E₁ = 12 V, R₁ = 2 Ω', 'Cabang kanan: E₂ = 6 V, R₂ = 2 Ω', 'Kirchhoff I: I₃ = I₁ + I₂ (ke bawah)'],
        asked: 'Arus cabang tengah I₃',
        steps: [
          'Loop kiri: -12 + 2·I₁ + 2·I₃ = 0 → I₁ + I₃ = 6 → I₁ = 6 - I₃',
          'Loop kanan: -6 + 2·I₂ + 2·I₃ = 0 → I₂ + I₃ = 3 → I₂ = 3 - I₃',
          'Substitusi ke Kirchhoff I: I₃ = (6 - I₃) + (3 - I₃) = 9 - 2·I₃',
          '3·I₃ = 9 → I₃ = 3 Ampere (I₁ = 3 A, I₂ = 0 A).',
        ],
        answer: 'I₃ = 3 Ampere mengalir ke bawah pada cabang tengah.',
      },
    ],
    quickCheck: [
      {
        question: 'Pada Jembatan Wheatstone (R₁, R₂ di cabang atas; R₃, R₄ di cabang bawah; R₅ di tengah), arus pada R₅ bernilai nol apabila...',
        options: ['R₁ + R₂ = R₃ + R₄', 'R₁ · R₄ = R₂ · R₃', 'R₁ = R₂ = R₅', 'R₅ = 0'],
        correctIndex: 1,
        explanation: 'Syarat kesetimbangan Jembatan Wheatstone adalah hasil kali silang hambatan berhadapan sama besar: R₁·R₄ = R₂·R₃.',
      },
      {
        question: 'Pada simulasi loop Kirchhoff II, jika V₁ = 8 V dan V₂ = 14 V dengan R = 3 Ω, maka besar arus dan arahnya adalah...',
        options: ['2 A searah jarum jam', '2 A berlawanan jarum jam', '7,33 A searah jarum jam', '0 A'],
        correctIndex: 1,
        explanation: 'V₂ (14 V) lebih besar daripada V₁ (8 V), sehingga tegangan netto = 6 V mendorong berlawanan jarum jam: I = 6/3 = 2 A berlawanan jarum jam.',
      },
    ],
    summary: [
      'Rangkaian majemuk diselesaikan dengan kombinasi Kirchhoff I (simpul) dan Kirchhoff II (setiap loop).',
      'Kesesuaian tanda sangat krusial saat menelusuri loop: ikuti arah penelusuran secara konsisten.',
      'Pada Jembatan Wheatstone setimbang (R₁·R₄ = R₂·R₃), resistor tengah dapat diabaikan.',
    ],
  },

  // =========================================================
  // BAB 3: KEMAGNETAN
  // =========================================================
  'lorentz-force': {
    simulationType: 'lorentz-force',
    chapter: 'Bab 3: Kemagnetan',
    title: 'Medan Magnet & Gaya Lorentz',
    tagline: 'Mempelajari gaya belok magnetik pada muatan bergerak dan kawat berarus beserta Kaidah Tangan Kanan.',
    estimatedTime: '18 Menit Baca + 10 Menit Simulasi',
    bigIdea: 'Medan magnet hanya memberi gaya (Gaya Lorentz) pada muatan yang BERGERAK dan tidak sejajar arah medan—dan uniknya, arah gaya itu selalu tegak lurus terhadap gerak dan medan magnetnya!',
    learningObjectives: [
      'Menghitung besar Gaya Lorentz pada muatan bergerak (F = qvB sin θ) dan kawat berarus (F = ILB sin θ).',
      'Menentukan arah Gaya Lorentz menggunakan Kaidah Tangan Kanan untuk muatan (+), muatan (-), dan arus listrik.',
      'Menganalisis lintasan melingkar partikel bermuatan dalam medan magnet homogen (R = mv / qB).',
    ],
    analogy: {
      title: 'Angin Samping yang Membelokkan Sepeda',
      story: 'Jika sepeda diam di parkiran, angin medan magnet tidak memengaruhinya (v = 0 → F = 0). Namun saat sepeda melaju kencang memotong arah medan magnet, muncul gaya tegak lurus dari samping yang membelokkan lintasan sepeda sehingga melengkung membentuk lingkaran, tanpa pernah mempercepat laju sepedanya!',
      connection: 'Gaya Lorentz selalu tegak lurus terhadap kecepatan v, sehingga ia bekerja sebagai gaya sentripetal yang membelokkan partikel menjadi lintasan melingkar.',
    },
    concepts: [
      {
        heading: '1. Gaya Lorentz pada Muatan Bergerak vs Kawat Berarus',
        body: 'Partikel bermuatan q yang bergerak dengan kecepatan v di dalam medan magnet B mengalami Gaya Lorentz sebesar F = |q| · v · B · sin θ, dengan θ adalah sudut antara arah v dan B. Karena arus listrik I di kawat tak lain adalah kumpulan muatan yang bergerak sepanjang L, gaya pada kawat berarus menjadi F = I · L · B · sin θ. Jika v atau I sejajar dengan B (θ = 0° atau 180°), maka sin θ = 0 dan Gaya Lorentz LENYAP!',
        highlight: 'Maksimal saat tegak lurus (θ = 90°, sin 90° = 1); nol saat sejajar (θ = 0°).',
      },
      {
        heading: '2. Kaidah Tangan Kanan (Menentukan Arah F)',
        body: 'Buka telapak tangan kananmu dalam posisi datar: (1) Ibu jari menunjuk arah arus I atau arah kecepatan v muatan POSITIF; (2) Empat jari lurus menunjuk arah medan magnet B (tanda ✕ berarti masuk bidang/layar, tanda • berarti keluar bidang); (3) Arah dorongan telapak tangan adalah arah Gaya Lorentz F! Khusus untuk muatan NEGATIF (seperti elektron), arah F adalah kebalikan dari arah telapak tangan (punggung tangan).',
        highlight: 'Ringkasnya: Ibu jari = v atau I | 4 Jari = B | Telapak tangan = F (untuk q+); balik arahnya jika q negatif!',
      },
      {
        heading: '3. Lintasan Melingkar di Dalam Medan Magnet',
        body: 'Jika partikel bermuatan memasuki medan magnet homogen secara tegak lurus (θ = 90°), gaya Lorentz bertindak sebagai gaya sentripetal: q·v·B = m·v²/R, sehingga jari-jari lintasan melingkarnya adalah R = (m · v) / (q · B). Prinsip ini digunakan di spektrometer massa dan siklotron!',
      },
    ],
    formulas: [
      {
        name: 'Gaya Lorentz pada Muatan Bergerak',
        expression: 'F = |q| · v · B · sin θ',
        variables: [
          { symbol: 'F', meaning: 'Besar Gaya Lorentz', unit: 'Newton (N)' },
          { symbol: 'q', meaning: 'Besar muatan partikel (1 μC = 10⁻⁶ C)', unit: 'Coulomb (C)' },
          { symbol: 'v', meaning: 'Kecepatan gerak muatan', unit: 'm/s' },
          { symbol: 'B', meaning: 'Kuat medan magnet luar', unit: 'Tesla (T)' },
          { symbol: 'θ', meaning: 'Sudut antara vektor v dan B', unit: 'derajat (°)' },
        ],
        readingTip: 'Perhatikan tanda v dan B: pada simulasi, B masuk bidang (✕), jadi selama v berada di bidang layar, sudut terhadap B-bidang atau sudut vektor pengatur memengaruhi komponen tegak lurus.',
      },
      {
        name: 'Gaya Lorentz pada Kawat Berarus & Jari-Jari Lintasan',
        expression: 'F = I · L · B · sin θ   |   R = (m · v) / (q · B)',
        variables: [
          { symbol: 'I', meaning: 'Kuat arus listrik dalam kawat', unit: 'Ampere (A)' },
          { symbol: 'L', meaning: 'Panjang kawat di dalam medan magnet', unit: 'meter (m)' },
          { symbol: 'R', meaning: 'Jari-jari lintasan melingkar partikel', unit: 'meter (m)' },
        ],
        readingTip: 'Makin berat massa partikel atau makin ngebut (m·v besar), lintasan melingkarnya makin lebar (R besar).',
      },
    ],
    simulationGuide: {
      intro: 'Simulasi memiliki dua tab mode: "Muatan Bergerak (q·v·B)" dan "Kawat Berarus (I·L·B)". Medan magnet B digambarkan berupa tanda silang biru (✕) yang berarti masuk menembus layar.',
      visualLegend: [
        { element: 'Tanda Silang Biru (✕)', meaning: 'Medan magnet B berarah MASUK ke dalam bidang layar.' },
        { element: 'Panah Pink (v atau I)', meaning: 'Vektor kecepatan muatan atau arah arus pada kawat.' },
        { element: 'Panah Hijau (F)', meaning: 'Vektor Gaya Lorentz yang tegak lurus terhadap vektor kecepatan/arus.' },
      ],
      experiments: [
        {
          title: 'Misi 1: Membalik Arah Gaya dengan Muatan Negatif',
          steps: 'Pada mode Muatan Bergerak, atur θ = 90°, lalu geser muatan q dari +3 μC menjadi -3 μC.',
          observe: 'Saat q = +3 μC panah hijau F mengarah ke ATAS; saat q = -3 μC panah F langsung berbalik ke BAWAH!',
          whyItHappens: 'Sesuai Kaidah Tangan Kanan, muatan negatif mengalami gaya Lorentz berlawanan arah dengan muatan positif.',
        },
        {
          title: 'Misi 2: Membuktikan Efek Sudut sin(θ)',
          steps: 'Atur θ = 90° lalu turunkan perlahan ke 30° dan 0° (baik pada mode Muatan atau Kawat).',
          observe: 'Pada θ = 30°, gaya F berkurang persis menjadi setengah nilai saat θ = 90° (sin 30° = 0,5). Saat θ = 0°, F = 0 N!',
          whyItHappens: 'Hanya komponen kecepatan/arus yang tegak lurus terhadap medan magnet yang memicu Gaya Lorentz.',
        },
      ],
    },
    misconceptions: [
      {
        myth: 'Medan magnet tetap menarik/mendorong partikel bermuatan meski partikel itu diam.',
        truth: 'Muatan yang diam (v = 0) TIDAK mengalami Gaya Lorentz sama sekali (F = q·0·B = 0).',
        explanation: 'Berbeda dengan medan listrik yang selalu menarik muatan diam, medan magnet hanya bereaksi pada muatan yang sedang bergerak.',
      },
      {
        myth: 'Gaya Lorentz membuat kelajuan partikel bertambah cepat.',
        truth: 'Gaya Lorentz selalu tegak lurus kecepatan, sehingga hanya mengubah ARAH gerak (membelokkan), bukan kelajuannya!',
        explanation: 'Usaha oleh gaya Lorentz nol (W = F·s cos 90° = 0), jadi energi kinetik partikel konstan.',
      },
    ],
    workedExamples: [
      {
        level: 'Dasar',
        title: 'Gaya Lorentz pada Kawat Berarus',
        question: 'Kawat lurus sepanjang 80 cm dialiri arus 5 A dan diletakkan dalam medan magnet homogen 0,4 T membentuk sudut 30° terhadap arah medan magnet. Hitung Gaya Lorentz pada kawat!',
        known: ['L = 80 cm = 0,8 m', 'I = 5 A', 'B = 0,4 T', 'θ = 30° (sin 30° = 0,5)'],
        asked: 'Gaya Lorentz F',
        steps: [
          'F = I · L · B · sin θ',
          'F = 5 · 0,8 · 0,4 · sin 30°',
          'F = 4 · 0,4 · 0,5 = 0,8 Newton',
        ],
        answer: 'F = 0,8 Newton.',
      },
      {
        level: 'Analisis',
        title: 'Gaya Lorentz pada Dua Kawat Sejajar Berarus',
        question: 'Dua kawat lurus panjang sejajar terpisah 10 cm dialiri arus searah masing-masing I₁ = 4 A dan I₂ = 6 A. Hitung gaya per satuan panjang (F/L) dan sifat interaksinya!',
        known: ['a = 10 cm = 0,1 m', 'I₁ = 4 A, I₂ = 6 A (searah)', 'μ₀ = 4π × 10⁻⁷ Wb/(A·m)'],
        asked: 'F/L dan tarik-menarik atau tolak-menolak',
        steps: [
          'Rumus gaya antar 2 kawat sejajar: F/L = (μ₀ · I₁ · I₂) / (2π · a)',
          'F/L = (4π × 10⁻⁷ · 4 · 6) / (2π · 0,1) = (2 × 10⁻⁷ · 24) / 0,1 = 4,8 × 10⁻⁵ N/m',
          'Arus SEARAH pada dua kawat sejajar saling TARIK-MENARIK (kebalikan dari muatan sejenis!).',
        ],
        answer: 'F/L = 4,8 × 10⁻⁵ N/m dan saling tarik-menarik.',
      },
    ],
    quickCheck: [
      {
        question: 'Sebuah elektron bergerak ke arah timur masuk ke medan magnet yang mengarah vertikal ke atas. Ke manakah arah Gaya Lorentz yang dialami elektron?',
        options: ['Ke utara', 'Ke selatan', 'Ke barat', 'Ke bawah'],
        correctIndex: 0,
        explanation: 'Untuk muatan (+) ke timur dan B ke atas, telapak tangan kanan mengarah ke selatan. Karena elektron bermuatan (-), arah gayanya dibalik menjadi ke UTARA.',
      },
      {
        question: 'Dua kawat sejajar dialiri arus yang berlawanan arah akan mengalami interaksi...',
        options: ['Tarik-menarik', 'Tolak-menolak', 'Tidak ada gaya', 'Berputar searah jarum jam'],
        correctIndex: 1,
        explanation: 'Berbeda dengan muatan listrik, dua kawat berarus SEARAH akan tarik-menarik, sedangkan berarus BERLAWANAN arah akan tolak-menolak.',
      },
    ],
    summary: [
      'Gaya Lorentz bekerja hanya jika muatan bergerak tidak sejajar medan magnet: F = qvB sin θ atau F = ILB sin θ.',
      'Gunakan Kaidah Tangan Kanan (ibu jari = v/I, 4 jari = B, telapak = F) dan balikkan arah untuk muatan negatif.',
      'Dua kawat sejajar berarus searah saling tarik-menarik; berlawanan arah saling tolak-menolak.',
    ],
  },

  'magnetic-induction': {
    simulationType: 'magnetic-induction',
    chapter: 'Bab 3: Kemagnetan',
    title: 'Medan Magnet Induksi (Biot–Savart & Ampere)',
    tagline: 'Bagaimana arus listrik menciptakan medan magnet di sekitar kawat lurus, melingkar, dan solenoida.',
    estimatedTime: '18 Menit Baca + 10 Menit Simulasi',
    bigIdea: 'Listrik dan magnet adalah dua sisi mata uang yang sama: setiap kali ada arus listrik mengalir di suatu kawat, di sekeliling kawat itu otomatis lahir medan magnet melingkar yang kekuatannya bergantung pada bentuk kawatnya.',
    learningObjectives: [
      'Menentukan arah medan magnet induksi di sekitar kawat berarus menggunakan kaidah genggaman tangan kanan.',
      'Menghitung induksi magnetik di sekitar kawat lurus panjang, pusat kawat melingkar, serta pusat/ujung solenoida dan toroida.',
      'Membandingkan strategi memperbesar medan magnet pada elektromagnet (lilitan N, arus I, panjang L).',
    ],
    analogy: {
      title: 'Pusaran Air di Sekitar Dayung & Terowongan Angin Solenoida',
      story: 'Saat arus mengalir di kawat lurus, medan magnet melingkari kawat seperti riak pusaran air di sekitar batang dayung yang diputar—makin jauh jaraknya (a), pusarannya makin lemah. Jika kawat itu digulung rapat menjadi kumparan panjang (solenoida), pusaran-pusaran magnet dari setiap lilitan bergabung saling memperkuat di bagian tengah hingga membentuk magnet batang yang sangat kuat!',
      connection: 'Rumus solenoida B = μ₀·N·I / L bergantung pada kerapatan lilitan (N/L) dan arus I—tidak bergantung jarak radial karena di dalamnya medan seragam.',
    },
    concepts: [
      {
        heading: '1. Penemuan Oersted & Kaidah Genggaman Tangan Kanan',
        body: 'Pada 1820, Hans Christian Oersted melihat jarum kompas menyimpang di dekat kawat berarus listrik. Untuk menentukan arah medan magnet B, genggam kawat dengan tangan kananmu: ibu jari menunjuk arah arus listrik (I), maka arah lipatan keempat jari menunjukkan arah garis medan magnet (B) yang melingkari kawat.',
        highlight: 'Khusus kawat melingkar/solenoida, balik perannya: 4 jari melingkar mengikuti arah arus I, maka ibu jari menunjuk kutub UTARA medan magnet di pusat kumparan!',
      },
      {
        heading: '2. Tiga Geometri Utama Medan Magnet Induksi',
        body: 'Dengan Hukum Biot–Savart dan Hukum Ampere diperoleh 3 rumus utama: (1) Kawat lurus panjang: B = μ₀I / (2πa); (2) Pusat kawat melingkar dengan N lilitan: B = μ₀IN / (2r); (3) Di pusat solenoida panjang L dengan N lilitan: B = μ₀NI / L (sedangkan di ujung solenoida nilainya tepat setengahnya: B_ujung = ½ B_pusat).',
      },
      {
        heading: '3. Toroida & Elektromagnet',
        body: 'Jika solenoida dilengkungkan membentuk donat tertutup berjari-jari efektif r_eff, alat itu disebut Toroida dengan medan di sumbunya B = μ₀NI / (2πr_eff). Dengan memasukkan inti besi lunak ke dalam solenoida, kekuatan magnetnya melonjak ratusan kali lipat—itulah prinsip kerja elektromagnet, bel listrik, dan derek pengangkat besi tua.',
      },
    ],
    formulas: [
      {
        name: 'Kawat Lurus Panjang',
        expression: 'B = (μ₀ · I) / (2π · a)',
        variables: [
          { symbol: 'B', meaning: 'Induksi magnetik', unit: 'Tesla (T) atau Wb/m²' },
          { symbol: 'μ₀', meaning: 'Permeabilitas vakum = 4π × 10⁻⁷', unit: 'Wb/(A·m)' },
          { symbol: 'I', meaning: 'Kuat arus listrik', unit: 'Ampere (A)' },
          { symbol: 'a', meaning: 'Jarak tegak lurus titik ke kawat', unit: 'meter (m)' },
        ],
        readingTip: 'Perhatikan faktor 2π pada penyebut kawat lurus—ini memudahkan pencoretan dengan 4π pada μ₀.',
      },
      {
        name: 'Pusat Kawat Melingkar & Solenoida',
        expression: 'Melingkar: B = (μ₀·I·N) / (2·r)   |   Solenoida: B_pusat = (μ₀·N·I) / L',
        variables: [
          { symbol: 'N', meaning: 'Jumlah lilitan (bisa pecahan ½ atau ¼ putaran pada kawat melingkar)', unit: 'lilitan' },
          { symbol: 'r', meaning: 'Jari-jari lingkaran kawat', unit: 'meter (m)' },
          { symbol: 'L', meaning: 'Panjang total kumparan solenoida', unit: 'meter (m)' },
        ],
        readingTip: 'Kawat melingkar TIDAK memiliki π di penyebut; solenoida dipengaruhi kerapatan lilitan N/L.',
      },
    ],
    simulationGuide: {
      intro: 'Simulasi menyediakan tiga tab geometri: Kawat Lurus, Kawat Melingkar, dan Solenoida. Hasilnya ditampilkan dalam satuan × 10⁻⁵ Tesla agar mudah diamati perbandingannya.',
      visualLegend: [
        { element: 'Tab Geometri (Atas)', meaning: 'Mengganti bentuk kawat penghantar dan rumus yang aktif dipakai.' },
        { element: 'Cincin/Garis Medan di Sekitar Kawat', meaning: 'Memperlihatkan pola sebaran medan magnet dan kepadatannya saat parameter digeser.' },
      ],
      experiments: [
        {
          title: 'Misi 1: Kawat Lurus vs Jarak Titik',
          steps: 'Pilih Kawat Lurus. Atur I = 5 A dan jarak a = 0,02 m (2 cm), lalu naikkan menjadi a = 0,04 m dan a = 0,08 m.',
          observe: 'B turun beraturan dari 5,0 × 10⁻⁵ T → 2,5 × 10⁻⁵ T → 1,25 × 10⁻⁵ T.',
          whyItHappens: 'Pada kawat lurus, B berbanding terbalik pangkat 1 terhadap jarak (1/a), berbeda dari Coulomb (1/r²).',
        },
        {
          title: 'Misi 2: Kerapatan Lilitan pada Solenoida',
          steps: 'Pilih Solenoida. Set I = 2 A, N = 200 lilitan, lalu kecilkan panjang L dari 0,80 m menjadi 0,40 m.',
          observe: 'Medan magnet B di pusat solenoida langsung menjadi dua kali lebih besar meskipun jumlah lilitan N tetap!',
          whyItHappens: 'Dengan N tetap tetapi L diperpendek, lilitan menjadi lebih rapat (N/L meningkat 2×) sehingga garis medan di dalam tabung lebih padat.',
        },
      ],
    },
    misconceptions: [
      {
        myth: 'Rumus kawat melingkar dan kawat lurus sama-sama memakai 2π di penyebutnya.',
        truth: 'Kawat lurus memakai 2πa, sedangkan pusat kawat melingkar HANYA memakai 2r (tanpa π)!',
        explanation: 'Pada integrasi Biot-Savart sepanjang busur lingkaran 2πr, faktor 2π pada keliling lingkaran mencoret π di penyebutnya.',
      },
      {
        myth: 'Medan magnet di ujung solenoida sama besar dengan medan di pusatnya.',
        truth: 'Di ujung solenoida, garis medan menyebar keluar sehingga kuat medannya hanya setengah dari pusat: B_ujung = ½ B_pusat.',
        explanation: 'Di pusat solenoida ada lilitan di sisi kiri dan kanan; di ujung hanya ada lilitan di satu sisi.',
      },
    ],
    workedExamples: [
      {
        level: 'Dasar',
        title: 'Medan Magnet Pusat Lingkaran Sebagian Busur',
        question: 'Seutas kawat membentuk busur setengah lingkaran (½ putaran) berjari-jari 10 cm dan dialiri arus 4 A. Berapa induksi magnetik di pusat lingkaran?',
        known: ['N = ½', 'r = 10 cm = 0,1 m', 'I = 4 A', 'μ₀ = 4π × 10⁻⁷'],
        asked: 'Induksi magnetik B di pusat busur',
        steps: [
          'B = (μ₀ · I · N) / (2 · r)',
          'B = (4π × 10⁻⁷ · 4 · 0,5) / (2 · 0,1)',
          'B = (8π × 10⁻⁷) / 0,2 = 4π × 10⁻⁶ T ≈ 1,26 × 10⁻⁵ T',
        ],
        answer: '4π × 10⁻⁶ Tesla.',
      },
      {
        level: 'Analisis',
        title: 'Titik Nol Medan di Antara Dua Kawat Sejajar',
        question: 'Dua kawat lurus sejajar terpisah 12 cm dialiri arus searah: I₁ = 2 A dan I₂ = 4 A. Di manakah letak titik yang medan magnet totalnya nol?',
        known: ['I₁ = 2 A, I₂ = 4 A (searah)', 'Jarak antar kawat = 12 cm', 'Di antara kedua kawat, arah B₁ dan B₂ berlawanan'],
        asked: 'Posisi titik (x dari kawat 1) agar B_total = 0',
        steps: [
          'B₁ = B₂ → (μ₀·I₁)/(2π·x) = (μ₀·I₂)/(2π·(12 - x))',
          'I₁ / x = I₂ / (12 - x) → 2 / x = 4 / (12 - x)',
          '2(12 - x) = 4x → 24 - 2x = 4x → 6x = 24 → x = 4 cm dari kawat 1 (8 cm dari kawat 2)',
        ],
        answer: '4 cm dari kawat I₁ (di antara kedua kawat).',
      },
    ],
    quickCheck: [
      {
        question: 'Sebuah solenoida panjang 50 cm memiliki 1.000 lilitan dialiri arus 2 A. Induksi magnetik di UJUNG solenoida adalah...',
        options: ['1,6π × 10⁻³ T', '8π × 10⁻⁴ T', '4π × 10⁻⁴ T', '2π × 10⁻⁴ T'],
        correctIndex: 1,
        explanation: 'B_pusat = μ₀NI/L = (4π×10⁻⁷ × 1000 × 2)/0,5 = 16π×10⁻⁴ T. Di ujung nilainya setengahnya: B_ujung = 8π × 10⁻⁴ T.',
      },
      {
        question: 'Sebuah kawat vertikal dialiri arus lurus ke ATAS. Jika titik pengamatan P berada tepat di sebelah TIMUR kawat, maka arah medan magnet B di P adalah...',
        options: ['Ke utara', 'Ke selatan', 'Ke barat', 'Ke atas'],
        correctIndex: 0,
        explanation: 'Genggam kawat dengan ibu jari ke atas; di sisi kanan (timur) kawat, keempat jari Anda mengarah masuk ke depan (utara).',
      },
    ],
    summary: [
      'Arah medan magnet induksi ditentukan dengan kaidah genggaman tangan kanan.',
      'Kawat lurus: B = μ₀I/(2πa); Lingkaran: B = μ₀IN/(2r); Solenoida pusat: B = μ₀NI/L.',
      'Pada titik ujung solenoida, besar medan magnet selalu ½ dari medan di pusatnya.',
    ],
  },

  'ggl-induksi': {
    simulationType: 'ggl-induksi',
    chapter: 'Bab 3: Kemagnetan',
    title: 'Fluks Magnetik, Hukum Faraday & Hukum Lenz',
    tagline: 'Bagaimana perubahan medan magnet dapat melahirkan tegangan listrik (GGL Induksi) tanpa baterai!',
    estimatedTime: '18 Menit Baca + 10 Menit Simulasi',
    bigIdea: 'Magnet yang DIAM di dalam kumparan tidak akan pernah menyalakan lampu. Listrik induksi hanya lahir ketika jumlah garis medan magnet (Fluks Φ) yang menembus kumparan BERUBAH terhadap waktu!',
    learningObjectives: [
      'Menghitung fluks magnetik Φ = B · A · cos θ dan mengidentifikasi sudut θ terhadap garis normal.',
      'Menerapkan Hukum Faraday (ε = -N · ΔΦ/Δt) dan GGL kawat meluncur (ε = B·l·v) untuk menghitung tegangan induksi.',
      'Menentukan arah arus induksi menggunakan Hukum Lenz ("melawan perubahan penyebabnya").',
    ],
    analogy: {
      title: 'Pintu Putar yang Menolak Perubahan Arus Pengunjung',
      story: 'Bayangkan kumparan itu seperti penjaga yang sangat menyukai zona nyaman (status quo). Jika kamu tiba-tiba mendorong kutub Utara magnet masuk mendekatinya, kumparan panik dan segera menciptakan kutub Utara di depannya untuk menolak magnet itu. Sebaliknya, jika magnet kamu tarik menjauh, kumparan membuat kutub Selatan untuk menahan kepergiannya!',
      connection: 'Sifat "keras kepala" melawan perubahan fluks itulah Hukum Lenz—yang dinyatakan oleh tanda minus (-) pada rumus Faraday ε = -N(dΦ/dt).',
    },
    concepts: [
      {
        heading: '1. Fluks Magnetik (Φ)',
        body: 'Fluks magnetik adalah banyaknya garis medan magnet yang menembus suatu permukaan seluas A secara tegak lurus: Φ = B · A · cos θ. Hati-hati: θ adalah sudut antara medan magnet B dan GARIS NORMAL bidang (tegak lurus permukaan kumparan), BUKAN sudut terhadap bidangnya!',
        highlight: 'Jika B menembus bidang tegak lurus (sejajar normal), θ = 0° sehingga fluks maksimal (Φ = B·A). Jika B sejajar bidang, θ = 90° sehingga Φ = 0.',
      },
      {
        heading: '2. Hukum Induksi Faraday',
        body: 'Michael Faraday menemukan bahwa besarnya Gaya Gerak Listrik (GGL) induksi ε sebanding dengan jumlah lilitan (N) dan laju perubahan fluks magnetik (ΔΦ/Δt): ε = -N (ΔΦ / Δt) atau dalam kalkulus ε = -N (dΦ/dt). Perubahan fluks bisa terjadi karena 3 hal: (a) kekuatan B berubah, (b) luas A kumparan berubah (misal kawat meluncur di rel), atau (c) sudut θ berubah (kumparan berputar seperti generator).',
      },
      {
        heading: '3. Hukum Lenz & GGL Kawat Meluncur',
        body: 'Tanda negatif pada Hukum Faraday merangkum Hukum Lenz: arah arus induksi selalu sedemikian rupa sehingga menghasilkan medan magnet baru yang MELAWAN perubahan fluks penyebabnya. Untuk kasus kawat lurus sepanjang l yang digerakkan dengan kecepatan v memotong medan magnet homogen B, luas sapuannya ΔA = l·v·Δt sehingga muncul GGL ε = B · l · v · sin α.',
      },
    ],
    formulas: [
      {
        name: 'Fluks Magnetik & Hukum Faraday–Lenz',
        expression: 'Φ = B · A · cos θ   |   ε = -N · (ΔΦ / Δt)',
        variables: [
          { symbol: 'Φ', meaning: 'Fluks magnetik', unit: 'Weber (Wb)' },
          { symbol: 'B', meaning: 'Induksi magnetik', unit: 'Tesla (T)' },
          { symbol: 'A', meaning: 'Luas penampang kumparan', unit: 'm²' },
          { symbol: 'θ', meaning: 'Sudut antara B dan garis normal bidang', unit: 'derajat (°)' },
          { symbol: 'ε', meaning: 'GGL Induksi', unit: 'Volt (V)' },
        ],
        readingTip: 'Makin cepat magnet digerakkan (Δt kecil atau ΔΦ/Δt besar) dan makin banyak lilitan N, makin besar tegangan ε yang lahir.',
      },
      {
        name: 'GGL Induksi pada Kawat Meluncur',
        expression: 'ε = B · l · v · sin α',
        variables: [
          { symbol: 'l', meaning: 'Panjang kawat konduktor yang memotong medan', unit: 'meter (m)' },
          { symbol: 'v', meaning: 'Kelajuan kawat bergerak', unit: 'm/s' },
          { symbol: 'α', meaning: 'Sudut antara v dan arah B (umumnya 90°)', unit: 'derajat (°)' },
        ],
        readingTip: 'Jika kawat berhenti (v = 0), ε langsung nol meskipun medan B sangat kuat!',
      },
    ],
    simulationGuide: {
      intro: 'Simulasi menyediakan dua eksperimen Faraday: (1) Kawat Meluncur di atas rel (ε = B·l·v) dan (2) Magnet Bergerak masuk ke kumparan (ε = N·ΔΦ/Δt), lengkap dengan jarum galvanometer.',
      visualLegend: [
        { element: 'Jarum Galvanometer', meaning: 'Menyimpang proporsional dengan besarnya tegangan GGL Induksi (ε) yang tercipta.' },
        { element: 'Kawat Meluncur vs Kumparan', meaning: 'Menunjukkan dua cara mengubah fluks: memperluas area sapuan A (kawat meluncur) atau mengubah B yang menembus lilitan N.' },
      ],
      experiments: [
        {
          title: 'Misi 1: Pengaruh Kecepatan pada Kawat Meluncur',
          steps: 'Pada mode Kawat Meluncur, tetapkan B = 1,0 T dan l = 0,5 m. Naikkan kecepatan v dari 2 m/s ke 8 m/s.',
          observe: 'GGL ε naik 4 kali lipat dari 1,0 V ke 4,0 V dan jarum galvanometer menyimpang jauh lebih tajam.',
          whyItHappens: 'Kawat menyapu lebih banyak garis gaya magnet tiap detik (ΔA/Δt = l·v lebih besar), sehingga ΔΦ/Δt membesar.',
        },
        {
          title: 'Misi 2: Menggandakan Lilitan pada Hukum Faraday',
          steps: 'Pindah ke mode Magnet & Kumparan. Ubah jumlah lilitan N dari 100 menjadi 400 dengan kecepatan magnet tetap.',
          observe: 'GGL Induksi langsung melompat 4 kali lebih besar.',
          whyItHappens: 'Setiap lilitan kawat bertindak seperti baterai kecil yang tersusun seri, sehingga total GGL adalah N kali GGL satu lilitan.',
        },
      ],
    },
    misconceptions: [
      {
        myth: 'Asal ada magnet kuat di dekat kumparan, arus listrik akan terus mengalir meskipun magnetnya diam.',
        truth: 'Arus induksi HANYA muncul saat terjadi PERUBAHAN fluks (magnet/kumparan bergerak relatif atau kuat medan berubah).',
        explanation: 'Jika magnet diam di dalam kumparan, ΔΦ/Δt = 0 sehingga ε = 0 V.',
      },
      {
        myth: 'Sudut θ pada rumus fluks Φ = B·A·cos θ adalah sudut antara medan magnet dengan permukaan kawat.',
        truth: 'θ adalah sudut antara medan magnet B dengan garis NORMAL (tegak lurus permukaan bidang).',
        explanation: 'Jika soal menyebut sudut 30° terhadap BIDANG kumparan, maka θ terhadap garis normal adalah 90° - 30° = 60°!',
      },
    ],
    workedExamples: [
      {
        level: 'Dasar',
        title: 'GGL Induksi Kawat Meluncur',
        question: 'Kawat sepanjang 40 cm digerakkan dengan kecepatan 6 m/s memotong tegak lurus medan magnet 0,5 T. Jika rangkaian rel memiliki hambatan total 2 Ω, hitung GGL induksi dan kuat arusnya!',
        known: ['l = 40 cm = 0,4 m', 'v = 6 m/s', 'B = 0,5 T', 'R = 2 Ω'],
        asked: 'GGL ε dan arus induksi I',
        steps: [
          'ε = B · l · v = 0,5 · 0,4 · 6 = 1,2 Volt',
          'I = ε / R = 1,2 / 2 = 0,6 Ampere',
        ],
        answer: 'ε = 1,2 Volt dan I = 0,6 Ampere.',
      },
      {
        level: 'Analisis',
        title: 'Perubahan Fluks Fungsi Waktu (Turunan)',
        question: 'Sebuah kumparan 100 lilitan ditembus fluks magnetik yang berubah terhadap waktu mengikuti persamaan Φ(t) = (2t² + 4t + 5) mWb. Hitung besar GGL induksi pada saat t = 2 sekon!',
        known: ['N = 100 lilitan', 'Φ(t) = (2t² + 4t + 5) × 10⁻³ Wb', 't = 2 s'],
        asked: 'Besar GGL induksi |ε| pada t = 2 s',
        steps: [
          'Turunkan fluks terhadap waktu: dΦ/dt = (4t + 4) × 10⁻³ Wb/s',
          'Pada t = 2 s: dΦ/dt = (4(2) + 4) × 10⁻³ = 12 × 10⁻³ Wb/s',
          '|ε| = N · |dΦ/dt| = 100 × 12 × 10⁻³ = 1,2 Volt',
        ],
        answer: '1,2 Volt.',
      },
    ],
    quickCheck: [
      {
        question: 'Sebuah kumparan seluas 0,02 m² berada dalam medan magnet 0,5 T yang arahnya membentuk sudut 60° terhadap BIDANG kumparan. Fluks magnetik yang menembus kumparan adalah...',
        options: ['5 × 10⁻³ Wb', '8,66 × 10⁻³ Wb', '1 × 10⁻² Wb', '0 Wb'],
        correctIndex: 1,
        explanation: 'Sudut terhadap garis normal θ = 90° - 60° = 30°. Maka Φ = B·A·cos 30° = 0,5 · 0,02 · (½√3) ≈ 8,66 × 10⁻³ Wb.',
      },
      {
        question: 'Jika kutub Utara magnet batang digerakkan MASUK mendekati mulut kumparan, sisi kumparan yang menghadap magnet akan membentuk...',
        options: ['Kutub Selatan untuk menarik magnet', 'Kutub Utara untuk menolak magnet', 'Medan listrik netral', 'Arus searah tetap'],
        correctIndex: 1,
        explanation: 'Menurut Hukum Lenz, kumparan melawan pertambahan fluks masuk dengan menciptakan kutub Utara yang menolak gerakan magnet tersebut.',
      },
    ],
    summary: [
      'Fluks magnetik Φ = B·A·cos θ menggunakan sudut θ terhadap garis normal bidang.',
      'GGL induksi lahir hanya bila fluks berubah: ε = -N·(ΔΦ/Δt) atau ε = B·l·v untuk kawat bergerak.',
      'Hukum Lenz menjelaskan arah arus induksi selalu menentang perubahan fluks penyebabnya.',
    ],
  },

  'generator-transformer': {
    simulationType: 'generator-transformer',
    chapter: 'Bab 3: Kemagnetan',
    title: 'Generator AC & Transformator (Trafo)',
    tagline: 'Mengubah gerak putar turbin menjadi listrik PLN dan menaikkan/menurunkan tegangan dengan aman.',
    estimatedTime: '18 Menit Baca + 10 Menit Simulasi',
    bigIdea: 'Generator memutar kumparan di dalam medan magnet sehingga fluks berubah secara sinusoidal dan menghasilkan listrik AC (ε = NBAω sin ωt); Transformator lalu memanfaatkan induksi timbal-balik antar dua kumparan untuk menaikkan atau menurunkan tegangan AC tanpa bagian bergerak!',
    learningObjectives: [
      'Menghitung GGL maksimum dan GGL sesaat pada Generator AC dari parameter N, B, A, dan ω.',
      'Membedakan trafo Step-Up (menaikkan tegangan) dan Step-Down (menurunkan tegangan) dari rasio lilitannya.',
      'Menghitung tegangan, arus, dan efisiensi transformator tidak ideal (η < 100%).',
    ],
    analogy: {
      title: 'Kincir Air Pembangkit Listrik & Gir Sepeda Listrik',
      story: 'Generator ibarat kincir yang memutar kumparan terus-menerus di antara kutub magnet—saat kumparan tegak lurus medan fluksnya penuh, saat mendatar fluksnya nol, sehingga menghasilkan gelombang tegangan naik-turun (AC). Sedangkan Transformator ibarat sistem transmisi gir sepeda: Step-Up menaikkan tegangan (seperti kecepatan tinggi dengan tenaga/arus kecil agar tak rugi panas di kabel SUTET), lalu Step-Down menurunkannya kembali ke 220 V agar aman masuk ke stopkontak rumah.',
      connection: 'Pada trafo ideal, daya tetap (Vp·Ip = Vs·Is): jika tegangan dinaikkan 10× lipat, arus otomatis turun menjadi 1/10-nya!',
    },
    concepts: [
      {
        heading: '1. Prinsip Kerja Generator AC',
        body: 'Ketika kumparan berluas A dengan N lilitan diputar dengan kecepatan sudut ω = 2πf di dalam medan magnet B, sudutnya berubah terus (θ = ωt) sehingga fluksnya Φ(t) = B·A·cos(ωt). Turunannya menghasilkan GGL induksi bolak-balik: ε(t) = N·B·A·ω · sin(ωt), dengan amplitudo maksimum ε_max = N · B · A · ω.',
        highlight: 'Agar generator menghasilkan tegangan maksimal lebih besar, perbanyak lilitan (N), kuatkan magnet (B), perbesar luas (A), atau putar lebih cepat (ω).',
      },
      {
        heading: '2. Transformator Ideal: Step-Up vs Step-Down',
        body: 'Transformator terdiri dari kumparan Primer (N_p) dan kumparan Sekunder (N_s) yang dililitkan pada inti besi berlapis-lapis. Karena fluks berubah di inti besi sama-sama menembus kedua kumparan, perbandingan tegangannya persis sebanding dengan jumlah lilitan: V_p / V_s = N_p / N_s. Trafo Step-Up memiliki N_s > N_p (V_s > V_p, I_s < I_p); Trafo Step-Down memiliki N_s < N_p (V_s < V_p, I_s > I_p).',
        highlight: 'Trafo HANYA bekerja pada arus bolak-balik (AC)! Jika diberi arus DC konstan, tidak ada perubahan fluks sehingga V_s = 0 V.',
      },
      {
        heading: '3. Efisiensi Transformator (η)',
        body: 'Pada trafo nyata, selalu ada sebagian kecil energi yang hilang menjadi panas (akibat hambatan kawat dan arus pusar/eddy current pada inti besi), sehingga daya keluaran lebih kecil dari daya masukan: η = (P_s / P_p) × 100% = [(V_s · I_s) / (V_p · I_p)] × 100%.',
      },
    ],
    formulas: [
      {
        name: 'GGL Generator AC',
        expression: 'ε(t) = ε_max · sin(ωt)   dengan   ε_max = N · B · A · ω',
        variables: [
          { symbol: 'ε_max', meaning: 'Tegangan puncak / maksimum generator', unit: 'Volt (V)' },
          { symbol: 'N', meaning: 'Jumlah lilitan kumparan rotor', unit: 'lilitan' },
          { symbol: 'B', meaning: 'Kuat medan magnet stator', unit: 'Tesla (T)' },
          { symbol: 'A', meaning: 'Luas penampang kumparan', unit: 'm²' },
          { symbol: 'ω', meaning: 'Kecepatan sudut putaran (2πf)', unit: 'rad/s' },
        ],
        readingTip: 'Keempat faktor N, B, A, ω berbanding lurus terhadap ε_max.',
      },
      {
        name: 'Persamaan & Efisiensi Transformator',
        expression: 'V_p / V_s = N_p / N_s   |   η = (P_s / P_p) × 100% = (V_s·I_s) / (V_p·I_p) × 100%',
        variables: [
          { symbol: 'V_p, V_s', meaning: 'Tegangan kumparan primer dan sekunder', unit: 'Volt (V)' },
          { symbol: 'N_p, N_s', meaning: 'Jumlah lilitan primer dan sekunder', unit: 'lilitan' },
          { symbol: 'I_p, I_s', meaning: 'Arus primer dan sekunder', unit: 'Ampere (A)' },
          { symbol: 'η', meaning: 'Efisiensi transformator (100% jika ideal)', unit: 'persen (%)' },
        ],
        readingTip: 'Pada trafo tidak ideal, gunakan rumus efisiensi η terlebih dahulu untuk menghubungkan arus I_p dan I_s—JANGAN langsung memakai N_p/N_s = I_s/I_p jika η < 100%!',
      },
    ],
    simulationGuide: {
      intro: 'Simulasi punya dua tab perangkat: Generator AC (rotasi kumparan dalam medan magnet) dan Transformator (perbandingan lilitan Primer vs Sekunder).',
      visualLegend: [
        { element: 'Kumparan Berputar (Generator)', meaning: 'Mengilustrasikan perubahan sudut θ = ωt yang memproduksi gelombang tegangan AC.' },
        { element: 'Kumparan Kiri (N_p) & Kanan (N_s) pada Trafo', meaning: 'Membandingkan jumlah lilitan input dan output di atas inti besi.' },
      ],
      experiments: [
        {
          title: 'Misi 1: Kecepatan Putar Generator & Tegangan Maksimum',
          steps: 'Pada mode Generator AC, atur N = 200, B = 0,8 T, A = 0,04 m². Bandingkan E_max saat ω = 25 rad/s dan ω = 50 rad/s.',
          observe: 'E_max tepat berlipat dua dari 160 V menjadi 320 V saat putaran dipercepat 2×.',
          whyItHappens: 'Karena ε_max = NBAω, mempercepat putaran mempercepat laju perubahan fluks secara linear.',
        },
        {
          title: 'Misi 2: Mengubah Trafo Step-Down Menjadi Step-Up',
          steps: 'Pindah ke mode Transformator. Set V_p = 220 V, N_p = 500. Geser N_s dari 250 ke 1.000.',
          observe: 'Saat N_s = 250 (< N_p), V_s = 110 V (Step-Down). Saat N_s = 1.000 (> N_p), V_s = 440 V (Step-Up).',
          whyItHappens: 'Rasio tegangan V_s/V_p mengikuti tepat rasio jumlah lilitan N_s/N_p.',
        },
      ],
    },
    misconceptions: [
      {
        myth: 'Transformator Step-Up menciptakan energi baru karena tegangannya naik.',
        truth: 'Energi dan daya tidak bertambah! Saat tegangan V_s naik 2×, arus I_s justru turun ½× sehingga daya V·I tetap sama (atau lebih kecil jika η < 100%).',
        explanation: 'Trafo hanya mentransfer daya dari satu tingkat tegangan ke tingkat tegangan lain.',
      },
      {
        myth: 'Rumus I_s / I_p = N_p / N_s selalu berlaku pada semua transformator.',
        truth: 'Hanya berlaku pada trafo IDEAL (η = 100%). Jika efisiensi diketahui misal 80%, wajib hitung dari P_s = η · P_p!',
        explanation: 'Jika η = 80%, maka V_s·I_s = 0,8 · V_p·I_p.',
      },
    ],
    workedExamples: [
      {
        level: 'Dasar',
        title: 'Menghitung Tegangan Puncak Generator',
        question: 'Generator memiliki 500 lilitan berbentuk persegi seluas 0,02 m² diputar dengan frekuensi 50 Hz dalam medan magnet 0,1 T. Hitung GGL maksimum yang dihasilkan!',
        known: ['N = 500', 'A = 0,02 m²', 'f = 50 Hz → ω = 2πf = 100π rad/s', 'B = 0,1 T'],
        asked: 'GGL maksimum ε_max',
        steps: [
          'ε_max = N · B · A · ω',
          'ε_max = 500 · 0,1 · 0,02 · 100π = 100π V ≈ 314,16 Volt',
        ],
        answer: '100π Volt (≈ 314,16 V).',
      },
      {
        level: 'Analisis',
        title: 'Arus Primer pada Transformator Tidak Ideal',
        question: 'Sebuah transformator memiliki efisiensi 80% digunakan untuk menyalakan lampu 44 V, 2 A pada kumparan sekundernya. Jika kumparan primer dihubungkan ke PLN 220 V, hitung kuat arus primer (I_p)!',
        known: ['η = 80% = 0,8', 'V_s = 44 V, I_s = 2 A', 'V_p = 220 V'],
        asked: 'Arus primer I_p',
        steps: [
          'Daya sekunder: P_s = V_s · I_s = 44 · 2 = 88 Watt',
          'η = P_s / P_p → 0,8 = 88 / P_p → P_p = 88 / 0,8 = 110 Watt',
          'P_p = V_p · I_p → 110 = 220 · I_p → I_p = 0,5 Ampere',
        ],
        answer: 'I_p = 0,5 Ampere.',
      },
    ],
    quickCheck: [
      {
        question: 'Sebuah transformator ideal memiliki lilitan primer 400 dan sekunder 1.200. Jika dihubungkan ke sumber AC 100 V dan menarik arus primer 3 A, maka tegangan dan arus sekundernya berturut-turut adalah...',
        options: ['300 V dan 9 A', '300 V dan 1 A', '33,3 V dan 9 A', '300 V dan 3 A'],
        correctIndex: 1,
        explanation: 'V_s = 100 × (1200/400) = 300 V. Karena ideal (daya sama): 100 × 3 = 300 × I_s → I_s = 1 A.',
      },
      {
        question: 'Apa yang terjadi jika baterai DC 12 V dihubungkan langsung ke kumparan primer sebuah transformator?',
        options: [
          'Tegangan sekunder keluar lebih besar',
          'Tegangan sekunder bernilai 0 V secara kontinu',
          'Trafo menjadi generator AC',
          'Efisiensi trafo menjadi 100%',
        ],
        correctIndex: 1,
        explanation: 'Arus DC konstan menghasilkan fluks magnetik yang konstan (ΔΦ/Δt = 0), sehingga tidak menginduksi tegangan kontinu pada kumparan sekunder.',
      },
    ],
    summary: [
      'Generator AC mengubah gerak rotasi menjadi tegangan sinusoidal ε(t) = NBAω sin(ωt).',
      'Trafo bekerja berdasarkan induksi elektromagnetik hanya pada arus AC: V_p/V_s = N_p/N_s.',
      'Pada trafo tidak ideal, gunakan persamaan daya efisiensi η = (V_s·I_s)/(V_p·I_p) × 100%.',
    ],
  },
};
