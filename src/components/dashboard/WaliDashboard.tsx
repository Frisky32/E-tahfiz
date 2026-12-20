import React, { useState } from 'react';
import { BookUser, LogOut, UserCircle } from 'lucide-react';
import { WaliTab } from '../../types';
import { ANAK_WULAN, WALI_PROFILE } from '../../data/mockData';
import { PeciAvatar } from '../BrandMark';
import { PersonAvatarPlaceholder } from '../PlaceholderVisual';
import { DashboardShell, SidebarItem } from './DashboardShell';
import { ProfileField, SantriReportBlock } from './ReportCards';

interface WaliDashboardProps {
  onLogout: () => void;
}

const WALI_NAV_ITEMS: SidebarItem<WaliTab>[] = [
  { id: 'profil', label: 'Profil', icon: UserCircle },
  { id: 'anak', label: ANAK_WULAN.namaPanggilan, icon: BookUser },
];

export const WaliDashboard: React.FC<WaliDashboardProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState<WaliTab>('profil');

  const handleSelectTab = (tab: WaliTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <DashboardShell
      title="Akun Wali Santri"
      items={WALI_NAV_ITEMS}
      activeItem={activeTab}
      settingsId="pengaturan"
      onSelect={handleSelectTab}
    >
      {/* PROFIL WALI SANTRI */}
      {activeTab === 'profil' && (
        <div className="max-w-3xl">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5 pb-7 border-b border-border-subtle">
            <PeciAvatar className="h-20 w-20" />
            <div className="min-w-0">
              <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-ink">
                {WALI_PROFILE.nama}
              </h1>
              <p className="mt-1 text-sm sm:text-[15px] text-ink-secondary truncate">
                @ {WALI_PROFILE.email}
              </p>
            </div>
          </div>

          <div className="mt-7 space-y-5">
            <ProfileField label="Nama" value={WALI_PROFILE.nama} />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <ProfileField label="Tempat Lahir" value={WALI_PROFILE.tempatLahir} />
              <ProfileField
                label="Tanggal Lahir"
                value={WALI_PROFILE.tanggalLahir}
                placeholder="DD/MM/YYYY"
              />
            </div>

            <ProfileField label="Alamat" value={WALI_PROFILE.alamat} />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <ProfileField label="Tanggal Daftar Akun" value={WALI_PROFILE.tanggalDaftar} />
              <ProfileField label="Posisi" value={WALI_PROFILE.posisi} />
            </div>
          </div>
        </div>
      )}

      {/* PROFIL ANAK & LAPORAN (WULAN) */}
      {activeTab === 'anak' && (
        <div className="max-w-4xl space-y-10">
          {/* Profil Anak */}
          <section>
            <div className="flex items-center gap-4 pb-6 border-b border-border-subtle">
              <PersonAvatarPlaceholder variant="neutral" size="lg" className="h-14 w-14" />
              <div>
                <h1 className="text-2xl sm:text-[26px] font-bold tracking-tight text-ink">
                  {ANAK_WULAN.namaPanggilan}
                </h1>
                <p className="text-sm text-ink-secondary">Profil dan Laporan Santri</p>
              </div>
            </div>

            <div className="mt-6 space-y-5">
              <ProfileField label="Nama" value={ANAK_WULAN.namaLengkap || ''} />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <ProfileField label="Tempat Lahir" value={ANAK_WULAN.tempatLahir || ''} />
                <ProfileField label="Tanggal Lahir" value={ANAK_WULAN.tanggalLahir || ''} />
              </div>

              <ProfileField label="Alamat" value={ANAK_WULAN.alamat || ''} />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <ProfileField label="Tanggal Masuk" value={ANAK_WULAN.tanggalMasuk || ''} />
              </div>
            </div>
          </section>

          {/* Informasi Hafalan, Kehadiran, dan Pesan Guru */}
          <section className="pt-8 border-t border-border-subtle">
            <h2 className="text-xl font-bold tracking-tight text-ink mb-5">
              Informasi Hafalan & Kehadiran
            </h2>
            <SantriReportBlock
              hafalan={ANAK_WULAN.hafalan}
              kehadiran={ANAK_WULAN.kehadiran}
              pesan={ANAK_WULAN.pesan}
            />
          </section>
        </div>
      )}

      {/* PENGATURAN */}
      {activeTab === 'pengaturan' && (
        <div className="max-w-2xl space-y-6">
          <div className="pb-5 border-b border-border-subtle">
            <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-ink">
              Pengaturan
            </h1>
            <p className="mt-1 text-sm text-ink-secondary">
              Informasi akun wali santri pada pratinjau antarmuka e-TAhfiz.
            </p>
          </div>

          <div className="rounded-2xl border border-border-subtle bg-surface p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-border-subtle">
              <div>
                <p className="text-sm font-semibold text-ink">Akun Aktif</p>
                <p className="text-sm text-ink-secondary">{WALI_PROFILE.nama}</p>
              </div>
              <span className="text-sm text-ink-muted">{WALI_PROFILE.email}</span>
            </div>

            <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-ink">Keluar dari Akun</p>
                <p className="text-xs text-ink-muted mt-0.5">
                  Kembali ke halaman masuk untuk berganti peran atau melihat halaman publik.
                </p>
              </div>
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center gap-2 rounded-xl border border-border-strong bg-canvas px-4 py-2.5 text-sm font-semibold text-ink hover:bg-surface-muted cursor-pointer whitespace-nowrap"
              >
                <LogOut className="h-4 w-4" />
                <span>Keluar</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardShell>
  );
};
