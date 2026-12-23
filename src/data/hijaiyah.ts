export interface HijaiyahLetter {
  id: string;
  char: string;
  name: string;
  fathah: string;
  kasrah: string;
  dhammah: string;
  soundHint: string;
  strokeTip: string;
}

export const HIJAIYAH_LETTERS: HijaiyahLetter[] = [
  { id: 'alif', char: 'ا', name: 'Alif', fathah: 'اَ (A)', kasrah: 'اِ (I)', dhammah: 'اُ (U)', soundHint: 'Tegak lurus dari atas ke bawah', strokeTip: 'Tarik garis lurus dari atas ke bawah' },
  { id: 'ba', char: 'ب', name: 'Ba', fathah: 'بَ (Ba)', kasrah: 'بِ (Bi)', dhammah: 'بُ (Bu)', soundHint: 'Satu titik di bawah', strokeTip: 'Lengkung dari kanan ke kiri, lalu beri 1 titik di bawah' },
  { id: 'ta', char: 'ت', name: 'Ta', fathah: 'تَ (Ta)', kasrah: 'تِ (Ti)', dhammah: 'تُ (Tu)', soundHint: 'Dua titik di atas', strokeTip: 'Lengkung dari kanan ke kiri, lalu beri 2 titik di atas' },
  { id: 'tsa', char: 'ث', name: 'Tsa', fathah: 'ثَ (Tsa)', kasrah: 'ثِ (Tsi)', dhammah: 'ثُ (Tsu)', soundHint: 'Tiga titik di atas, ujung lidah keluar sedikit', strokeTip: 'Lengkung dari kanan ke kiri, lalu beri 3 titik di atas' },
  { id: 'jim', char: 'ج', name: 'Jim', fathah: 'جَ (Ja)', kasrah: 'جِ (Ji)', dhammah: 'جُ (Ju)', soundHint: 'Satu titik di dalam perut', strokeTip: 'Buat garis datar ke kanan lalu lengkung besar ke bawah, titik di tengah' },
  { id: 'ha', char: 'ح', name: 'Ha', fathah: 'حَ (Ha)', kasrah: 'حِ (Hi)', dhammah: 'حُ (Hu)', soundHint: 'Bersih dari tenggorokan, tanpa titik', strokeTip: 'Garis miring ke kanan lalu lengkung besar ke bawah tanpa titik' },
  { id: 'kha', char: 'خ', name: 'Kha', fathah: 'خَ (Kha)', kasrah: 'خِ (Khi)', dhammah: 'خُ (Khu)', soundHint: 'Satu titik di atas', strokeTip: 'Seperti Ha, lalu beri 1 titik di atas' },
  { id: 'dal', char: 'د', name: 'Dal', fathah: 'دَ (Da)', kasrah: 'دِ (Di)', dhammah: 'دُ (Du)', soundHint: 'Melengkung tanpa titik', strokeTip: 'Dari atas miring ke kiri lalu belok ke kanan bawah' },
  { id: 'dzal', char: 'ذ', name: 'Dzal', fathah: 'ذَ (Dza)', kasrah: 'ذِ (Dzi)', dhammah: 'ذُ (Dzu)', soundHint: 'Satu titik di atas', strokeTip: 'Seperti Dal, lalu beri 1 titik di atas' },
  { id: 'ra', char: 'ر', name: 'Ra', fathah: 'رَ (Ra)', kasrah: 'رِ (Ri)', dhammah: 'رُ (Ru)', soundHint: 'Meluncur ke bawah kiri', strokeTip: 'Tarik lengkung kecil ke bawah lalu meluncur ke kiri' },
  { id: 'zai', char: 'ز', name: 'Zai', fathah: 'زَ (Za)', kasrah: 'زِ (Zi)', dhammah: 'زُ (Zu)', soundHint: 'Satu titik di atas', strokeTip: 'Seperti Ra, lalu beri 1 titik di atas' },
  { id: 'sin', char: 'س', name: 'Sin', fathah: 'سَ (Sa)', kasrah: 'سِ (Si)', dhammah: 'سُ (Su)', soundHint: 'Tiga gigi tanpa titik', strokeTip: 'Buat dua lengkung kecil lalu satu mangkuk besar ke kiri' },
  { id: 'syin', char: 'ش', name: 'Syin', fathah: 'شَ (Sya)', kasrah: 'شِ (Syi)', dhammah: 'شُ (Syu)', soundHint: 'Tiga gigi dengan 3 titik di atas', strokeTip: 'Seperti Sin, lalu beri 3 titik di atas' },
  { id: 'shad', char: 'ص', name: 'Shad', fathah: 'صَ (Sha)', kasrah: 'صِ (Shi)', dhammah: 'صُ (Shu)', soundHint: 'Bulatan oval dan mangkuk besar', strokeTip: 'Buat oval dari bawah ke kanan lalu mangkuk ke kiri' },
  { id: 'dhad', char: 'ض', name: 'Dhad', fathah: 'ضَ (Dha)', kasrah: 'ضِ (Dhi)', dhammah: 'ضُ (Dhu)', soundHint: 'Seperti Shad dengan 1 titik di atas', strokeTip: 'Seperti Shad, lalu beri 1 titik di atas oval' },
  { id: 'tha', char: 'ط', name: 'Tha', fathah: 'طَ (Tha)', kasrah: 'طِ (Thi)', dhammah: 'طُ (Thu)', soundHint: 'Oval dengan tiang tegak', strokeTip: 'Buat oval datar lalu tarik tiang tegak dari atas ke bawah' },
  { id: 'zha', char: 'ظ', name: 'Zha', fathah: 'ظَ (Zha)', kasrah: 'ظِ (Zhi)', dhammah: 'ظُ (Zhu)', soundHint: 'Seperti Tha dengan 1 titik', strokeTip: 'Seperti Tha, lalu beri 1 titik di sebelah kanan tiang' },
  { id: 'ain', char: 'ع', name: "'Ain", fathah: 'عَ (A)', kasrah: 'عِ (I)', dhammah: 'عُ (U)', soundHint: 'Dari tengah tenggorokan', strokeTip: 'Lengkung kecil di atas lalu lengkung besar ke bawah' },
  { id: 'ghain', char: 'غ', name: 'Ghain', fathah: 'غَ (Gha)', kasrah: 'غِ (Ghi)', dhammah: 'غُ (Ghu)', soundHint: 'Seperti Ain dengan 1 titik di atas', strokeTip: 'Seperti Ain, lalu beri 1 titik di atas' },
  { id: 'fa', char: 'ف', name: 'Fa', fathah: 'فَ (Fa)', kasrah: 'فِ (Fi)', dhammah: 'فُ (Fu)', soundHint: 'Kepala bulat dan 1 titik di atas', strokeTip: 'Buat lingkaran kecil, tarik mendatar ke kiri, lalu 1 titik di atas' },
  { id: 'qaf', char: 'ق', name: 'Qaf', fathah: 'قَ (Qa)', kasrah: 'قِ (Qi)', dhammah: 'قُ (Qu)', soundHint: 'Kepala bulat, mangkuk dalam, 2 titik', strokeTip: 'Lingkaran kecil lalu mangkuk dalam ke kiri, 2 titik di atas' },
  { id: 'kaf', char: 'ك', name: 'Kaf', fathah: 'كَ (Ka)', kasrah: 'كِ (Ki)', dhammah: 'كُ (Ku)', soundHint: 'Tegak lalu mendatar dengan hamzah kecil', strokeTip: 'Tarik garis tegak lalu belok ke kiri, tambah tanda kecil di dalam' },
  { id: 'lam', char: 'ل', name: 'Lam', fathah: 'لَ (La)', kasrah: 'لِ (Li)', dhammah: 'لُ (Lu)', soundHint: 'Seperti kail panjang', strokeTip: 'Tarik lurus ke bawah lalu lengkung ke kiri bawah' },
  { id: 'mim', char: 'م', name: 'Mim', fathah: 'مَ (Ma)', kasrah: 'مِ (Mi)', dhammah: 'مُ (Mu)', soundHint: 'Kepala bulat kecil lalu ekor ke bawah', strokeTip: 'Buat lingkaran kecil lalu tarik ekor lurus ke bawah' },
  { id: 'nun', char: 'ن', name: 'Nun', fathah: 'نَ (Na)', kasrah: 'نِ (Ni)', dhammah: 'نُ (Nu)', soundHint: 'Mangkuk dengan 1 titik di tengah', strokeTip: 'Buat mangkuk dari kanan ke kiri, beri 1 titik di tengah atas' },
  { id: 'wau', char: 'و', name: 'Wau', fathah: 'وَ (Wa)', kasrah: 'وِ (Wi)', dhammah: 'وُ (Wu)', soundHint: 'Kepala bulat dengan ekor meluncur', strokeTip: 'Buat lingkaran kecil lalu tarik ekor melengkung ke kiri bawah' },
  { id: 'ha-besar', char: 'ه', name: 'Ha Besar', fathah: 'هَ (Ha)', kasrah: 'هِ (Hi)', dhammah: 'هُ (Hu)', soundHint: 'Dari dada/pangkal tenggorokan', strokeTip: 'Lengkung memutar membentuk simpul ganda' },
  { id: 'hamzah', char: 'ء', name: 'Hamzah', fathah: 'أَ (A)', kasrah: 'إِ (I)', dhammah: 'أُ (U)', soundHint: 'Huruf kecil seperti kepala Ain', strokeTip: 'Lengkung kecil ke kanan lalu tarik miring ke kiri' },
  { id: 'ya', char: 'ي', name: 'Ya', fathah: 'يَ (Ya)', kasrah: 'يِ (Yi)', dhammah: 'يُ (Yu)', soundHint: 'Seperti bebek berenang, 2 titik di bawah', strokeTip: 'Lengkung seperti huruf S datar lalu mangkuk, 2 titik di bawah' },
];
