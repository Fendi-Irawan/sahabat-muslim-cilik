export interface VocabItem {
  id: string;
  category: 'Hewan' | 'Buah' | 'Tubuh' | 'Warna' | 'Rumah';
  icon: string;
  arabic: string;
  latin: string;
  indonesian: string;
}

export const KOSAKATA_LIST: VocabItem[] = [
  // Hewan
  { id: 'asad', category: 'Hewan', icon: '🦁', arabic: 'أَسَدٌ', latin: 'Asadun', indonesian: 'Singa' },
  { id: 'qitthun', category: 'Hewan', icon: '🐱', arabic: 'قِطٌّ', latin: 'Qitthun', indonesian: 'Kucing' },
  { id: 'samakun', category: 'Hewan', icon: '🐟', arabic: 'سَمَكٌ', latin: 'Samakun', indonesian: 'Ikan' },
  { id: 'thairun', category: 'Hewan', icon: '🐦', arabic: 'طَيْرٌ', latin: 'Thairun', indonesian: 'Burung' },
  { id: 'fiilun', category: 'Hewan', icon: '🐘', arabic: 'فِيلٌ', latin: 'Fiilun', indonesian: 'Gajah' },
  { id: 'jamalun', category: 'Hewan', icon: '🐪', arabic: 'جَمَلٌ', latin: 'Jamalun', indonesian: 'Unta' },

  // Buah
  { id: 'tuffah', category: 'Buah', icon: '🍎', arabic: 'تُفَّاحٌ', latin: 'Tuffahun', indonesian: 'Apel' },
  { id: 'mauz', category: 'Buah', icon: '🍌', arabic: 'مَوْزٌ', latin: 'Mauzun', indonesian: 'Pisang' },
  { id: 'inab', category: 'Buah', icon: '🍇', arabic: 'عِنَبٌ', latin: "'Inabun", indonesian: 'Anggur' },
  { id: 'burtuqal', category: 'Buah', icon: '🍊', arabic: 'بُرْتُقَالٌ', latin: 'Burtuqalun', indonesian: 'Jeruk' },
  { id: 'tamr', category: 'Buah', icon: '🌴', arabic: 'تَمْرٌ', latin: 'Tamrun', indonesian: 'Kurma' },

  // Anggota Tubuh
  { id: 'ainun', category: 'Tubuh', icon: '👁️', arabic: 'عَيْنٌ', latin: "'Ainun", indonesian: 'Mata' },
  { id: 'yadun', category: 'Tubuh', icon: '✋', arabic: 'يَدٌ', latin: 'Yadun', indonesian: 'Tangan' },
  { id: 'rijlun', category: 'Tubuh', icon: '🦶', arabic: 'رِجْلٌ', latin: 'Rijlun', indonesian: 'Kaki' },
  { id: 'anfun', category: 'Tubuh', icon: '👃', arabic: 'أَنْفٌ', latin: 'Anfun', indonesian: 'Hidung' },
  { id: 'famun', category: 'Tubuh', icon: '👄', arabic: 'فَمٌ', latin: 'Famun', indonesian: 'Mulut' },

  // Warna
  { id: 'ahmar', category: 'Warna', icon: '🔴', arabic: 'أَحْمَرُ', latin: 'Ahmaru', indonesian: 'Merah' },
  { id: 'azraq', category: 'Warna', icon: '🔵', arabic: 'أَزْرَقُ', latin: 'Azraqu', indonesian: 'Biru' },
  { id: 'akhdhar', category: 'Warna', icon: '🟢', arabic: 'أَخْضَرُ', latin: 'Akhdharu', indonesian: 'Hijau' },
  { id: 'ashfar', category: 'Warna', icon: '🟡', arabic: 'أَصْفَرُ', latin: 'Ashfaru', indonesian: 'Kuning' },

  // Benda di Rumah
  { id: 'baitun', category: 'Rumah', icon: '🏠', arabic: 'بَيْتٌ', latin: 'Baitun', indonesian: 'Rumah' },
  { id: 'kitabun', category: 'Rumah', icon: '📖', arabic: 'كِتَابٌ', latin: 'Kitabun', indonesian: 'Buku' },
  { id: 'qalamun', category: 'Rumah', icon: '✏️', arabic: 'قَلَمٌ', latin: 'Qalamun', indonesian: 'Pena' },
  { id: 'babun', category: 'Rumah', icon: '🚪', arabic: 'بَابٌ', latin: 'Babun', indonesian: 'Pintu' },
];
