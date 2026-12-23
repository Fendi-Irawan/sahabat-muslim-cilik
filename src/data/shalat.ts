export interface ShalatStep {
  id: string;
  order: number;
  title: string;
  icon: string;
  postureBoy: string;
  postureGirl: string;
  arabic: string;
  latin: string;
  meaning: string;
  tip: string;
}

export const SHALAT_STEPS: ShalatStep[] = [
  {
    id: 'niat',
    order: 1,
    title: 'Berdiri & Niat',
    icon: '🧍',
    postureBoy: 'Berdiri tegak menghadap kiblat, pandangan ke tempat sujud.',
    postureGirl: 'Berdiri tegak menghadap kiblat dengan mukena rapi, pandangan ke tempat sujud.',
    arabic: 'أُصَلِّي فَرْضَ ... رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلَّهِ تَعَالَى',
    latin: 'Ushalli fardha ... raka-atin mustaqbilal qiblati adaa-an lillahi ta-ala',
    meaning: 'Aku niat shalat fardhu ... rakaat menghadap kiblat karena Allah Ta-ala.',
    tip: 'Niat dilakukan di dalam hati dengan khusyuk sebelum takbir.',
  },
  {
    id: 'takbir',
    order: 2,
    title: 'Takbiratul Ihram',
    icon: '🙌',
    postureBoy: 'Mengangkat kedua tangan sejajar telinga atau bahu, lalu bersedekap di dada.',
    postureGirl: 'Mengangkat kedua tangan sejajar bahu, lalu bersedekap di dada.',
    arabic: 'اللَّهُ أَكْبَرُ',
    latin: 'Allahu Akbar',
    meaning: 'Allah Maha Besar.',
    tip: 'Tangan kanan diletakkan di atas punggung telapak tangan kiri.',
  },
  {
    id: 'ruku',
    order: 3,
    title: "Ruku'",
    icon: '🙇',
    postureBoy: 'Membungkuk hingga punggung rata, kedua tangan memegang lutut, siku agak merenggang.',
    postureGirl: 'Membungkuk hingga punggung rata, kedua tangan memegang lutut, siku rapat ke badan.',
    arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ وَبِحَمْدِهِ',
    latin: "Subhana rabbiyal-'azhimi wa bihamdih (3x)",
    meaning: 'Maha Suci Tuhanku Yang Maha Agung dan segala puji bagi-Nya.',
    tip: 'Tuma-ninah (tenang sejenak) saat membungkuk.',
  },
  {
    id: 'itidal',
    order: 4,
    title: "I'tidal",
    icon: '🧍‍♂️',
    postureBoy: "Bangkit dari ruku' sambil mengangkat kedua tangan, lalu berdiri tegak.",
    postureGirl: "Bangkit dari ruku' sambil mengangkat kedua tangan sejajar bahu, lalu berdiri tegak.",
    arabic: 'سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ • رَبَّنَا لَكَ الْحَمْدُ',
    latin: "Sami'allahu liman hamidah • Rabbana lakal-hamdu",
    meaning: 'Allah mendengar orang yang memuji-Nya. Ya Tuhan kami, segala puji bagi-Mu.',
    tip: 'Berdiri tenang sebelum turun untuk sujud.',
  },
  {
    id: 'sujud',
    order: 5,
    title: 'Sujud',
    icon: '🧎',
    postureBoy: 'Dahi, hidung, kedua telapak tangan, lutut, dan ujung jari kaki menempel lantai. Siku terangkat.',
    postureGirl: 'Dahi, hidung, telapak tangan, lutut, dan jari kaki menempel lantai. Siku dirapatkan ke badan.',
    arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَى وَبِحَمْدِهِ',
    latin: "Subhana rabbiyal-a'la wa bihamdih (3x)",
    meaning: 'Maha Suci Tuhanku Yang Maha Tinggi dan segala puji bagi-Nya.',
    tip: 'Pastikan dahi dan hidung menempel sempurna di sajadah.',
  },
  {
    id: 'duduk',
    order: 6,
    title: 'Duduk Antara Dua Sujud',
    icon: '🧘',
    postureBoy: 'Duduk iftirasy (menduduki kaki kiri, telapak kaki kanan tegak), tangan di atas paha.',
    postureGirl: 'Duduk tenang di atas kaki kiri dengan rapi, kedua tangan di atas paha.',
    arabic: 'رَبِّ اغْفِرْ لِي وَارْحَمْنِي وَاجْبُرْنِي وَارْفَعْنِي وَارْزُقْنِي وَاهْدِنِي',
    latin: 'Rabbighfirli warhamni wajburni warfa-ni warzuqni wahdini',
    meaning: 'Ya Allah ampunilah aku, rahmatilah aku, cukupkanlah aku, angkatlah derajatku, berilah rezeki dan petunjuk.',
    tip: 'Duduk dengan tenang sebelum melakukan sujud kedua.',
  },
  {
    id: 'tasyahud',
    order: 7,
    title: 'Tasyahud Akhir',
    icon: '☝️',
    postureBoy: 'Duduk tawarruk, telapak tangan kanan mengepal dengan jari telunjuk menunjuk.',
    postureGirl: 'Duduk tawarruk dengan rapi, jari telunjuk kanan menunjuk saat syahadat.',
    arabic: 'التَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلَّهِ',
    latin: 'Attahiyyatul mubarakatush-shalawatuth-thayyibatu lillah...',
    meaning: 'Segala penghormatan, keberkahan, shalawat dan kebaikan hanya milik Allah.',
    tip: 'Baca shalawat Nabi ﷺ setelah syahadat pada tasyahud akhir.',
  },
  {
    id: 'salam',
    order: 8,
    title: 'Salam',
    icon: '🕊️',
    postureBoy: 'Menoleh ke kanan hingga pipi terlihat, lalu menoleh ke kiri.',
    postureGirl: 'Menoleh ke kanan dengan tenang, lalu menoleh ke kiri.',
    arabic: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ',
    latin: 'Assalamu-alaikum wa rahmatullah',
    meaning: 'Semoga keselamatan dan rahmat Allah tercurah atas kalian.',
    tip: 'Menoleh ke kanan terlebih dahulu, kemudian ke kiri.',
  },
];
