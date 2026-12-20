import React from 'react';
import { BookOpen, CalendarCheck, MessageSquareText } from 'lucide-react';
import { HafalanData, KehadiranData } from '../../types';

interface ProfileFieldProps {
  label: string;
  value: string;
  placeholder?: string;
}

export const ProfileField: React.FC<ProfileFieldProps> = ({
  label,
  value,
  placeholder = 'Belum diisi',
}) => (
  <div>
    <p className="text-sm font-medium text-ink-secondary mb-1.5">{label}</p>
    <div className="rounded-xl border border-border-subtle bg-surface px-4 py-3 text-[15px] leading-snug">
      {value ? (
        <span className="font-medium text-ink">{value}</span>
      ) : (
        <span className="text-ink-muted">{placeholder}</span>
      )}
    </div>
  </div>
);

interface SantriReportBlockProps {
  hafalan: HafalanData;
  kehadiran: KehadiranData;
  pesan: string;
}

export const SantriReportBlock: React.FC<SantriReportBlockProps> = ({
  hafalan,
  kehadiran,
  pesan,
}) => {
  const attendanceRows = [
    { label: 'Hadir', value: kehadiran.hadir, highlight: false },
    { label: 'Izin', value: kehadiran.izin, highlight: kehadiran.izin > 0 },
    { label: 'Sakit', value: kehadiran.sakit, highlight: kehadiran.sakit > 0 },
    {
      label: 'Tanpa Keterangan',
      value: kehadiran.tanpaKeterangan,
      highlight: kehadiran.tanpaKeterangan > 0,
    },
  ];

  const capabilityColor =
    hafalan.kemampuanHafalan === 'Sangat Baik'
      ? 'text-brand-700'
      : hafalan.kemampuanHafalan === 'Baik'
        ? 'text-accent-warm'
        : 'text-ink-secondary';

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
        {/* Card: Hafalan */}
        <section className="rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6 flex flex-col">
          <div className="flex items-center gap-2.5 pb-3 border-b border-border-subtle">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700 border border-brand-200/70">
              <BookOpen className="h-4 w-4" strokeWidth={1.85} />
            </div>
            <h4 className="text-lg font-bold text-ink">Hafalan</h4>
          </div>

          <dl className="mt-4 space-y-4 flex-1 text-sm sm:text-[15px]">
            <div>
              <dt className="text-ink-secondary font-medium">Hafalan Terakhir</dt>
              <dd className="mt-1 font-semibold text-brand-700">
                {hafalan.hafalanTerakhir}
              </dd>
            </div>

            <div>
              <dt className="text-ink-secondary font-medium">Jumlah Hafalan</dt>
              <dd className="mt-1 space-y-0.5 font-semibold text-ink">
                {hafalan.jumlahHafalan.map((item) => (
                  <p key={item}>{item}</p>
                ))}
              </dd>
            </div>

            <div>
              <dt className="text-ink-secondary font-medium">Kemampuan Hafalan</dt>
              <dd className={`mt-1 font-semibold ${capabilityColor}`}>
                {hafalan.kemampuanHafalan}
              </dd>
            </div>
          </dl>
        </section>

        {/* Card: Kehadiran */}
        <section className="rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6 flex flex-col">
          <div className="flex items-center gap-2.5 pb-3 border-b border-border-subtle">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700 border border-brand-200/70">
              <CalendarCheck className="h-4 w-4" strokeWidth={1.85} />
            </div>
            <h4 className="text-lg font-bold text-ink">Kehadiran</h4>
          </div>

          <div className="mt-4 flex-1 flex flex-col justify-between text-sm sm:text-[15px]">
            <dl className="space-y-2">
              {attendanceRows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-4"
                >
                  <dt className="text-ink-secondary">{row.label}</dt>
                  <dd
                    className={`font-semibold tabular-nums ${
                      row.highlight ? 'text-accent-warm' : 'text-ink'
                    }`}
                  >
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            <dl className="mt-4 pt-3.5 border-t border-border-subtle space-y-2">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-ink-secondary">Total Hadir</dt>
                <dd className="font-semibold text-ink tabular-nums">
                  {kehadiran.totalHadir}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-ink-secondary">Total Pertemuan</dt>
                <dd className="font-semibold text-ink tabular-nums">
                  {kehadiran.totalPertemuan}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 pt-1">
                <dt className="font-semibold text-ink">Persentase</dt>
                <dd className="text-base font-bold text-brand-700 tabular-nums">
                  {kehadiran.persentase}%
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </div>

      {/* Card: Pesan */}
      <section className="rounded-2xl border border-border-subtle bg-brand-50/60 p-5 sm:p-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-canvas text-brand-700 border border-brand-200/80">
            <MessageSquareText className="h-4 w-4" strokeWidth={1.85} />
          </div>
          <h4 className="text-base font-bold text-ink">Pesan</h4>
        </div>
        <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-ink-secondary">
          {pesan}
        </p>
      </section>
    </div>
  );
};
