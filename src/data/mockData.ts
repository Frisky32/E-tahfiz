import {
  ActivityItem,
  BankAccount,
  KelompokData,
  SantriReport,
  TeacherProfilePlaceholder,
} from '../types';

export const INSTITUTION = {
  appName: 'e-TAhfiz',
  fullName: 'Mushalla Tahfiz Nurul Haq Tabiang Jabua',
  tagline: 'Membangun generasi penghafal Al-Qur’an',
  heroDescription:
    'Ruang belajar Tahfiz dan Tahsin yang tenang, nyaman, dan ramah untuk anak serta masyarakat.',
  foundedYear: '2018',
  historySummary:
    'Mushalla Tahfiz Nurul Haq Tabiang Jabua didirikan oleh masyarakat pada sebuah bangunan mushalla lama. Tujuannya tidak lain adalah untuk dipergunakan sebagai sarana pendidikan tahfiz. Awal mulanya ditujukan bagi anak-anak daerah setempat, namun seiring berkembangnya waktu, anak-anak serta masyarakat dari luar daerah mulai turut serta dalam kegiatan tahfiz di mushalla ini.',
  historyExtended:
    'Dengan semangat gotong royong masyarakat Tabiang Jabua, kegiatan belajar Al-Qur’an terus berjalan secara konsisten melalui pembagian kelompok bimbingan yang terarah. Para pengajar mendampingi santri tidak hanya dalam menghafal ayat demi ayat, tetapi juga memperbaiki makhraj, tajwid, dan adab bersama Al-Qur’an.',
};

export const MEDIA_ASSETS = {
  heroMushalla: '/src/assets/images/hero_mushalla_tahfiz_1797695905237.jpg',
  setoranTahfiz: '/src/assets/images/kegiatan_setoran_tahfiz_1797695907250.jpg',
  tahsinBimbingan: '/src/assets/images/kegiatan_tahsin_bimbingan_1797695907637.jpg',
  mushallaLuar: '/src/assets/images/mushalla_arsitektur_luar_1797695907045.jpg',
  fasilitasBelajar: '/src/assets/images/fasilitas_ruang_belajar_1797695905280.jpg',
  ilustrasiIslami: '/src/assets/images/ilustrasi_pendidikan_islami_1797695907274.jpg',
} as const;

export const ACTIVITY_ITEMS: ActivityItem[] = [
  {
    id: 'kegiatan-1',
    title: 'Setoran Hafalan & Muraja’ah Santri',
    subtitle: 'Santri menyetorkan hafalan ayat Al-Qur’an secara bertahap bersama pembimbing kelompok.',
    date: 'Foto ilustratif',
    category: 'Tahfiz',
    imageUrl: MEDIA_ASSETS.setoranTahfiz,
    imageAlt: 'Ilustrasi santri duduk melingkar menyetorkan hafalan Al-Qur’an di mushalla',
  },
  {
    id: 'kegiatan-2',
    title: 'Bimbingan Tahsin & Makhraj',
    subtitle: 'Pendampingan bacaan Al-Qur’an untuk memperbaiki kelancaran, tajwid, serta panjang pendek ayat.',
    date: 'Foto ilustratif',
    category: 'Tahsin',
    imageUrl: MEDIA_ASSETS.tahsinBimbingan,
    imageAlt: 'Ilustrasi bimbingan membaca Al-Qur’an pada rehal kayu',
  },
  {
    id: 'kegiatan-3',
    title: 'Lingkungan Belajar Mushalla',
    subtitle: 'Suasana mushalla yang tenang dan asri mendukung kegiatan belajar anak serta masyarakat.',
    date: 'Foto ilustratif',
    category: 'Mushalla',
    imageUrl: MEDIA_ASSETS.mushallaLuar,
    imageAlt: 'Ilustrasi bangunan mushalla bernuansa hijau di lingkungan perbukitan asri',
  },
  {
    id: 'kegiatan-4',
    title: 'Sudut Baca & Mushaf Al-Qur’an',
    subtitle: 'Penataan mushaf, rehal kayu, dan ruang belajar yang rapi agar santri nyaman menghafal.',
    date: 'Foto ilustratif',
    category: 'Fasilitas',
    imageUrl: MEDIA_ASSETS.fasilitasBelajar,
    imageAlt: 'Ilustrasi rak mushaf Al-Qur’an dan rehal kayu di sudut belajar mushalla',
  },
];

export const BANK_ACCOUNTS: BankAccount[] = [
  {
    id: 'bsi',
    bankName: 'Bank Syariah Indonesia (BSI)',
    accountNumber: '123-123-123-123-123',
  },
  {
    id: 'nagari',
    bankName: 'Bank Nagari',
    accountNumber: '123-123-123',
  },
];

