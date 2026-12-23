export interface TajwidChapter {
  id: string;
  title: string;
  color: string;
  ruleSummary: string;
  letters: string;
  exampleArabic: string;
  exampleLatin: string;
  explanation: string;
  quizQuestion: string;
  quizOptions: string[];
  quizCorrectIndex: number;
}

export const TAJWID_CHAPTERS: TajwidChapter[] = [
  {
    id: 'idzhar',
    title: 'Idzhar Halqi (Jelas)',
    color: '#087F78',
    ruleSummary: 'Nun sukun (نْ) atau tanwin dibaca JELAS tanpa dengung.',
    letters: 'ء هـ ع ح غ خ',
    exampleArabic: 'مَنْ خَشِيَ',
    exampleLatin: 'Man khasyiya',
    explanation: 'Karena nun sukun bertemu huruf Kha (خ), maka dibaca jelas "man" tanpa didengungkan.',
    quizQuestion: 'Manakah yang termasuk huruf Idzhar Halqi?',
    quizOptions: ['ب (Ba)', 'ع (Ain)', 'م (Mim)'],
    quizCorrectIndex: 1,
  },
  {
    id: 'idgham-bighunnah',
    title: 'Idgham Bighunnah (Masuk + Dengung)',
    color: '#D97706',
    ruleSummary: 'Nun sukun atau tanwin masuk ke huruf berikutnya disertai dengung 2 harakat.',
    letters: 'ي ن م و',
    exampleArabic: 'مَن يَقُولُ',
    exampleLatin: 'May-yaqulu',
    explanation: 'Nun sukun bertemu Ya (ي), suaranya melebur dan berdengung.',
    quizQuestion: 'Bagaimana cara membaca Idgham Bighunnah?',
    quizOptions: ['Jelas tanpa dengung', 'Melebur dan berdengung', 'Memantul'],
    quizCorrectIndex: 1,
  },
  {
    id: 'iqlab',
    title: 'Iqlab (Berubah Jadi Mim)',
    color: '#2563EB',
    ruleSummary: 'Nun sukun atau tanwin bertemu Ba (ب) berubah bunyinya menjadi Mim (م) berdengung.',
    letters: 'ب',
    exampleArabic: 'مِنْ بَعْدِ',
    exampleLatin: "Mim-ba'di",
    explanation: 'Nun sukun bertemu Ba (ب) dibaca seperti huruf Mim dengan dengung ringan.',
    quizQuestion: 'Hukum Iqlab terjadi jika nun sukun bertemu huruf...',
    quizOptions: ['ب (Ba)', 'ت (Ta)', 'ل (Lam)'],
    quizCorrectIndex: 0,
  },
  {
    id: 'ikhfa',
    title: 'Ikhfa Haqiqi (Samar)',
    color: '#7C3AED',
    ruleSummary: 'Nun sukun atau tanwin dibaca samar-samar dengan dengung 2 harakat.',
    letters: 'ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك',
    exampleArabic: 'مِنْ شَرِّ',
    exampleLatin: 'Ming-syarri',
    explanation: 'Pada Surah Al-Falaq, nun sukun bertemu Syin (ش) dibaca samar.',
    quizQuestion: 'Pada kata مِنْ شَرِّ, nun sukun bertemu ش hukumnya adalah...',
    quizOptions: ['Idzhar', 'Ikhfa Haqiqi', 'Iqlab'],
    quizCorrectIndex: 1,
  },
  {
    id: 'qalqalah',
    title: 'Qalqalah (Memantul)',
    color: '#D7261E',
    ruleSummary: 'Huruf dibaca memantul ketika berharakat sukun atau waqaf.',
    letters: 'ق ط ب ج د (Baju Di Thoqo)',
    exampleArabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ',
    exampleLatin: 'Qul huwallahu ahad(e)',
    explanation: 'Huruf Dal (د) di akhir ayat Surah Al-Ikhlas dibaca memantul.',
    quizQuestion: 'Manakah yang merupakan huruf Qalqalah?',
    quizOptions: ['ق ط ب ج د', 'ي ن م و', 'ا و ي'],
    quizCorrectIndex: 0,
  },
  {
    id: 'mad-thabii',
    title: "Mad Thabi'i (Panjang 2 Harakat)",
    color: '#059669',
    ruleSummary: 'Bacaan dipanjangkan 2 harakat saat fathah bertemu Alif, kasrah bertemu Ya sukun, atau dhammah bertemu Wau sukun.',
    letters: 'ا و ي',
    exampleArabic: 'مَالِكِ يَوْمِ الدِّينِ',
    exampleLatin: 'Maa-liki yaumid-din',
    explanation: 'Huruf Mim berfathah bertemu Alif dibaca panjang 2 ketukan.',
    quizQuestion: "Berapa panjang bacaan Mad Thabi'i?",
    quizOptions: ['1 harakat', '2 harakat', '6 harakat'],
    quizCorrectIndex: 1,
  },
];
