import React, { useState } from 'react';
import { LogOut, UserCircle, Users } from 'lucide-react';
import { GuruTab } from '../../types';
import { GURU_PROFILE, KELOMPOK_LIST } from '../../data/mockData';
import { PeciAvatar } from '../BrandMark';
import { PersonAvatarPlaceholder } from '../PlaceholderVisual';
import { DashboardShell, SidebarItem } from './DashboardShell';
import { ProfileField, SantriReportBlock } from './ReportCards';

interface GuruDashboardProps {
  onLogout: () => void;
}

const GURU_NAV_ITEMS: SidebarItem<GuruTab>[] = [
  { id: 'profil', label: 'Profil', icon: UserCircle },
  { id: 'kelompok-1', label: 'Kelompok 1', icon: Users },
  { id: 'kelompok-2', label: 'Kelompok 2', icon: Users },
  { id: 'kelompok-3', label: 'Kelompok 3', icon: Users },
];

export const GuruDashboard: React.FC<GuruDashboardProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState<GuruTab>('profil');
  const [selectedSantriId, setSelectedSantriId] = useState<string | null>(null);

  const handleSelectTab = (tab: GuruTab) => {
    setActiveTab(tab);
    setSelectedSantriId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeKelompok = KELOMPOK_LIST.find((k) => k.id === activeTab);

  const visibleReports = activeKelompok
    ? selectedSantriId
      ? activeKelompok.anggota.filter((a) => a.id === selectedSantriId)
      : activeKelompok.anggota
    : [];

  return (
    <DashboardShell
      title="Akun Guru"
      items={GURU_NAV_ITEMS}
      activeItem={activeTab}
      settingsId="pengaturan"
      onSelect={handleSelectTab}
    >
      {/* PROFIL GURU */}
      {activeTab === 'profil' && (
        <div className="max-w-3xl">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5 pb-7 border-b border-border-subtle">
            <PeciAvatar className="h-20 w-20" />
            <div className="min-w-0">
              <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-ink">
                {GURU_PROFILE.nama}
              </h1>
              <p className="mt-1 text-sm sm:text-[15px] text-ink-secondary truncate">
                @ {GURU_PROFILE.email}
              </p>
            </div>
          </div>

          <div className="mt-7 space-y-5">
            <ProfileField label="Nama" value={GURU_PROFILE.nama} />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <ProfileField label="Tempat Lahir" value={GURU_PROFILE.tempatLahir} />
              <ProfileField
                label="Tanggal Lahir"
                value={GURU_PROFILE.tanggalLahir}
                placeholder="DD/MM/YYYY"
              />
            </div>

            <ProfileField label="Alamat" value={GURU_PROFILE.alamat} />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <ProfileField label="Tanggal Bertugas" value={GURU_PROFILE.tanggalBertugas} />
              <ProfileField label="Posisi" value={GURU_PROFILE.posisi} />
            </div>
          </div>
        </div>
      )}

      {/* KELOMPOK & LAPORAN SANTRI */}
      {activeKelompok && (
        <div className="space-y-10 max-w-4xl">
          {/* Header & Anggota Kelompok */}
          <section>
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
              <div>
                <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-ink">
                  Anggota Kelompok
                </h1>
                <p className="mt-1 text-sm text-ink-secondary">
                  {activeKelompok.nama} · {activeKelompok.anggota.length} santri
                </p>
              </div>
              {selectedSantriId && (
                <button
                  type="button"
                  onClick={() => setSelectedSantriId(null)}
                  className="text-sm font-semibold text-brand-700 hover:text-brand-800 underline underline-offset-4 cursor-pointer"
                >
                  Tampilkan semua santri
                </button>
              )}
            </div>

            <div className="rounded-2xl border border-border-subtle bg-canvas p-4 sm:p-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeKelompok.anggota.map((santri) => {
                  const isSelected = selectedSantriId === santri.id;
                  return (
                    <button
                      key={santri.id}
                      type="button"
                      onClick={() =>
                        setSelectedSantriId((prev) =>
                          prev === santri.id ? null : santri.id,
                        )
                      }
                      className={`flex items-center gap-3.5 rounded-xl px-3.5 py-2.5 text-left cursor-pointer transition-colors border ${
                        isSelected
                          ? 'bg-brand-50 border-brand-300 text-brand-800'
                          : 'bg-surface/60 border-transparent hover:bg-surface hover:border-border-subtle text-ink'
                      }`}
                    >
                      <PersonAvatarPlaceholder variant="neutral" size="sm" />
                      <span className="text-[15px] font-medium truncate">
                        {santri.namaPanggilan}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Laporan Santri */}
          <section className="space-y-8">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-ink">
              Laporan Santri
            </h2>

            <div className="space-y-10">
              {visibleReports.map((santri, idx) => (
                <article
                  key={santri.id}
                  className={`${idx > 0 ? 'pt-10 border-t border-border-subtle' : ''}`}
                >
                  <div className="flex items-center gap-3.5 mb-5">
                    <PersonAvatarPlaceholder variant="neutral" size="md" />
                    <h3 className="text-lg font-bold text-ink">
                      {santri.namaPanggilan}
                    </h3>
                  </div>

                  <SantriReportBlock
                    hafalan={santri.hafalan}
                    kehadiran={santri.kehadiran}
                    pesan={santri.pesan}
                  />
                </article>
              ))}
            </div>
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
              Informasi akun guru pada pratinjau antarmuka e-TAhfiz.
            </p>
          </div>

          <div className="rounded-2xl border border-border-subtle bg-surface p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-border-subtle">
              <div>
                <p className="text-sm font-semibold text-ink">Akun Aktif</p>
                <p className="text-sm text-ink-secondary">{GURU_PROFILE.nama}</p>
              </div>
              <span className="text-sm text-ink-muted">{GURU_PROFILE.email}</span>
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