export const TEACHERS_PLACEHOLDER: TeacherProfilePlaceholder[] = [
  {
    id: 'pengajar-1',
    nama: 'Nama',
    alamat: 'Alamat',
    pendidikan: 'Pendidikan',
    gender: 'male',
  },
  {
    id: 'pengajar-2',
    nama: 'Nama',
    alamat: 'Alamat',
    pendidikan: 'Pendidikan',
    gender: 'female',
  },
  {
    id: 'pengajar-3',
    nama: 'Nama',
    alamat: 'Alamat',
    pendidikan: 'Pendidikan',
    gender: 'male',
  },
  {
    id: 'pengajar-4',
    nama: 'Nama',
    alamat: 'Alamat',
    pendidikan: 'Pendidikan',
    gender: 'female',
  },
];

export const INSTITUTION_STATS = [
  { id: 'santri', count: '151', unit: 'Orang', label: 'Santri', iconType: 'neutral' as const },
  { id: 'pengajar', count: '4', unit: 'Orang', label: 'Pengajar', iconType: 'female' as const },
  { id: 'pengurus', count: '5', unit: 'Orang', label: 'Pengurus', iconType: 'male' as const },
];

export const MAIN_PROGRAMS = [
  {
    id: 'tahfidz',
    title: 'Tahfidz',
    description:
      'Para santri dibagi menjadi beberapa kelompok yang akan dibimbing untuk menyetorkan hafalan oleh Ustadz dan Ustadzah yang memimpin kelompok tersebut.',
  },
  {
    id: 'tahsin',
    title: 'Tahsin',
    description:
      'Selain menghafal, para santri juga dibimbing bacaannya. Tujuannya adalah agar para santri fasih dan tartil dalam membaca Al-Qur’an.',
  },
];

export const GURU_PROFILE = {
  nama: 'Frisky Mehendra',
  email: 'Friskymehendra123@gmail.com',
  tempatLahir: 'Biaro',
  tanggalLahir: '',
  alamat: 'Kampuang XI, Jor. Labuang, Kec. Candung, Kab. Agam, Sumatera Barat',
  tanggalBertugas: '10 Januari 2025',
  posisi: 'Guru Tahfiz dan Tahsin',
};

export const WALI_PROFILE = {
  nama: 'Marzuki',
  email: 'Marzukisaja123@gmail.com',
  tempatLahir: 'Kamang',
  tanggalLahir: '',
  alamat: 'Kec. Biaro, Kab. Agam, Sumatera Barat',
  tanggalDaftar: '10 Juni 2025',
  posisi: 'Ayah murid',
};

export const ANAK_WULAN: SantriReport = {
  id: 'wulan',
  namaPanggilan: 'Wulan',
  namaLengkap: 'Wulandari',
  tempatLahir: 'Biaro',
  tanggalLahir: '30 April 2013',
  alamat: 'Kec. Biaro, Kab. Agam, Sumatera Barat',
  tanggalMasuk: '10 Juni 2025',
  hafalan: {
    hafalanTerakhir: 'Al-Baqarah Ayat 100',
    jumlahHafalan: ['Juz 30', 'Al-Baqarah 1-110'],
    kemampuanHafalan: 'Sangat Baik',
  },
  kehadiran: {
    hadir: 10,
    izin: 0,
    sakit: 0,
    tanpaKeterangan: 0,
    totalHadir: 10,
    totalPertemuan: 10,
    persentase: 100,
  },
  pesan:
    'Ulangi kembali hafalan yang telah disetorkan dan mantapkan lagi bacaan terutama panjang dan pendek.',
};

