import React, { useRef, useState } from 'react';
import { ArrowRight, Check, ChevronLeft, ChevronRight, Copy } from 'lucide-react';
import { AppView } from '../../types';
import { ACTIVITY_ITEMS, BANK_ACCOUNTS, INSTITUTION, MEDIA_ASSETS } from '../../data/mockData';
import { IslamicLatticeBackground } from '../BrandMark';
import { ExampleDonationQR, SmartImage } from '../PlaceholderVisual';

interface BerandaPageProps {
  onNavigate: (view: AppView) => void;
}

export const BerandaPage: React.FC<BerandaPageProps> = ({ onNavigate }) => {
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleScrollCarousel = (direction: 'prev' | 'next') => {
    const el = carouselRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.72, 300);
    el.scrollBy({
      left: direction === 'next' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  const handleCopyAccount = (id: string, number: string) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(number).catch(() => {});
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((current) => (current === id ? null : current));
    }, 1800);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50/75 via-canvas to-canvas border-b border-border-subtle">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/2 text-brand-700/[0.035]">
          <IslamicLatticeBackground className="h-full w-full" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Copy */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <h1 className="text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.12] tracking-[-0.025em] text-ink text-balance">
                {INSTITUTION.fullName}
              </h1>
              <p className="mt-4 font-editorial text-xl sm:text-2xl font-medium text-brand-700 text-balance">
                {INSTITUTION.tagline}
              </p>
              <p className="mt-3.5 max-w-xl text-base sm:text-[17px] leading-relaxed text-ink-secondary">
                {INSTITUTION.heroDescription}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('pendaftaran')}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-white hover:bg-brand-700 active:scale-[0.99] cursor-pointer whitespace-nowrap"
                >
                  <span>Daftar Sekarang</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('tentang')}
                  className="inline-flex items-center justify-center rounded-xl border border-border-strong bg-canvas px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-ink hover:bg-surface cursor-pointer whitespace-nowrap"
                >
                  Tentang Kami
                </button>
              </div>
            </div>

            {/* Right Visual — Serene Mushalla Interior (Illustrative) */}
            <div className="lg:col-span-6 flex flex-col">
              <figure className="flex-1 flex flex-col">
                <SmartImage
                  src={MEDIA_ASSETS.heroMushalla}
                  alt="Ilustrasi suasana interior ruang belajar Al-Qur’an di mushalla dengan karpet hijau dan rehal kayu"
                  className="aspect-[16/10] lg:aspect-auto lg:min-h-[360px] flex-1 w-full rounded-2xl border border-border-subtle"
                  fallbackLabel="Suasana Ruang Belajar Mushalla"
                />
                <figcaption className="mt-2.5 text-xs text-ink-muted text-right">
                  Foto ilustratif suasana belajar mushalla
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Berita dan Kegiatan Section */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-[30px] font-bold tracking-tight text-ink">
              Berita dan Kegiatan
            </h2>
            <p className="mt-1.5 text-sm sm:text-[15px] text-ink-secondary">
              Rangkaian kegiatan belajar, bimbingan bacaan, dan suasana mushalla.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleScrollCarousel('prev')}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-canvas text-ink-secondary hover:bg-surface hover:text-ink cursor-pointer"
              aria-label="Geser kegiatan ke kiri"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => handleScrollCarousel('next')}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-canvas text-ink-secondary hover:bg-surface hover:text-ink cursor-pointer"
              aria-label="Geser kegiatan ke kanan"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          ref={carouselRef}
          className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth -mx-4 px-4 sm:mx-0 sm:px-0"
          style={{ scrollbarWidth: 'thin' }}
        >
          {ACTIVITY_ITEMS.map((item) => (
            <article
              key={item.id}
              className="snap-start shrink-0 w-[85%] sm:w-[48%] lg:w-[42%] flex flex-col"
            >
              <SmartImage
                src={item.imageUrl}
                alt={item.imageAlt}
                className="aspect-[4/3] w-full rounded-2xl border border-border-subtle"
                imgClassName="hover:scale-[1.03] transition-transform duration-500"
                fallbackLabel={item.title}
              />
              <div className="mt-3.5 px-0.5">
                <div className="flex items-center gap-2 text-xs text-ink-muted">
                  <span className="font-semibold text-brand-700">{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.date}</span>
                </div>
                <h3 className="mt-1 text-base sm:text-[17px] font-bold text-ink">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                  {item.subtitle}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Donasi Section */}
      <section className="bg-surface border-t border-border-subtle">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Copy & Rekening */}
            <div className="lg:col-span-7">
              <h2 className="text-2xl sm:text-[32px] font-bold leading-tight tracking-tight text-ink text-balance">
                Dukung Perjalanan Menghafal Al-Qur’an
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-secondary">
                Setiap kontribusi Anda membantu keberlangsungan operasional mushalla, kebutuhan
                belajar para santri, serta pengembangan fasilitas pendidikan yang nyaman.
              </p>

              <div className="mt-8 divide-y divide-border-subtle border-y border-border-subtle">
                {BANK_ACCOUNTS.map((account) => {
                  const isCopied = copiedId === account.id;
                  return (
                    <div
                      key={account.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-4"
                    >
                      <div>
                        <p className="text-sm font-medium text-ink-secondary">
                          {account.bankName}
                        </p>
                        <p className="mt-0.5 text-lg sm:text-xl font-bold tracking-tight text-ink tabular-nums">
                          {account.accountNumber}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyAccount(account.id, account.accountNumber)}
                        className="inline-flex items-center justify-center gap-1.5 self-start sm:self-center rounded-lg border border-border-subtle bg-canvas px-3.5 py-2 text-xs font-semibold text-ink-secondary hover:border-brand-300 hover:text-brand-700 cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-brand-600" />
                            <span className="text-brand-700">Disalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Salin Nomor</span>
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right QR Code Placeholder Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-border-subtle bg-canvas p-6 sm:p-8 text-center">
                <h3 className="text-base font-bold text-ink">
                  QR Code Donasi e-TAhfiz
                </h3>
                <p className="mt-1 text-xs sm:text-[13px] text-ink-muted">
                  Contoh tampilan - Belum terhubung ke pembayaran aktif
                </p>

                <div className="relative mt-6 mx-auto max-w-[264px] rounded-2xl border border-dashed border-border-strong bg-surface p-6 flex flex-col items-center justify-center">
                  {/* Corner scan brackets */}
                  <span className="absolute top-3 left-3 h-5 w-5 border-t-2 border-l-2 border-brand-600/50 rounded-tl-md" aria-hidden="true" />
                  <span className="absolute top-3 right-3 h-5 w-5 border-t-2 border-r-2 border-brand-600/50 rounded-tr-md" aria-hidden="true" />
                  <span className="absolute bottom-3 left-3 h-5 w-5 border-b-2 border-l-2 border-brand-600/50 rounded-bl-md" aria-hidden="true" />
                  <span className="absolute bottom-3 right-3 h-5 w-5 border-b-2 border-r-2 border-brand-600/50 rounded-br-md" aria-hidden="true" />

                  <ExampleDonationQR className="h-40 w-40" />

                  <p className="mt-3.5 text-sm font-semibold text-ink">QR Code Contoh</p>
                  <p className="text-xs text-ink-muted mt-0.5">Tidak dapat dipindai</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
