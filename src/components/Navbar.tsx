import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AppView, UserRole } from '../types';
import { BrandLogo } from './BrandMark';
import { GURU_PROFILE, INSTITUTION, WALI_PROFILE } from '../data/mockData';

interface NavbarProps {
  currentView: AppView;
  loggedInRole: UserRole | null;
  onNavigate: (view: AppView) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  loggedInRole,
  onNavigate,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { id: AppView; label: string }[] = [
    { id: 'beranda', label: 'Beranda' },
    { id: 'tentang', label: 'Tentang' },
    { id: 'pendaftaran', label: 'Pendaftaran' },
  ];

  const handleSelect = (view: AppView) => {
    onNavigate(view);
    setMobileOpen(false);
  };

  const accountLabel =
    loggedInRole === 'guru'
      ? `@ ${GURU_PROFILE.nama}`
      : loggedInRole === 'wali'
        ? `@ ${WALI_PROFILE.nama}`
        : 'Log in';

  const accountTarget: AppView =
    loggedInRole === 'guru'
      ? 'guru-dashboard'
      : loggedInRole === 'wali'
        ? 'wali-dashboard'
        : 'login';

  const isAccountActive =
    currentView === 'login' ||
    currentView === 'guru-dashboard' ||
    currentView === 'wali-dashboard';

  return (
    <header className="sticky top-0 z-40 bg-canvas/95 backdrop-blur-sm border-b border-border-subtle">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand mark */}
        <button
          type="button"
          onClick={() => handleSelect('beranda')}
          className="flex items-center gap-3 text-left shrink-0 whitespace-nowrap group cursor-pointer"
        >
          <BrandLogo size="sm" />
          <span className="text-[17px] font-bold tracking-tight text-ink group-hover:text-brand-600 transition-colors">
            {INSTITUTION.appName}
          </span>
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          className="hidden md:flex items-center gap-8"
          aria-label="Navigasi utama"
        >
          {navItems.map((item) => {
            const active = currentView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'text-brand-700 font-semibold'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className="absolute inset-x-0 -bottom-[17px] h-[2px] rounded-full bg-brand-600"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary account action */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={() => handleSelect(accountTarget)}
            className={`whitespace-nowrap shrink-0 cursor-pointer rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
              loggedInRole
                ? isAccountActive
                  ? 'bg-brand-50 text-brand-700 border border-brand-200'
                  : 'text-brand-700 hover:bg-brand-50 border border-transparent hover:border-brand-200'
                : isAccountActive
                  ? 'bg-brand-700 text-white'
                  : 'bg-brand-600 text-white hover:bg-brand-700'
            }`}
          >
            {accountLabel}
          </button>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-border-subtle text-ink hover:bg-surface cursor-pointer"
          aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation panel */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border-subtle bg-canvas px-4 py-3 space-y-1">
          {navItems.map((item) => {
            const active = currentView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`block w-full text-left rounded-lg px-3.5 py-2.5 text-sm font-medium cursor-pointer ${
                  active
                    ? 'bg-brand-50 text-brand-700 font-semibold'
                    : 'text-ink-secondary hover:bg-surface hover:text-ink'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="pt-2 mt-2 border-t border-border-subtle">
            <button
              type="button"
              onClick={() => handleSelect(accountTarget)}
              className={`block w-full text-center rounded-lg px-4 py-2.5 text-sm font-semibold cursor-pointer ${
                loggedInRole
                  ? 'bg-brand-50 text-brand-700 border border-brand-200'
                  : 'bg-brand-600 text-white hover:bg-brand-700'
              }`}
            >
              {accountLabel}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
