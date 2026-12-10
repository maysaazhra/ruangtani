import React from 'react';
import { useApp } from '../../context/AppContext';
import { useTranslation } from 'react-i18next'; // Tambahkan import ini
import {
  Sprout,
  ArrowRight,
  MapPin,
  BarChart3,
  ChevronRight
} from 'lucide-react';

export const HomePage = () => {
  const { products, navigateTo, desaInfo } = useApp();
  const { t } = useTranslation(); // Inisialisasi fungsi terjemahan

  return (
    <div className="font-manrope dark:bg-gray-900 transition-colors duration-300">
      {/* HERO SECTION */}
      <section className="relative bg-[#1c4234] dark:bg-gray-950 text-white overflow-hidden lg:min-h-[80vh] flex items-center transition-colors duration-300">
        
        {/* Background Titik-titik */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 relative z-10 w-full">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-12">

            {/* Bagian Kiri */}
            <div className="lg:w-3/5 space-y-6 lg:space-y-8 w-full">
              
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border border-[#40916c] bg-[#2d6a4f]/50 text-[#95d5b2] text-[10px] sm:text-xs font-bold uppercase tracking-wider backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-[#95d5b2]"></span>
                {t('hero.badge')}
              </div>

              {/* Judul Utama */}
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-7xl leading-tight">
                {t('hero.title1')} <br />
                <span className="text-[#c9a96e] italic">{t('hero.title2')}</span>
              </h1>

              {/* Deskripsi */}
              <p className="text-gray-300 text-sm sm:text-base lg:text-lg max-w-2xl leading-relaxed">
                {t('hero.subtitle')}
              </p>

              {/* 3 Kotak Statistik */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 pt-2 sm:pt-4">
                <div className="bg-[#2d6a4f]/60 backdrop-blur-sm border border-[#40916c]/50 p-3 sm:p-5 rounded-2xl">
                  <div className="text-xl sm:text-3xl font-bold text-[#95d5b2] mb-1">11.380 <span className="text-xs sm:text-sm font-normal text-white">kg</span></div>
                  <div className="text-[10px] sm:text-sm text-gray-200 font-medium">{t('hero.stats.stock')}</div>
                </div>
                <div className="bg-[#2d6a4f]/60 backdrop-blur-sm border border-[#40916c]/50 p-3 sm:p-5 rounded-2xl">
                  <div className="text-xl sm:text-3xl font-bold text-[#95d5b2] mb-1">48+</div>
                  <div className="text-[10px] sm:text-sm text-gray-200 font-medium">{t('hero.stats.farmers')}</div>
                </div>
                <div className="bg-[#2d6a4f]/60 backdrop-blur-sm border border-[#40916c]/50 p-3 sm:p-5 rounded-2xl col-span-2 sm:col-span-1">
                  <div className="text-xl sm:text-3xl font-bold text-[#95d5b2] mb-1">42.5 <span className="text-xs sm:text-sm font-normal text-white">Ha</span></div>
                  <div className="text-[10px] sm:text-sm text-gray-200 font-medium">{t('hero.stats.land')}</div>
                </div>
              </div>

              {/* Tombol Aksi */}
              <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 pt-2 sm:pt-4 w-full">
                <button
                  onClick={() => navigateTo('katalog')}
                  className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-3.5 bg-[#95d5b2] hover:bg-[#74c69d] text-[#0a1f14] font-bold text-sm sm:text-base rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
                >
                  {t('hero.btnCatalog')}
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
                <button
                  onClick={() => navigateTo('program')}
                  className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-3.5 bg-transparent border border-white/30 hover:border-white hover:bg-white/10 text-white font-bold text-sm sm:text-base rounded-xl transition-all flex items-center justify-center gap-2"
                >
                  <BarChart3 className="w-4 h-4 sm:w-5 sm:h-5" />
                  {t('hero.btnProgram')}
                </button>
              </div>

            </div>

            {/* Bagian Kanan (Gambar Card) */}
            <div className="lg:w-2/5 w-full hidden lg:block">
              <div className="bg-[#0a1f14] rounded-2xl overflow-hidden shadow-2xl border border-white/10 relative h-[500px]">
                <img
                  src="/sawah.jpeg"
                  alt="Lumbung Beras & Palawija"
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1f14] via-[#0a1f14]/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#c9a96e] mb-2">
                    <MapPin className="w-4 h-4" />
                    {t('hero.location')}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 leading-tight">
                    {t('hero.cardTitle')}
                  </h3>
                  <p className="text-gray-300 text-sm line-clamp-3">
                    {t('hero.cardDesc')}
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* PRODUK UNGGULAN */}
      <section className="py-12 sm:py-16 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 sm:mb-10 gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1c4234] dark:text-white">{t('products.title')}</h2>
              <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 mt-1 sm:mt-2">{t('products.subtitle')}</p>
            </div>
            <button
              onClick={() => navigateTo('katalog')}
              className="text-[#1c4234] dark:text-[#95d5b2] text-sm sm:text-base font-bold flex items-center gap-1 hover:text-[#40916c] transition-colors"
            >
              {t('products.viewAll')} <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Grid Produk */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {products.slice(0, 4).map((prod) => (
              <div key={prod.id} className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow group flex flex-col">
                <div className="relative h-40 sm:h-48 overflow-hidden bg-gray-100 dark:bg-gray-700">
                  <img
                    src={prod.gambar}
                    alt={prod.nama}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm px-2.5 py-1 rounded-md text-[10px] sm:text-xs font-bold text-[#1c4234] dark:text-white">
                    {prod.kategori}
                  </div>
                </div>
                <div className="p-4 sm:p-5 flex flex-col flex-grow">
                  <h3 className="font-bold text-[#1c4234] dark:text-white text-base sm:text-lg line-clamp-2 mb-2">
                    {prod.nama}
                  </h3>
                  <div className="mt-auto pt-4 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">{t('products.startFrom')}</span>
                      <div className="font-bold text-sm sm:text-base text-[#2d6a4f] dark:text-[#95d5b2]">
                        Rp {prod.harga.toLocaleString('id-ID')} <span className="text-[10px] sm:text-xs font-normal text-gray-500 dark:text-gray-400">/kg</span>
                      </div>
                    </div>
                    <button
                      onClick={() => navigateTo('katalog')}
                      className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#f0fdf4] dark:bg-gray-700 text-[#1c4234] dark:text-white flex items-center justify-center hover:bg-[#1c4234] hover:text-white dark:hover:bg-[#95d5b2] dark:hover:text-black transition-colors"
                    >
                      <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};