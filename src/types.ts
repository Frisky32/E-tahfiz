export type PublicPage = 'beranda' | 'tentang' | 'pendaftaran' | 'login';
export type UserRole = 'guru' | 'wali';
export type AppView = PublicPage | 'guru-dashboard' | 'wali-dashboard';

export type GuruTab = 'profil' | 'kelompok-1' | 'kelompok-2' | 'kelompok-3' | 'pengaturan';
export type WaliTab = 'profil' | 'anak' | 'pengaturan';

export interface ActivityItem {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  category: string;
  imageUrl: string;
  imageAlt: string;
}

export interface BankAccount {
  id: string;
  bankName: string;
  accountNumber: string;
}

export interface TeacherProfilePlaceholder {
  id: string;
  nama: string;
  alamat: string;
  pendidikan: string;
  gender: 'male' | 'female';
}

export interface HafalanData {
  hafalanTerakhir: string;
  jumlahHafalan: string[];
  kemampuanHafalan: 'Sangat Baik' | 'Baik' | 'Cukup';
}

export interface KehadiranData {
  hadir: number;
  izin: number;
  sakit: number;
  tanpaKeterangan: number;
  totalHadir: number;
  totalPertemuan: number;
  persentase: number;
}

export interface SantriReport {
  id: string;
  namaPanggilan: string;
  namaLengkap?: string;
  tempatLahir?: string;
  tanggalLahir?: string;
  alamat?: string;
  tanggalMasuk?: string;
  hafalan: HafalanData;
  kehadiran: KehadiranData;
  pesan: string;
}

export interface KelompokData {
  id: 'kelompok-1' | 'kelompok-2' | 'kelompok-3';
  nama: string;
  deskripsi: string;
  anggota: SantriReport[];
}
