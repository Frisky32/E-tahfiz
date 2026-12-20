import React, { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, Mic } from 'lucide-react';
import {
  INSTITUTION,
  INSTITUTION_STATS,
  MAIN_PROGRAMS,
  MEDIA_ASSETS,
  TEACHERS_PLACEHOLDER,
} from '../../data/mockData';
import {
  PersonAvatarPlaceholder,
  SmartImage,
  TeacherPortraitPlaceholder,
} from '../PlaceholderVisual';

const PROGRAM_IMAGES: Record<string, { src: string; alt: string }> = {
  tahfidz: {
    src: MEDIA_ASSETS.setoranTahfiz,
    alt: 'Ilustrasi santri menyetorkan hafalan Al-Qur’an dalam kelompok',
  },
  tahsin: {
    src: MEDIA_ASSETS.tahsinBimbingan,
    alt: 'Ilustrasi bimbingan membaca Al-Qur’an (tahsin)',
  },
};

export const TentangPage: React.FC = () => {
  const [showFullHistory, setShowFullHistory] = useState(false);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 space-y-16">
      {/* Profil Pengajar */}
      <section>
        <div className="max-w-2xl">
          <h1 className="text-3xl sm:text-[36px] font-bold tracking-tight text-ink">
            Profil Pengajar
          </h1>
          <p className="mt-2 text-base text-ink-secondary">
            Daftar pengajar yang membimbing kegiatan Tahfiz dan Tahsin di{' '}
            {INSTITUTION.fullName}. Foto profil menggunakan placeholder hingga dokumentasi
            asli tersedia.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {TEACHERS_PLACEHOLDER.map((teacher, idx) => (
            <article
              key={teacher.id}
              className="flex items-center gap-5 rounded-2xl border border-border-subtle bg-canvas p-4 sm:p-5 hover:border-brand-200 transition-colors"
            >
              <TeacherPortraitPlaceholder gender={teacher.gender} index={idx + 1} />

              <dl className="min-w-0 flex-1 space-y-2 text-sm">
                <div>
                  <dt className="text-xs text-ink-muted">{teacher.nama}</dt>
                  <dd className="truncate font-semibold text-ink">
                    Pengajar {idx + 1}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-muted">{teacher.alamat}</dt>
                  <dd className="truncate text-ink-secondary">Belum tersedia</dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-muted">{teacher.pendidikan}</dt>
                  <dd className="truncate text-ink-secondary">Belum tersedia</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </section>

      {/* Statistik & Kegiatan Utama */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Statistik Card */}
        <div className="lg:col-span-5 rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8 flex flex-col justify-between">
          <div className="space-y-6 my-auto">
            {INSTITUTION_STATS.map((stat) => (
              <div key={stat.id} className="flex items-center gap-4">
                <PersonAvatarPlaceholder variant={stat.iconType} size="md" className="h-12 w-12" />
                <div>
                  <p className="text-2xl sm:text-[26px] font-bold leading-tight text-ink tabular-nums">
                    {stat.count}{' '}
                    <span className="text-lg font-semibold text-ink-secondary">{stat.unit}</span>
                  </p>
                  <p className="text-sm font-medium text-ink-secondary">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Kegiatan Utama Card */}
        <div className="lg:col-span-7 rounded-2xl border border-border-subtle bg-canvas p-6 sm:p-8">
          <h2 className="text-2xl font-bold tracking-tight text-ink">Kegiatan Utama</h2>

          <div className="mt-6 divide-y divide-border-subtle">
            {MAIN_PROGRAMS.map((program) => {
              const media = PROGRAM_IMAGES[program.id];
              const Icon = program.id === 'tahfidz' ? BookOpen : Mic;
              return (
                <div
                  key={program.id}
                  className="py-5 first:pt-0 last:pb-0 flex flex-col sm:flex-row gap-4 sm:items-start"
                >
                  {media && (
                    <SmartImage
                      src={media.src}
                      alt={media.alt}
                      className="aspect-[4/3] w-full sm:w-36 shrink-0 rounded-xl border border-border-subtle"
                      fallbackLabel={program.title}
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-brand-700">
                      <Icon className="h-4 w-4 shrink-0" strokeWidth={2} />
                      <h3 className="text-lg font-semibold">{program.title}</h3>
                    </div>
                    <p className="mt-1.5 font-editorial text-[15px] leading-relaxed text-ink-secondary">
                      {program.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sejarah 2018 */}
      <section className="rounded-2xl border border-border-subtle bg-brand-50/50 p-6 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <span className="block font-editorial text-5xl sm:text-6xl font-semibold leading-none tracking-tight text-brand-700 tabular-nums">
              {INSTITUTION.foundedYear}
            </span>

            <p className="mt-5 font-editorial text-base sm:text-[17px] leading-[1.75] text-ink">
              {INSTITUTION.historySummary}
            </p>
            {showFullHistory && (
              <p className="mt-4 font-editorial text-base sm:text-[17px] leading-[1.75] text-ink-secondary">
                {INSTITUTION.historyExtended}
              </p>
            )}

            <button
              type="button"
              onClick={() => setShowFullHistory((prev) => !prev)}
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800 underline underline-offset-4 cursor-pointer"
            >
              <span>{showFullHistory ? 'Tutup' : 'Selengkapnya'}</span>
              {showFullHistory ? (
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>

          <figure className="lg:col-span-5">
            <SmartImage
              src={MEDIA_ASSETS.mushallaLuar}
              alt="Ilustrasi bangunan mushalla bernuansa hijau di lingkungan asri Sumatera Barat"
              className="aspect-[4/3] w-full rounded-2xl border border-border-subtle"
              fallbackLabel="Lingkungan Mushalla"
            />
            <figcaption className="mt-2 text-xs text-ink-muted text-right">
              Foto ilustratif bangunan mushalla
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Ilustrasi Fasilitas Belajar */}
      <section>
        <div className="max-w-2xl mb-6">
          <h2 className="text-2xl font-bold tracking-tight text-ink">
            Fasilitas & Lingkungan Belajar
          </h2>
          <p className="mt-1.5 text-sm sm:text-[15px] text-ink-secondary">
            Gambaran suasana ruang belajar dan sarana pendukung kegiatan santri.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <figure>
            <SmartImage
              src={MEDIA_ASSETS.heroMushalla}
              alt="Ilustrasi ruang utama mushalla dengan karpet hijau dan rehal kayu"
              className="aspect-[16/10] w-full rounded-2xl border border-border-subtle"
              fallbackLabel="Ruang Utama Mushalla"
            />
            <figcaption className="mt-2.5 flex items-baseline justify-between gap-3">
              <span className="text-sm font-semibold text-ink">Ruang Utama Mushalla</span>
              <span className="text-xs text-ink-muted">Foto ilustratif</span>
            </figcaption>
          </figure>

          <figure>
            <SmartImage
              src={MEDIA_ASSETS.fasilitasBelajar}
              alt="Ilustrasi sudut rak mushaf Al-Qur’an dan rehal kayu yang tertata rapi"
              className="aspect-[16/10] w-full rounded-2xl border border-border-subtle"
              fallbackLabel="Rak Mushaf & Rehal"
            />
            <figcaption className="mt-2.5 flex items-baseline justify-between gap-3">
              <span className="text-sm font-semibold text-ink">Sudut Mushaf & Rehal Belajar</span>
              <span className="text-xs text-ink-muted">Foto ilustratif</span>
            </figcaption>
          </figure>
        </div>
      </section>
    </div>
  );
};
