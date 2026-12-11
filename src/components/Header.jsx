import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Sun, Moon } from 'lucide-react';
import { useApp } from '../context/AppContext'; // Sesuaikan path jika berbeda

export const Header = () => {
  const { t, i18n } = useTranslation();
  const { navigateTo } = useApp(); // Ambil fungsi navigasi dari context
  const [darkMode, setDarkMode] = useState(false);

  // Cek tema saat halaman dimuat
  useEffect(() => {
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  // Fungsi Ganti Tema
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

  // Fungsi Ganti Bahasa
  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#1c4234] dark:bg-gray-950 text-white p-4 flex justify-between items-center shadow-md transition-colors duration-300">
      {/* Logo & Nama */}
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigateTo('home')}>
        {/* PASTIKAN FILE logo-desa.jpeg SUDAH DIPINDAHKAN KE FOLDER public */}
        <img 
          src="/logo-desa.jpeg" 
          alt="Logo RuangTani" 
          className="w-10 h-10 rounded-full object-cover bg-white" 
          onError={(e) => { e.currentTarget.src = '/Logo.jpeg'; }} // Fallback jika gagal
        />
        <span className="font-bold text-lg hidden md:block">RuangTani</span>
      </div>

      {/* Navigasi Utama */}
      <nav className="hidden md:flex gap-6 text-sm font-semibold">
        <button onClick={() => navigateTo('home')} className="hover:text-yellow-400 transition-colors">{t('nav.home')}</button>
        <button onClick={() => navigateTo('tentang-desa')} className="hover:text-yellow-400 transition-colors">{t('nav.about')}</button>
        <button onClick={() => navigateTo('program')} className="hover:text-yellow-400 transition-colors">{t('nav.program')}</button>
        <button onClick={() => navigateTo('katalog')} className="hover:text-yellow-400 transition-colors">{t('nav.catalog')}</button>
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