import React, { useRef, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  CloudUpload,
  FileText,
  Hash,
  Mail,
  MapPin,
  Phone,
  User,
  X,
} from 'lucide-react';
import { AppView } from '../../types';
import { INSTITUTION, MEDIA_ASSETS } from '../../data/mockData';
import { SmartImage } from '../PlaceholderVisual';

interface PendaftaranPageProps {
  onNavigate: (view: AppView) => void;
}

interface FormState {
  namaLengkap: string;
  tempatLahir: string;
  tanggalLahir: string;
  umur: string;
  namaAyah: string;
  waAyah: string;
  namaIbu: string;
  waIbu: string;
  emailOrangTua: string;
}

const initialForm: FormState = {
  namaLengkap: '',
  tempatLahir: '',
  tanggalLahir: '',
  umur: '',
  namaAyah: '',
  waAyah: '',
  namaIbu: '',
  waIbu: '',
  emailOrangTua: '',
};

function calculateAgeFromDate(dateString: string): string {
  if (!dateString) return '';
  const birth = new Date(dateString);
  if (Number.isNaN(birth.getTime())) return '';
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age -= 1;
  }
  return age >= 0 && age <= 100 ? String(age) : '';
}

export const PendaftaranPage: React.FC<PendaftaranPageProps> = ({ onNavigate }) => {
  const [form, setForm] = useState<FormState>(initialForm);
  const [kkFileName, setKkFileName] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => {
      if (field === 'tanggalLahir') {
        const autoAge = calculateAgeFromDate(value);
        return { ...prev, tanggalLahir: value, umur: autoAge || prev.umur };
      }
      return { ...prev, [field]: value };
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setKkFileName(file.name);
    }
  };

  const handleClearFile = () => {
    setKkFileName(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setForm(initialForm);
    handleClearFile();
    setSubmitted(false);
  };

  const inputBase =
    'block w-full rounded-lg border border-border-subtle bg-canvas py-2.5 pr-3.5 pl-10 text-sm text-ink placeholder:text-ink-muted focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/15';
  const labelClass = 'block text-sm font-medium text-ink';
  const iconWrap =
    'pointer-events-none absolute inset-y-0 left-0 flex w-10 items-center justify-center text-ink-muted';

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mb-8 max-w-2xl">
        <h1 className="text-3xl sm:text-[36px] font-bold tracking-tight text-ink">
          Pendaftaran Santri Baru
        </h1>
        <p className="mt-2 text-base text-ink-secondary">
          Lengkapi formulir berikut untuk mendaftarkan calon santri baru di {INSTITUTION.fullName}.
        </p>
      </div>

      {submitted ? (
        <div className="mx-auto max-w-2xl rounded-2xl border border-border-subtle bg-surface p-8 sm:p-10 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-100 text-brand-700">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <h2 className="mt-5 text-2xl font-bold text-ink">
            Pendaftaran Berhasil Dikirim
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm sm:text-base text-ink-secondary">
            Terima kasih. Ini adalah pratinjau antarmuka (prototype), sehingga data pendaftaran
            tidak dikirim atau disimpan ke server.
          </p>

          <dl className="mx-auto mt-6 max-w-md rounded-xl border border-border-subtle bg-canvas p-5 text-left text-sm space-y-2.5">
            <div className="flex justify-between gap-4">
              <dt className="text-ink-muted">Nama Lengkap</dt>
              <dd className="font-semibold text-ink text-right">
                {form.namaLengkap || '—'}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-ink-muted">Tempat, Tanggal Lahir</dt>
              <dd className="font-medium text-ink text-right">
                {form.tempatLahir || '—'}, {form.tanggalLahir || '—'}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-ink-muted">Email Orang Tua</dt>
              <dd className="font-medium text-ink text-right truncate">
                {form.emailOrangTua || '—'}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-ink-muted">Kartu Keluarga</dt>
              <dd className="font-medium text-ink text-right truncate">
                {kkFileName || 'Belum diunggah'}
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="rounded-xl border border-border-strong bg-canvas px-5 py-2.5 text-sm font-semibold text-ink hover:bg-surface-muted cursor-pointer"
            >
              Isi Formulir Lainnya
            </button>
            <button
              type="button"
              onClick={() => onNavigate('beranda')}
              className="rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 cursor-pointer"
            >
              Kembali ke Beranda
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Supporting Visual Column */}
          <aside className="hidden lg:block lg:col-span-4 sticky top-24">
            <div className="overflow-hidden rounded-2xl border border-border-subtle bg-[#F7F4EC]">
              <SmartImage
                src={MEDIA_ASSETS.ilustrasiIslami}
                alt="Ilustrasi Al-Qur’an terbuka di atas rehal kayu di bawah lengkungan arsitektur Islami"
                className="aspect-[3/4] w-full"
                fallbackLabel="Ilustrasi Pendidikan Islam"
              />
              <div className="p-5 bg-surface border-t border-border-subtle">
                <p className="font-editorial text-base font-medium text-ink">
                  {INSTITUTION.tagline}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                  Siapkan salinan Kartu Keluarga dalam format PDF, JPG, atau PNG sebelum
                  mengirimkan formulir pendaftaran.
                </p>
              </div>
            </div>
          </aside>

          {/* Form Column */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-8 rounded-2xl border border-border-subtle bg-surface p-6 sm:p-9"
          >
            <h2 className="text-center font-editorial text-xl sm:text-2xl font-medium text-ink mb-7">
              Formulir Pendaftaran Santri Baru
            </h2>

            <div className="space-y-5">
              {/* Nama Lengkap */}
              <div>
                <label htmlFor="nama-lengkap" className={labelClass}>
                  Nama Lengkap
                </label>
                <div className="relative mt-1.5">
                  <span className={iconWrap} aria-hidden="true">
                    <User className="h-4 w-4" />
                  </span>
                  <input
                    id="nama-lengkap"
                    type="text"
                    required
                    placeholder="Masukkan nama lengkap calon santri"
                    value={form.namaLengkap}
                    onChange={(e) => handleChange('namaLengkap', e.target.value)}
                    className={inputBase}
                  />
                </div>
              </div>

              {/* Tempat Lahir, Tanggal Lahir, Umur */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5">
                <div className="sm:col-span-5">
                  <label htmlFor="tempat-lahir" className={labelClass}>
                    Tempat Lahir
                  </label>
                  <div className="relative mt-1.5">
                    <span className={iconWrap} aria-hidden="true">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <input
                      id="tempat-lahir"
                      type="text"
                      placeholder="Contoh: Biaro"
                      value={form.tempatLahir}
                      onChange={(e) => handleChange('tempatLahir', e.target.value)}
                      className={inputBase}
                    />
                  </div>
                </div>
                <div className="sm:col-span-4">
                  <label htmlFor="tanggal-lahir" className={labelClass}>
                    Tanggal Lahir
                  </label>
                  <div className="relative mt-1.5">
                    <span className={iconWrap} aria-hidden="true">
                      <Calendar className="h-4 w-4" />
                    </span>
                    <input
                      id="tanggal-lahir"
                      type="date"
                      value={form.tanggalLahir}
                      onChange={(e) => handleChange('tanggalLahir', e.target.value)}
                      className={inputBase}
                    />
                  </div>
                </div>
                <div className="sm:col-span-3">
                  <label htmlFor="umur" className={labelClass}>
                    Umur
                  </label>
                  <div className="relative mt-1.5">
                    <span className={iconWrap} aria-hidden="true">
                      <Hash className="h-4 w-4" />
                    </span>
                    <input
                      id="umur"
                      type="number"
                      min={0}
                      max={100}
                      placeholder="Tahun"
                      value={form.umur}
                      onChange={(e) => handleChange('umur', e.target.value)}
                      className={`${inputBase} tabular-nums`}
                    />
                  </div>
                </div>
              </div>

              {/* Nama Ayah & Nomor WA Ayah */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="nama-ayah" className={labelClass}>
                    Nama Ayah
                  </label>
                  <div className="relative mt-1.5">
                    <span className={iconWrap} aria-hidden="true">
                      <User className="h-4 w-4" />
                    </span>
                    <input
                      id="nama-ayah"
                      type="text"
                      placeholder="Masukkan nama ayah"
                      value={form.namaAyah}
                      onChange={(e) => handleChange('namaAyah', e.target.value)}
                      className={inputBase}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="wa-ayah" className={labelClass}>
                    Nomor WA Ayah
                  </label>
                  <div className="relative mt-1.5">
                    <span className={iconWrap} aria-hidden="true">
                      <Phone className="h-4 w-4" />
                    </span>
                    <input
                      id="wa-ayah"
                      type="tel"
                      placeholder="08xxxxxxxxxx"
                      value={form.waAyah}
                      onChange={(e) => handleChange('waAyah', e.target.value)}
                      className={`${inputBase} tabular-nums`}
                    />
                  </div>
                </div>
              </div>

              {/* Nama Ibu & Nomor WA Ibu */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="nama-ibu" className={labelClass}>
                    Nama Ibu
                  </label>
                  <div className="relative mt-1.5">
                    <span className={iconWrap} aria-hidden="true">
                      <User className="h-4 w-4" />
                    </span>
                    <input
                      id="nama-ibu"
                      type="text"
                      placeholder="Masukkan nama ibu"
                      value={form.namaIbu}
                      onChange={(e) => handleChange('namaIbu', e.target.value)}
                      className={inputBase}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="wa-ibu" className={labelClass}>
                    Nomor WA Ibu
                  </label>
                  <div className="relative mt-1.5">
                    <span className={iconWrap} aria-hidden="true">
                      <Phone className="h-4 w-4" />
                    </span>
                    <input
                      id="wa-ibu"
                      type="tel"
                      placeholder="08xxxxxxxxxx"
                      value={form.waIbu}
                      onChange={(e) => handleChange('waIbu', e.target.value)}
                      className={`${inputBase} tabular-nums`}
                    />
                  </div>
                </div>
              </div>

              {/* Email Orang Tua */}
              <div>
                <label htmlFor="email-orang-tua" className={labelClass}>
                  Email Orang Tua
                </label>
                <div className="relative mt-1.5">
                  <span className={iconWrap} aria-hidden="true">
                    <Mail className="h-4 w-4" />
                  </span>
                  <input
                    id="email-orang-tua"
                    type="email"
                    placeholder="nama@email.com"
                    value={form.emailOrangTua}
                    onChange={(e) => handleChange('emailOrangTua', e.target.value)}
                    className={inputBase}
                  />
                </div>
              </div>

              {/* Upload Kartu Keluarga */}
              <div className="pt-3">
                <input
                  ref={fileInputRef}
                  id="upload-kk"
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleFileChange}
                  className="sr-only"
                />
                {kkFileName ? (
                  <div className="mx-auto max-w-sm rounded-xl border border-brand-200 bg-brand-50/70 px-4 py-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="h-10 w-10 shrink-0 rounded-lg bg-canvas border border-brand-200 flex items-center justify-center text-brand-700">
                        <FileText className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-ink truncate">{kkFileName}</p>
                        <p className="text-xs text-ink-muted">Kartu Keluarga dipilih</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleClearFile}
                      className="h-8 w-8 shrink-0 rounded-lg flex items-center justify-center text-ink-secondary hover:bg-canvas hover:text-ink cursor-pointer"
                      aria-label="Hapus file Kartu Keluarga"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <label
                    htmlFor="upload-kk"
                    className="mx-auto flex max-w-xs cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-border-strong bg-canvas px-6 py-7 text-center hover:border-brand-500 hover:bg-brand-50/40 transition-colors"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                      <CloudUpload className="h-6 w-6" strokeWidth={1.7} />
                    </div>
                    <span className="mt-3 text-sm font-semibold text-ink">
                      Upload Kartu Keluarga
                    </span>
                    <span className="mt-1 text-xs text-ink-muted">
                      PDF, JPG, atau PNG
                    </span>
                  </label>
                )}
              </div>

              {/* Submit button */}
              <div className="pt-4 flex justify-center">
                <button
                  type="submit"
                  className="w-full sm:w-auto min-w-[220px] rounded-xl bg-brand-600 px-8 py-3 text-sm sm:text-[15px] font-semibold text-white hover:bg-brand-700 active:scale-[0.99] cursor-pointer"
                >
                  Kirim Pendaftaran
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