export const KELOMPOK_LIST: KelompokData[] = [
  {
    id: 'kelompok-1',
    nama: 'Kelompok 1',
    deskripsi: 'Daftar anggota dan laporan perkembangan hafalan serta kehadiran santri.',
    anggota: [
      {
        id: 'ananda-1',
        namaPanggilan: 'Ananda 1',
        hafalan: {
          hafalanTerakhir: 'Al-Baqarah Ayat 100',
          jumlahHafalan: ['Juz 30', 'Al-Baqarah 1-110'],
          kemampuanHafalan: 'Sangat Baik',
        },
        kehadiran: {
          hadir: 10,
          izin: 0,
          sakit: 0,
          tanpaKeterangan: 0,
          totalHadir: 10,
          totalPertemuan: 10,
          persentase: 100,
        },
        pesan:
          'Ulangi kembali hafalan yang telah disetorkan dan mantapkan lagi bacaan terutama panjang dan pendek.',
      },
      {
        id: 'ananda-2',
        namaPanggilan: 'Ananda 2',
        hafalan: {
          hafalanTerakhir: 'An-Naba’ Ayat 40',
          jumlahHafalan: ['Juz 30'],
          kemampuanHafalan: 'Baik',
        },
        kehadiran: {
          hadir: 9,
          izin: 0,
          sakit: 1,
          tanpaKeterangan: 0,
          totalHadir: 9,
          totalPertemuan: 10,
          persentase: 90,
        },
        pesan:
          'Ulangi kembali hafalan yang telah disetorkan dan mantapkan lagi bacaan terutama panjang dan pendek.',
      },
      {
        id: 'ananda-3',
        namaPanggilan: 'Ananda 3',
        hafalan: {
          hafalanTerakhir: 'An-Nazi’at Ayat 25',
          jumlahHafalan: ['Juz 30'],
          kemampuanHafalan: 'Baik',
        },
        kehadiran: {
          hadir: 8,
          izin: 1,
          sakit: 1,
          tanpaKeterangan: 0,
          totalHadir: 8,
          totalPertemuan: 10,
          persentase: 80,
        },
        pesan:
          'Contoh data laporan santri. Pertahankan konsistensi muraja’ah di rumah setiap selesai shalat Maghrib.',
      },
      {
        id: 'ananda-4',
        namaPanggilan: 'Ananda 4',
        hafalan: {
          hafalanTerakhir: 'Abasa Ayat 42',
          jumlahHafalan: ['Juz 30'],
          kemampuanHafalan: 'Sangat Baik',
        },
        kehadiran: {
          hadir: 10,
          izin: 0,
          sakit: 0,
          tanpaKeterangan: 0,
          totalHadir: 10,
          totalPertemuan: 10,
          persentase: 100,
        },
        pesan:
          'Contoh data laporan santri. Kelancaran bacaan sudah sangat baik, siap melanjutkan ke surah berikutnya.',
      },
      {
        id: 'ananda-5',
        namaPanggilan: 'Ananda 5',
        hafalan: {
          hafalanTerakhir: 'At-Takwir Ayat 14',
          jumlahHafalan: ['Juz 30'],
          kemampuanHafalan: 'Baik',
        },
        kehadiran: {
          hadir: 9,
          izin: 1,
          sakit: 0,
          tanpaKeterangan: 0,
          totalHadir: 9,
          totalPertemuan: 10,
          persentase: 90,
        },
        pesan:
          'Contoh data laporan santri. Perhatikan makhraj huruf pada bacaan ayat yang disetorkan.',
      },
    ],
  },
  {
    id: 'kelompok-2',
    nama: 'Kelompok 2',
    deskripsi: 'Daftar anggota dan laporan perkembangan hafalan serta kehadiran santri (data contoh).',
    anggota: [
      {
        id: 'k2-ananda-1',
        namaPanggilan: 'Ananda 1',
        hafalan: {
          hafalanTerakhir: 'Al-Mulk Ayat 15',
          jumlahHafalan: ['Juz 30', 'Al-Mulk 1-15'],
          kemampuanHafalan: 'Sangat Baik',
        },
        kehadiran: {
          hadir: 10,
          izin: 0,
          sakit: 0,
          tanpaKeterangan: 0,
          totalHadir: 10,
          totalPertemuan: 10,
          persentase: 100,
        },
        pesan: 'Data contoh Kelompok 2. Teruskan semangat menghafal dan muraja’ah rutin setiap hari.',
      },
      {
        id: 'k2-ananda-2',
        namaPanggilan: 'Ananda 2',
        hafalan: {
          hafalanTerakhir: 'Al-Infitar Ayat 19',
          jumlahHafalan: ['Juz 30'],
          kemampuanHafalan: 'Baik',
        },
        kehadiran: {
          hadir: 9,
          izin: 0,
          sakit: 1,
          tanpaKeterangan: 0,
          totalHadir: 9,
          totalPertemuan: 10,
          persentase: 90,
        },
        pesan: 'Data contoh Kelompok 2. Perbaiki mad thabi’i serta panjang pendek bacaan.',
      },
    ],
  },
  {
    id: 'kelompok-3',
    nama: 'Kelompok 3',
    deskripsi: 'Daftar anggota dan laporan perkembangan hafalan serta kehadiran santri (data contoh).',
    anggota: [
      {
        id: 'k3-ananda-1',
        namaPanggilan: 'Ananda 1',
        hafalan: {
          hafalanTerakhir: 'Al-Mutaffifin Ayat 18',
          jumlahHafalan: ['Juz 30'],
          kemampuanHafalan: 'Baik',
        },
        kehadiran: {
          hadir: 9,
          izin: 1,
          sakit: 0,
          tanpaKeterangan: 0,
          totalHadir: 9,
          totalPertemuan: 10,
          persentase: 90,
        },
        pesan: 'Data contoh Kelompok 3. Ulangi setoran sebelumnya agar lebih mantap sebelum menambah ayat baru.',
      },
      {
        id: 'k3-ananda-2',
        namaPanggilan: 'Ananda 2',
        hafalan: {
          hafalanTerakhir: 'Al-Insyiqaq Ayat 12',
          jumlahHafalan: ['Juz 30'],
          kemampuanHafalan: 'Baik',
        },
        kehadiran: {
          hadir: 10,
          izin: 0,
          sakit: 0,
          tanpaKeterangan: 0,
          totalHadir: 10,
          totalPertemuan: 10,
          persentase: 100,
        },
        pesan: 'Data contoh Kelompok 3. Kehadiran penuh dan bacaan semakin lancar.',
      },
    ],
  },
];
