import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'lucide-react'; // Gunakan ikon jika perlu

export const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-[#1c4234] dark:bg-gray-950 text-white py-10 mt-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Kolom 1: Tentang */}
        <div>
          <h3 className="text-lg font-bold mb-3">{t('footer.about')}</h3>
          <p className="text-sm text-gray-300 leading-relaxed">{t('footer.aboutDesc')}</p>
        </div>

        {/* Kolom 2: Tautan Cepat */}
        <div>
          <h3 className="text-lg font-bold mb-3">{t('footer.quickLinks')}</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><a href="/" className="hover:text-[#95d5b2] transition-colors">{t('nav.home')}</a></li>
            <li><a href="/tentang" className="hover:text-[#95d5b2] transition-colors">{t('nav.about')}</a></li>
            <li><a href="/program" className="hover:text-[#95d5b2] transition-colors">{t('nav.program')}</a></li>
            <li><a href="/katalog" className="hover:text-[#95d5b2] transition-colors">{t('nav.catalog')}</a></li>
          </ul>
        </div>

        {/* Kolom 3: Kontak */}
        <div>
          <h3 className="text-lg font-bold mb-3">{t('footer.contact')}</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>{t('footer.address')}: Balai Desa Dawuhan, Kec. Banyumas</li>
            <li>{t('footer.phone')}: 0813-2738-7302</li>
            <li>Email: info@ruangtani.desa.id</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 pt-6 border-t border-green-800 text-center text-sm text-gray-400">
        &copy; {new Date().getFullYear()} RuangTani Dawuhan. {t('footer.rights')}
      </div>
    </footer>
  );
};