import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Sun, Moon } from 'lucide-react';
import { useApp } from '../context/AppContext'; // Sesuaikan path context Anda jika berbeda

export const Header = () => {
  const { t, i18n } = useTranslation();
  // Pastikan Anda mengambil fungsi navigateTo dari context agar tidak reload halaman
  const { navigateTo } = useApp(); 
  const [darkMode, setDarkMode] = useState(false);

  // 1. Cek tema saat halaman pertama kali dimuat (agar tidak reset saat refresh)
  useEffect(() => {
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  // 2. Fungsi ganti tema dengan penyimpanan localStorage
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

  // 3. Fungsi ganti bahasa
  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#1c4234] dark:bg-gray-950 text-white p-4 flex justify-between items-center shadow-md transition-colors duration-300">
      {/* Logo & Nama */}
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigateTo('home')}>
        <img src="/Logo.jpeg" alt="Logo" className="w-10 h-10 rounded-full" />
        <span className="font-bold text-lg hidden md:block">RuangTani</span>
      </div>

      {/* Navigasi Utama */}
      <nav className="hidden md:flex gap-6 text-sm font-semibold">
        <button onClick={() => navigateTo('home')} className="hover:text-yellow-400">{t('nav.home')}</button>
        <button onClick={() => navigateTo('about')} className="hover:text-yellow-400">{t('nav.about')}</button>
        <button onClick={() => navigateTo('program')} className="hover:text-yellow-400">{t('nav.program')}</button>
        <button onClick={() => navigateTo('catalog')} className="hover:text-yellow-400">{t('nav.catalog')}</button>
      </nav>

      {/* Kontrol Kanan: Bahasa & Tema */}
      <div className="flex items-center gap-3">
        {/* Toggle Bahasa */}
        <div className="flex items-center bg-[#0a1f14] rounded-full p-1 border border-green-700">
          <button 
            onClick={() => changeLanguage('id')} 
            className={`px-2 py-1 rounded-full text-xs font-bold transition-all ${i18n.language === 'id' ? 'bg-yellow-500 text-black' : 'text-white hover:text-yellow-400'}`}
          >
            🇮🇩 ID
          </button>
          <button 
            onClick={() => changeLanguage('en')} 
            className={`px-2 py-1 rounded-full text-xs font-bold transition-all ${i18n.language === 'en' ? 'bg-yellow-500 text-black' : 'text-white hover:text-yellow-400'}`}
          >
            🇬🇧 EN
          </button>
        </div>

        {/* Toggle Mode Gelap/Terang */}
        <button 
          onClick={toggleTheme}
          className="p-2 bg-[#0a1f14] rounded-full border border-green-700 hover:bg-green-800 transition-colors"
          title="Ubah Tema"
        >
          {darkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-white" />}
        </button>

        {/* Tombol Login Admin */}
        <button 
          onClick={() => navigateTo('login')} 
          className="bg-yellow-500 text-black px-4 py-2 rounded-lg font-bold text-sm hover:bg-yellow-400 transition-colors hidden sm:block"
        >
          {t('nav.login')}
        </button>
      </div>
    </header>
  );
};