export interface AdabScenario {
  id: string;
  title: string;
  icon: string;
  story: string;
  question: string;
  options: { text: string; isGood: boolean; feedback: string }[];
  sunnahTip: string;
}

export const ADAB_SCENARIOS: AdabScenario[] = [
  {
    id: 'adab-makan',
    title: 'Adab Sebelum & Saat Makan',
    icon: '🍽️',
    story: 'Adik baru pulang bermain dan melihat ada kue lezat di meja makan. Perutnya sudah lapar sekali!',
    question: 'Apa yang sebaiknya dilakukan sebelum menyuap kue?',
    options: [
      {
        text: 'Cuci tangan, duduk, baca Bismillah, dan makan dengan tangan kanan.',
        isGood: true,
        feedback: 'MasyaAllah pintar! Rasulullah ﷺ mengajarkan kita makan sambil duduk, membaca Bismillah, dan memakai tangan kanan.',
      },
      {
        text: 'Langsung ambil sambil berdiri dan makan dengan tangan kiri.',
        isGood: false,
        feedback: 'Ups, kurang tepat ya. Yuk biasakan cuci tangan, duduk, baca doa, dan pakai tangan kanan!',
      },
    ],
    sunnahTip: 'Jangan lupa habiskan makanan tanpa tersisa dan ucapkan Alhamdulillah setelah selesai.',
  },
  {
    id: 'adab-salam',
    title: 'Adab Bertemu & Mengucap Salam',
    icon: '👋',
    story: 'Pagi ini Adik bertemu Ibu Guru dan teman-teman di depan pintu kelas.',
    question: 'Bagaimana sikap muslim cilik yang baik?',
    options: [
      {
        text: 'Tersenyum ramah dan mengucap "Assalamu-alaikum".',
        isGood: true,
        feedback: 'Hebat! Senyum kepada saudara adalah sedekah, dan salam menyebarkan kasih sayang.',
      },
      {
        text: 'Lewat saja sambil menunduk tanpa menyapa.',
        isGood: false,
        feedback: 'Ayo lebih berani menyapa dengan senyum dan salam agar teman dan guru senang!',
      },
    ],
    sunnahTip: 'Ucapkan "Assalamu-alaikum warahmatullah" saat bertemu dan masuk rumah.',
  },
  {
    id: 'adab-orangtua',
    title: 'Adab Kepada Ayah & Bunda',
    icon: '❤️',
    story: 'Bunda sedang merapikan baju dan meminta tolong Adik untuk mengambilkan keranjang.',
    question: 'Apa jawaban yang paling baik?',
    options: [
      {
        text: 'Segera membantu dengan wajah ceria dan berkata "Baik, Bunda!"',
        isGood: true,
        feedback: 'Alhamdulillah! Berbakti dan berkata lembut kepada orang tua membuat Allah ridha kepada kita.',
      },
      {
        text: 'Menolak sambil berteriak karena sedang main game.',
        isGood: false,
        feedback: 'Tidak boleh berkata kasar atau membentak orang tua ya. Yuk bantu Bunda dulu!',
      },
    ],
    sunnahTip: 'Jangan berkata "Ah" atau membantah orang tua, dan selalu doakan mereka setiap hari.',
  },
  {
    id: 'adab-tidur',
    title: 'Adab Sebelum Tidur',
    icon: '🛏️',
    story: 'Jam sudah menunjukkan pukul 9 malam. Waktunya tidur agar besok bisa bangun Subuh.',
    question: 'Apa kebiasaan baik sebelum memejamkan mata?',
    options: [
      {
        text: 'Berwudhu, bersihkan tempat tidur, baca doa tidur, dan miring ke kanan.',
        isGood: true,
        feedback: 'Luar biasa! Itu adalah sunnah Rasulullah ﷺ sebelum tidur agar tidur kita dijaga Allah.',
      },
      {
        text: 'Tidur tengkurap sambil terus menonton video sampai ketiduran.',
        isGood: false,
        feedback: 'Matikan layar sebelum tidur, berwudhu, dan baca doa agar tidur nyenyak dan berkah.',
      },
    ],
    sunnahTip: 'Baca juga Surah Al-Ikhlas, Al-Falaq, dan An-Nas sebelum tidur.',
  },
];
