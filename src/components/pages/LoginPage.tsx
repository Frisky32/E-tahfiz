import React, { useState } from 'react';
import { Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { UserRole } from '../../types';
import { GURU_PROFILE, INSTITUTION, MEDIA_ASSETS, WALI_PROFILE } from '../../data/mockData';
import { BrandLogo } from '../BrandMark';
import { SmartImage } from '../PlaceholderVisual';

interface LoginPageProps {
  onLogin: (role: UserRole) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [role, setRole] = useState<UserRole>('wali');
  const [email, setEmail] = useState(WALI_PROFILE.email);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSelectRole = (nextRole: UserRole) => {
    setRole(nextRole);
    setEmail(nextRole === 'guru' ? GURU_PROFILE.email : WALI_PROFILE.email);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(role);
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-8rem)] max-w-5xl items-center justify-center px-4 py-10 sm:px-6 sm:py-14">
      <div className="grid w-full grid-cols-1 md:grid-cols-12 overflow-hidden rounded-2xl border border-border-subtle bg-surface">
        {/* Left Supporting Visual Panel (Desktop/Tablet) */}
        <div className="hidden md:flex md:col-span-5 flex-col justify-between bg-[#F7F4EC] border-r border-border-subtle relative overflow-hidden">
          <SmartImage
            src={MEDIA_ASSETS.heroMushalla}
            alt="Ilustrasi suasana interior mushalla tempat belajar Al-Qur’an"
            className="h-full w-full absolute inset-0"
            fallbackLabel={INSTITUTION.fullName}
          />
          <div className="relative z-10 flex h-full flex-col justify-end bg-gradient-to-t from-[#0F2418]/85 via-[#0F2418]/35 to-transparent p-7 text-white">
            <p className="font-editorial text-xl font-medium leading-snug text-balance">
              {INSTITUTION.tagline}
            </p>
            <p className="mt-2 text-xs text-white/80">
              {INSTITUTION.fullName} · Foto ilustratif
            </p>
          </div>
        </div>

        {/* Right Login Form Panel */}
        <div className="md:col-span-7 p-6 sm:p-10 bg-surface">
          {/* Logo & Title */}
          <div className="flex flex-col items-center text-center">
            <BrandLogo size="lg" />
            <h1 className="mt-5 font-editorial text-2xl sm:text-[28px] font-semibold tracking-tight text-ink">
              Masuk ke {INSTITUTION.appName}
            </h1>
            <p className="mt-1 text-sm text-ink-secondary">
              {INSTITUTION.fullName}
            </p>
          </div>

          {/* Role Selector (Wali Santri / Guru) */}
          <div
            className="mt-7 grid grid-cols-2 gap-1.5 rounded-xl bg-surface-muted p-1.5 border border-border-subtle"
            role="tablist"
            aria-label="Pilih peran akun"
          >
            <button
              type="button"
              role="tab"
              aria-selected={role === 'wali'}
              onClick={() => handleSelectRole('wali')}
              className={`rounded-lg py-2.5 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                role === 'wali'
                  ? 'bg-canvas text-brand-700 border border-border-subtle'
                  : 'text-ink-secondary hover:text-ink border border-transparent'
              }`}
            >
              Wali Santri
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={role === 'guru'}
              onClick={() => handleSelectRole('guru')}
              className={`rounded-lg py-2.5 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                role === 'guru'
                  ? 'bg-canvas text-brand-700 border border-border-subtle'
                  : 'text-ink-secondary hover:text-ink border border-transparent'
              }`}
            >
              Guru
            </button>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="block text-sm font-medium text-ink"
              >
                Email atau Nama Pengguna
              </label>
              <div className="relative mt-1.5">
                <span
                  className="pointer-events-none absolute inset-y-0 left-0 flex w-10 items-center justify-center text-ink-muted"
                  aria-hidden="true"
                >
                  <Mail className="h-4 w-4" />
                </span>
                <input
                  id="login-email"
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={
                    role === 'guru' ? 'Friskymehendra123@gmail.com' : 'Marzukisaja123@gmail.com'
                  }
                  className="block w-full rounded-lg border border-border-subtle bg-canvas pl-10 pr-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/15"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-sm font-medium text-ink"
              >
                Kata Sandi
              </label>
              <div className="relative mt-1.5">
                <span
                  className="pointer-events-none absolute inset-y-0 left-0 flex w-10 items-center justify-center text-ink-muted"
                  aria-hidden="true"
                >
                  <Lock className="h-4 w-4" />
                </span>
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi"
                  className="block w-full rounded-lg border border-border-subtle bg-canvas pl-10 pr-11 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/15"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-ink-muted hover:text-ink cursor-pointer"
                  aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="mt-2 w-full rounded-xl bg-brand-600 py-3 text-[15px] font-semibold text-white hover:bg-brand-700 active:scale-[0.99] cursor-pointer"
            >
              Log in
            </button>
          </form>

          <p className="mt-5 text-center text-xs leading-relaxed text-ink-muted">
            Mode prototype tampilan. Klik <span className="font-semibold text-ink-secondary">Log in</span>{' '}
            untuk membuka dashboard {role === 'guru' ? 'Guru' : 'Wali Santri'}.
          </p>
        </div>
      </div>
    </div>
  );
};
