import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Sun, Moon, Home, Info, TrendingUp, ShoppingBag, ChevronDown, User, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Header = () => {
  const { t, i18n } = useTranslation();
  const { navigateTo, currentView } = useApp();
  const [darkMode, setDarkMode] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);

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

  const menuClass = (viewName) => {
    const isActive = currentView === viewName;
    return `flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all ${
      isActive ? 'bg-[#1c4234] text-white' : 'text-gray-500 hover:text-[#1c4234] hover:bg-gray-100'
    }`;
  };

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-gray-950 shadow-sm border-b border-gray-100 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center">
        
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigateTo('home')}>
          <img src="/logo-desa.jpeg" alt="Logo RuangTani" className="w-10 h-10 rounded-full object-cover" />
          <div className="flex flex-col">
            <span className="font-bold text-xl text-[#1c4234] dark:text-white leading-tight">RuangTani</span>
            <span className="text-[10px] text-gray-500 dark:text-gray-400 font-medium">Marsudi Among Tani</span>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-1 bg-gray-50 dark:bg-gray-900/50 p-1.5 rounded-full border border-gray-100 dark:border-gray-800">
          <button onClick={() => navigateTo('home')} className={menuClass('home')}>
            <Home className="w-4 h-4" /> {t('nav.home')}
          </button>
          
          <div className="relative">
            <button 
              onClick={() => setIsAboutOpen(!isAboutOpen)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all ${currentView.startsWith('tentang') || currentView.startsWith('sejarah') ? 'bg-[#1c4234] text-white' : 'text-gray-500 hover:text-[#1c4234] hover:bg-gray-100'}`}
            >
              <Info className="w-4 h-4" /> {t('nav.about')} <ChevronDown className={`w-3 h-3 transition-transform ${isAboutOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {isAboutOpen && (
              <div className="absolute top-full left-0 mt-2 w-64 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 z-50">
                <button onClick={() => { navigateTo('tentang-desa'); setIsAboutOpen(false); }} className="w-full flex items-start gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-t-xl text-left">
                  <div className="p-2 bg-green-50 text-green-600 rounded-lg"><Info className="w-4 h-4" /></div>
                  <div>
                    <div className="font-bold text-sm text-gray-800 dark:text-white">{t('about.profileTitle')}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{t('about.profileDesc')}</div>
                  </div>
                </button>
                <button onClick={() => { navigateTo('sejarah-kelompok'); setIsAboutOpen(false); }} className="w-full flex items-start gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-b-xl text-left">
                  <div className="p-2 bg-amber-50 text-amber-600 rounded-lg"><Users className="w-4 h-4" /></div>
                  <div>
                    <div className="font-bold text-sm text-gray-800 dark:text-white">{t('about.historyTitle')}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{t('about.historyDesc')}</div>
                  </div>
                </button>
              </div>
            )}
          </div>

          <button onClick={() => navigateTo('program')} className={menuClass('program')}>
            <TrendingUp className="w-4 h-4" /> {t('nav.program')}
          </button>

          <button onClick={() => navigateTo('katalog')} className={menuClass('katalog')}>
            <ShoppingBag className="w-4 h-4" /> {t('nav.catalog')}
          </button>
        </nav>

        <div className="flex items-center gap-3">
          <div className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-full p-1 border border-gray-200 dark:border-gray-700">
            <button onClick={() => i18n.changeLanguage('id')} className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all ${i18n.language === 'id' ? 'bg-white dark:bg-gray-600 text-black dark:text-white shadow-sm' : 'text-gray-500 dark:text-gray-400'}`}>ID</button>
            <button onClick={() => i18n.changeLanguage('en')} className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all ${i18n.language === 'en' ? 'bg-white dark:bg-gray-600 text-black dark:text-white shadow-sm' : 'text-gray-500 dark:text-gray-400'}`}>EN</button>
          </div>

          <button onClick={toggleTheme} className="p-2 bg-gray-100 dark:bg-gray-800 rounded-full border border-gray-200 dark:border-gray-700 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
            {darkMode ? <Sun className="w-4 h-4 text-yellow-500" /> : <Moon className="w-4 h-4 text-gray-600" />}
          </button>

          <button onClick={() => navigateTo('login')} className="bg-[#1c4234] text-white px-5 py-2.5 rounded-full font-bold text-sm flex items-center gap-2 hover:bg-[#0a1f14] transition-colors shadow-md">
            <User className="w-4 h-4" /> <span className="hidden sm:inline">{t('nav.login')}</span>
          </button>
        </div>
      </div>
    </header>
  );
};