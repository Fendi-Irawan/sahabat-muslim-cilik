export interface SirahStory {
  id: string;
  title: string;
  era: string;
  icon: string;
  summary: string;
  lesson: string;
  quizQuestion: string;
  quizOptions: string[];
  quizCorrectIndex: number;
}

export const SIRAH_STORIES: SirahStory[] = [
  {
    id: 'tahun-gajah',
    title: 'Kelahiran Nabi ﷺ & Tahun Gajah',
    era: 'Makkah · 570 M',
    icon: '🐘',
    summary:
      'Nabi Muhammad ﷺ lahir di Makkah pada hari Senin, 12 Rabiul Awal di Tahun Gajah. Saat itu pasukan Abrahah yang menunggang gajah hendak merusak Ka-bah, namun Allah melindungi Ka-bah dengan mengirimkan burung Ababil.',
    lesson: 'Allah selalu melindungi rumah-Nya dan menolong orang-orang yang beriman.',
    quizQuestion: 'Burung apa yang Allah kirimkan untuk menjaga Ka-bah dari pasukan bergajah?',
    quizOptions: ['Burung Hud-hud', 'Burung Ababil', 'Burung Merpati'],
    quizCorrectIndex: 1,
  },
  {
    id: 'al-amin',
    title: 'Gelar Al-Amin (Yang Terpercaya)',
    era: 'Masa Muda Nabi ﷺ',
    icon: '🤝',
    summary:
      'Sejak muda, Nabi Muhammad ﷺ terkenal sangat jujur, amanah, dan tidak pernah berbohong. Penduduk Makkah memberi beliau gelar "Al-Amin" yang artinya orang yang paling dapat dipercaya.',
    lesson: 'Anak muslim harus selalu berkata jujur dan menjaga amanah seperti Rasulullah ﷺ.',
    quizQuestion: 'Apa arti dari gelar "Al-Amin" yang diberikan kepada Nabi Muhammad ﷺ?',
    quizOptions: ['Yang Paling Kaya', 'Yang Terpercaya', 'Yang Paling Kuat'],
    quizCorrectIndex: 1,
  },
  {
    id: 'gua-hira',
    title: 'Wahyu Pertama di Gua Hira',
    era: 'Kenabian · Usia 40 Tahun',
    icon: '🏔️',
    summary:
      'Di Gua Hira, Malaikat Jibril datang menyampaikan wahyu pertama yaitu Surah Al-Alaq ayat 1–5 yang dimulai dengan kata "Iqra" (Bacalah). Sejak saat itu Nabi Muhammad ﷺ menjadi utusan Allah untuk seluruh umat manusia.',
    lesson: 'Islam sangat mencintai ilmu pengetahuan. Yuk rajin membaca dan belajar!',
    quizQuestion: 'Apa kata pertama dalam wahyu yang diterima Nabi Muhammad ﷺ di Gua Hira?',
    quizOptions: ['Iqra (Bacalah)', 'Shalli (Shalatlah)', 'Sujudlah'],
    quizCorrectIndex: 0,
  },
  {
    id: 'isra-miraj',
    title: "Isra' Mi'raj & Perintah Shalat",
    era: 'Makkah ke Sidratul Muntaha',
    icon: '🌌',
    summary:
      "Dalam satu malam, Allah memperjalankan Nabi Muhammad ﷺ dari Masjidil Haram ke Masjidil Aqsha (Isra'), lalu naik ke langit ketujuh (Mi'raj). Di sanalah Allah memberikan perintah shalat 5 waktu.",
    lesson: 'Shalat 5 waktu adalah hadiah istimewa langsung dari Allah untuk umat Islam.',
    quizQuestion: 'Ibadah wajib apa yang diterima Nabi ﷺ saat peristiwa Isra Mi-raj?',
    quizOptions: ['Puasa Ramadhan', 'Shalat 5 Waktu', 'Zakat Fitrah'],
    quizCorrectIndex: 1,
  },
  {
    id: 'hijrah-madinah',
    title: 'Hijrah ke Madinah & Persaudaraan',
    era: 'Madinah · 1 Hijriah',
    icon: '🕌',
    summary:
      'Nabi Muhammad ﷺ bersama Abu Bakar Ash-Shiddiq berhijrah ke Madinah. Penduduk Madinah (kaum Anshar) menyambut dengan gembira dan lagu "Thala-al Badru Alaina", lalu membangun Masjid Nabawi.',
    lesson: 'Sesama muslim adalah saudara yang saling membantu dan menyayangi.',
    quizQuestion: 'Siapa sahabat setia yang menemani Nabi ﷺ saat berhijrah ke Madinah?',
    quizOptions: ['Abu Bakar Ash-Shiddiq', 'Khalid bin Walid', 'Bilal bin Rabah'],
    quizCorrectIndex: 0,
  },
];
