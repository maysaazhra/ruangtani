import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { AdminSidebar } from './components/AdminSidebar';
import { Toast } from './components/Toast';
import { AiAssistantWidget } from './components/AiAssistantWidget';
import { useTranslation } from 'react-i18next';
import { Sun, Moon } from 'lucide-react';

// Public Pages
import { HomePage } from './pages/public/HomePage';
import { TentangKamiPage } from './pages/public/TentangKamiPage';
import { ProgramPage } from './pages/public/ProgramPage';
import { KatalogPage } from './pages/public/KatalogPage';

// Admin Pages
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { InputPanenPage } from './pages/admin/InputPanenPage';
import { RiwayatPanenPage } from './pages/admin/RiwayatPanenPage';
import { StokPage } from './pages/admin/StokPage';
import { LaporanPage } from './pages/admin/LaporanPage';
import { AdminAnalyticsPage } from './pages/admin/AdminAnalyticsPage';
import { KelolaBlokPage } from './pages/admin/KelolaBlokPage';
import { KelolaProdukPage } from './pages/admin/KelolaProdukPage';

const AppContent = () => {
  const { currentView, isAdmin } = useApp();
  const { i18n } = useTranslation();
  const [darkMode, setDarkMode] = useState(false);

  // Logika Tema
  useEffect(() => {
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    if (darkMode) {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
      setDarkMode(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
      setDarkMode(true);
    }
  };

  // 1. Separate Login Page
  if (currentView === 'login') {
    return (
      <main>
        <AdminLoginPage />
        <Toast />
      </main>
    );
  }

  // 2. Admin Mode Layout
  if (isAdmin && currentView.startsWith('admin-')) {
    return (
      <div className="min-h-screen bg-[#f4f7f4] dark:bg-gray-900 flex flex-col lg:flex-row transition-colors duration-300">
        <AdminSidebar />

        <div className="flex-1 lg:pl-72 flex flex-col min-h-screen">
          
          {/* --- HEADER KECIL: BAHASA & TEMA --- */}
          <div className="bg-white dark:bg-gray-800 px-6 py-3 border-b border-gray-200 dark:border-gray-700 flex justify-end items-center gap-3 shadow-sm sticky top-0 z-30 transition-colors duration-300">
            {/* Toggle Bahasa */}
            <div className="flex items-center bg-gray-100 dark:bg-gray-700 rounded-full p-1 border border-gray-300 dark:border-gray-600">
              <button 
                onClick={() => i18n.changeLanguage('id')} 
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${i18n.language === 'id' ? 'bg-[#1c4234] text-white' : 'text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white'}`}
              >
                🇮🇩 ID
              </button>
              <button 
                onClick={() => i18n.changeLanguage('en')} 
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${i18n.language === 'en' ? 'bg-[#1c4234] text-white' : 'text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white'}`}
              >
                🇬🇧 EN
              </button>
            </div>

            {/* Toggle Mode Gelap/Terang */}
            <button 
              onClick={toggleTheme}
              className="p-2 bg-gray-100 dark:bg-gray-700 rounded-full border border-gray-300 dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              title="Ubah Tema"
            >
              {darkMode ? <Sun className="w-4 h-4 text-yellow-500" /> : <Moon className="w-4 h-4 text-gray-700 dark:text-gray-300" />}
            </button>
          </div>
          {/* --- AKHIR HEADER KECIL --- */}

          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            {currentView === 'admin-dashboard' && <AdminDashboard />}
            {currentView === 'admin-input-panen' && <InputPanenPage />}
            {currentView === 'admin-riwayat' && <RiwayatPanenPage />}
            {currentView === 'admin-stok' && <StokPage />}
            {currentView === 'admin-kelola-produk' && <KelolaProdukPage />}
            {currentView === 'admin-kelola-blok' && <KelolaBlokPage />}
            {currentView === 'admin-laporan' && <LaporanPage />}
            {currentView === 'admin-analytics' && <AdminAnalyticsPage />}
          </main>
        </div>

        <Toast />
        <AiAssistantWidget />
      </div>
    );
  }

  // 3. Public Mode Layout
  return (
    <div className="min-h-screen bg-[#f8faf8] dark:bg-gray-900 flex flex-col justify-between transition-colors duration-300">
      <div>
        <Header />
        <main className="min-h-[calc(100vh-250px)]">
          {currentView === 'home' && <HomePage />}
          {(currentView === 'tentang-desa' || currentView === 'sejarah-kelompok') && <TentangKamiPage />}
          {currentView === 'program' && <ProgramPage />}
          {currentView === 'katalog' && <KatalogPage />}
        </main>
      </div>

      <Footer />
      <Toast />
      <AiAssistantWidget />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};