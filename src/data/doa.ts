export interface DoaItem {
  id: string;
  title: string;
  icon: string;
  arabic: string;
  latin: string;
  meaning: string;
}

export const DOA_LIST: DoaItem[] = [
  {
    id: 'sebelum-makan',
    title: 'Doa Sebelum Makan',
    icon: '🍽️',
    arabic: 'اَللّٰهُمَّ بَارِكْ لَنَا فِيْمَا رَزَقْتَنَا وَقِنَا عَذَابَ النَّارِ',
    latin: 'Allahumma barik lana fima razaqtana waqina adzabannar',
    meaning: 'Ya Allah, berkahilah kami dalam rezeki yang telah Engkau berikan kepada kami dan peliharalah kami dari siksa api neraka.',
  },
  {
    id: 'sesudah-makan',
    title: 'Doa Sesudah Makan',
    icon: '🥣',
    arabic: 'اَلْحَمْدُ لِلّٰهِ الَّذِيْ أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مِنَ الْمُسْلِمِيْنَ',
    latin: 'Alhamdulillahilladzi ath-amana wa saqana wa ja-alana minal muslimin',
    meaning: 'Segala puji bagi Allah yang telah memberi kami makan dan minum serta menjadikan kami termasuk golongan orang-orang muslim.',
  },
  {
    id: 'sebelum-tidur',
    title: 'Doa Sebelum Tidur',
    icon: '🌙',
    arabic: 'بِسْمِكَ اللّٰهُمَّ أَحْيَا وَبِسْمِكَ أَمُوْتُ',
    latin: 'Bismikallahumma ahya wa bismika amut',
    meaning: 'Dengan menyebut nama-Mu ya Allah aku hidup, dan dengan menyebut nama-Mu aku mati.',
  },
  {
    id: 'bangun-tidur',
    title: 'Doa Bangun Tidur',
    icon: '☀️',
    arabic: 'اَلْحَمْدُ لِلّٰهِ الَّذِيْ أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُوْرُ',
    latin: 'Alhamdulillahilladzi ahyana ba-da ma amatana wa ilaihin-nusyur',
    meaning: 'Segala puji bagi Allah yang telah menghidupkan kami setelah mematikan kami dan kepada-Nya kami kembali.',
  },
  {
    id: 'orang-tua',
    title: 'Doa Untuk Orang Tua',
    icon: '🤲',
    arabic: 'رَبِّ اغْفِرْ لِيْ وَلِوَالِدَيَّ وَارْحَمْهُمَا كَمَا رَبَّيَانِيْ صَغِيْرًا',
    latin: 'Rabbighfir li waliwalidayya warhamhuma kama rabbayani shaghira',
    meaning: 'Ya Tuhanku, ampunilah dosaku dan dosa kedua orang tuaku, sayangilah mereka sebagaimana mereka menyayangiku di waktu kecil.',
  },
  {
    id: 'masuk-kamar-mandi',
    title: 'Doa Masuk Kamar Mandi',
    icon: '🚿',
    arabic: 'اَللّٰهُمَّ إِنِّيْ أَعُوْذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ',
    latin: 'Allahumma inni a-udzu bika minal khubutsi wal khaba-its',
    meaning: 'Ya Allah, sesungguhnya aku berlindung kepada-Mu dari godaan setan laki-laki dan setan perempuan.',
  },
  {
    id: 'keluar-rumah',
    title: 'Doa Keluar Rumah',
    icon: '🚪',
    arabic: 'بِسْمِ اللّٰهِ تَوَكَّلْتُ عَلَى اللّٰهِ لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ',
    latin: 'Bismillahi tawakkaltu alallah la haula wa la quwwata illa billah',
    meaning: 'Dengan nama Allah, aku bertawakkal kepada Allah. Tiada daya dan kekuatan melainkan dengan pertolongan Allah.',
  },
  {
    id: 'naik-kendaraan',
    title: 'Doa Naik Kendaraan',
    icon: '🚗',
    arabic: 'سُبْحَانَ الَّذِيْ سَخَّرَ لَنَا هٰذَا وَمَا كُنَّا لَهُ مُقْرِنِيْنَ',
    latin: 'Subhanalladzi sakh-khara lana hadza wa ma kunna lahu muqrinin',
    meaning: 'Maha Suci Allah yang telah menundukkan kendaraan ini bagi kami, padahal sebelumnya kami tidak mampu menguasainya.',
  },
];
