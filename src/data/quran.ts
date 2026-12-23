export interface AyahItem {
  number: number;
  arabic: string;
  latin: string;
  meaning: string;
  words: string[];
}

export interface SurahItem {
  id: string;
  name: string;
  arabicName: string;
  number: number;
  meaning: string;
  ayahs: AyahItem[];
}

export const QURAN_SURAHS: SurahItem[] = [
  {
    id: 'al-fatihah',
    name: 'Al-Fatihah',
    arabicName: 'الفاتحة',
    number: 1,
    meaning: 'Pembukaan',
    ayahs: [
      {
        number: 1,
        arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
        latin: 'Bismillahir-rahmanir-rahim',
        meaning: 'Dengan nama Allah Yang Maha Pengasih, Maha Penyayang.',
        words: ['بِسْمِ', 'اللَّهِ', 'الرَّحْمَٰنِ', 'الرَّحِيمِ'],
      },
      {
        number: 2,
        arabic: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
        latin: "Alhamdu lillahi rabbil-'alamin",
        meaning: 'Segala puji bagi Allah, Tuhan seluruh alam.',
        words: ['الْحَمْدُ', 'لِلَّهِ', 'رَبِّ', 'الْعَالَمِينَ'],
      },
      {
        number: 3,
        arabic: 'الرَّحْمَٰنِ الرَّحِيمِ',
        latin: 'Ar-rahmanir-rahim',
        meaning: 'Yang Maha Pengasih, Maha Penyayang.',
        words: ['الرَّحْمَٰنِ', 'الرَّحِيمِ'],
      },
      {
        number: 4,
        arabic: 'مَالِكِ يَوْمِ الدِّينِ',
        latin: 'Maliki yaumid-din',
        meaning: 'Pemilik hari pembalasan.',
        words: ['مَالِكِ', 'يَوْمِ', 'الدِّينِ'],
      },
    ],
  },
  {
    id: 'al-ikhlas',
    name: 'Al-Ikhlas',
    arabicName: 'الإخلاص',
    number: 112,
    meaning: 'Keesaan Allah',
    ayahs: [
      {
        number: 1,
        arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ',
        latin: 'Qul huwallahu ahad',
        meaning: 'Katakanlah (Muhammad), "Dialah Allah, Yang Maha Esa."',
        words: ['قُلْ', 'هُوَ', 'اللَّهُ', 'أَحَدٌ'],
      },
      {
        number: 2,
        arabic: 'اللَّهُ الصَّمَدُ',
        latin: 'Allahus-samad',
        meaning: 'Allah tempat meminta segala sesuatu.',
        words: ['اللَّهُ', 'الصَّمَدُ'],
      },
      {
        number: 3,
        arabic: 'لَمْ يَلِدْ وَلَمْ يُولَدْ',
        latin: 'Lam yalid wa lam yulad',
        meaning: '(Allah) tidak beranak dan tidak pula diperanakkan.',
        words: ['لَمْ', 'يَلِدْ', 'وَلَمْ', 'يُولَدْ'],
      },
      {
        number: 4,
        arabic: 'وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ',
        latin: 'Wa lam yakul lahu kufuwan ahad',
        meaning: 'Dan tidak ada sesuatu yang setara dengan Dia.',
        words: ['وَلَمْ', 'يَكُن', 'لَّهُ', 'كُفُوًا', 'أَحَدٌ'],
      },
    ],
  },
  {
    id: 'an-nas',
    name: 'An-Nas',
    arabicName: 'الناس',
    number: 114,
    meaning: 'Manusia',
    ayahs: [
      {
        number: 1,
        arabic: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ',
        latin: "Qul a'udzu birabbin-nas",
        meaning: 'Katakanlah, "Aku berlindung kepada Tuhan manusia."',
        words: ['قُلْ', 'أَعُوذُ', 'بِرَبِّ', 'النَّاسِ'],
      },
      {
        number: 2,
        arabic: 'مَلِكِ النَّاسِ',
        latin: 'Malikin-nas',
        meaning: 'Raja manusia.',
        words: ['مَلِكِ', 'النَّاسِ'],
      },
      {
        number: 3,
        arabic: 'إِلَٰهِ النَّاسِ',
        latin: 'Ilahin-nas',
        meaning: 'Sembahan manusia.',
        words: ['إِلَٰهِ', 'النَّاسِ'],
      },
    ],
  },
  {
    id: 'al-falaq',
    name: 'Al-Falaq',
    arabicName: 'الفلق',
    number: 113,
    meaning: 'Waktu Subuh',
    ayahs: [
      {
        number: 1,
        arabic: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ',
        latin: "Qul a'udzu birabbil-falaq",
        meaning: 'Katakanlah, "Aku berlindung kepada Tuhan yang menguasai subuh."',
        words: ['قُلْ', 'أَعُوذُ', 'بِرَبِّ', 'الْفَلَقِ'],
      },
      {
        number: 2,
        arabic: 'مِن شَرِّ مَا خَلَقَ',
        latin: 'Min syarri ma khalaq',
        meaning: 'Dari kejahatan makhluk-Nya.',
        words: ['مِن', 'شَرِّ', 'مَا', 'خَلَقَ'],
      },
    ],
  },
  {
    id: 'al-kawthar',
    name: 'Al-Kautsar',
    arabicName: 'الكوثر',
    number: 108,
    meaning: 'Nikmat yang Banyak',
    ayahs: [
      {
        number: 1,
        arabic: 'إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ',
        latin: "Inna a'tainakal-kautsar",
        meaning: 'Sungguh, Kami telah memberimu nikmat yang banyak.',
        words: ['إِنَّا', 'أَعْطَيْنَاكَ', 'الْكَوْثَرَ'],
      },
      {
        number: 2,
        arabic: 'فَصَلِّ لِرَبِّكَ وَانْحَرْ',
        latin: 'Fasalli lirabbika wanhar',
        meaning: 'Maka laksanakanlah shalat karena Tuhanmu, dan berkurbanlah.',
        words: ['فَصَلِّ', 'لِرَبِّكَ', 'وَانْحَرْ'],
      },
      {
        number: 3,
        arabic: 'إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ',
        latin: "Inna syani'aka huwal-abtar",
        meaning: 'Sungguh, orang-orang yang membencimu dialah yang terputus.',
        words: ['إِنَّ', 'شَانِئَكَ', 'هُوَ', 'الْأَبْتَرُ'],
      },
    ],
  },
  {
    id: 'al-asr',
    name: "Al-'Asr",
    arabicName: 'العصر',
    number: 103,
    meaning: 'Masa',
    ayahs: [
      {
        number: 1,
        arabic: 'وَالْعَصْرِ',
        latin: "Wal-'asr",
        meaning: 'Demi masa.',
        words: ['وَالْعَصْرِ'],
      },
      {
        number: 2,
        arabic: 'إِنَّ الْإِنسَانَ لَفِي خُسْرٍ',
        latin: 'Innal-insana lafi khusr',
        meaning: 'Sungguh, manusia berada dalam kerugian.',
        words: ['إِنَّ', 'الْإِنسَانَ', 'لَفِي', 'خُسْرٍ'],
      },
    ],
  },
];
