import { useState } from 'react';
import { AppView, UserRole } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BerandaPage } from './components/pages/BerandaPage';
import { TentangPage } from './components/pages/TentangPage';
import { PendaftaranPage } from './components/pages/PendaftaranPage';
import { LoginPage } from './components/pages/LoginPage';
import { GuruDashboard } from './components/dashboard/GuruDashboard';
import { WaliDashboard } from './components/dashboard/WaliDashboard';

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('beranda');
  const [loggedInRole, setLoggedInRole] = useState<UserRole | null>(null);

  const handleNavigate = (view: AppView) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogin = (role: UserRole) => {
    setLoggedInRole(role);
    setCurrentView(role === 'guru' ? 'guru-dashboard' : 'wali-dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    setLoggedInRole(null);
    setCurrentView('login');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <Navbar
        currentView={currentView}
        loggedInRole={loggedInRole}
        onNavigate={handleNavigate}
      />

      <main className="flex flex-1 flex-col">
        {currentView === 'beranda' && <BerandaPage onNavigate={handleNavigate} />}
        {currentView === 'tentang' && <TentangPage />}
        {currentView === 'pendaftaran' && <PendaftaranPage onNavigate={handleNavigate} />}
        {currentView === 'login' && <LoginPage onLogin={handleLogin} />}
        {currentView === 'guru-dashboard' && <GuruDashboard onLogout={handleLogout} />}
        {currentView === 'wali-dashboard' && <WaliDashboard onLogout={handleLogout} />}
      </main>

      <Footer />
    </div>
  );
}
