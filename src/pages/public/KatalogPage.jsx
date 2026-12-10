import React from 'react';
import { useApp } from '../../context/AppContext';
import { useTranslation } from 'react-i18next'; // Import baru
import { CheckCircle2 } from 'lucide-react';

export const KatalogPage = () => {
  const { products, navigateTo } = useApp();
  const { t } = useTranslation(); // Inisialisasi

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen py-12 font-manrope transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header Katalog */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-poppins font-bold text-[#1c4234] dark:text-white mb-4">
            {t('catalog.title')}
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg">
            {t('catalog.subtitle')}
          </p>
        </div>

        {/* Grid Produk */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group overflow-hidden">
              <div className="relative h-64 overflow-hidden bg-gray-50 dark:bg-gray-700">
                <img
                  src={product.gambar || '/beras-organik.jpeg'}
                  alt={product.nama}
                  onError={(e) => { e.currentTarget.src = '/beras-organik.jpeg'; }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-[#1c4234] dark:text-white shadow-sm">
                  {product.kategori}
                </div>
                <div className="absolute top-4 right-4 bg-[#1c4234]/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-white shadow-sm">
                  {t('catalog.stock')}: {product.stok} {product.satuan || 'kg'}
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <h3 className="font-poppins font-bold text-xl text-[#1c4234] dark:text-white leading-tight mb-3">
                  {product.nama}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm line-clamp-3 mb-4">
                  {product.deskripsi}
                </p>

                <div className="space-y-4 mb-6 mt-auto">
                  <div>
                    <p className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-2">{t('catalog.packaging')}:</p>
                    <div className="flex flex-wrap gap-2">
                      {product.kemasanTersedia.map((kemasan, idx) => (
                        <span key={idx} className="px-2.5 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs font-semibold rounded-md border border-gray-200 dark:border-gray-600">
                          {kemasan}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100 dark:border-gray-700 mb-5">
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{t('catalog.price')}</p>
                  <div className="text-3xl font-poppins font-bold text-[#1c4234] dark:text-white">
                    Rp {product.harga.toLocaleString('id-ID')} <span className="text-sm font-normal text-gray-500 dark:text-gray-400">/ {product.satuan || 'kg'}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider text-center mb-1">{t('catalog.orderVia')}</p>
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={`https://wa.me/6282135942461?text=Halo%20Pak%20Slamet%20(Admin%201),%20saya%20tertarik%20memesan%20${product.nama}.%20Apakah%20stoknya%20masih%20ada?`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex flex-col items-center justify-center bg-[#1c4234] hover:bg-[#0a1f14] text-white py-2.5 px-2 rounded-xl text-center transition-colors cursor-pointer"
                    >
                      <span className="text-[10px] text-gray-300">Admin 1</span>
                      <span className="text-xs font-bold">Pak Slamet</span>
                    </a>
                    <a
                      href={`https://wa.me/6285326653761?text=Halo%20Mba%20Dian%20(Admin%202),%20saya%20tertarik%20memesan%20${product.nama}.%20Apakah%20stoknya%20masih%20ada?`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex flex-col items-center justify-center bg-[#c9a96e] hover:bg-[#b8985c] text-[#0a1f14] py-2.5 px-2 rounded-xl text-center transition-colors cursor-pointer"
                    >
                      <span className="text-[10px] text-[#0a1f14]/70">Admin 2</span>
                      <span className="text-xs font-bold">Mba Dian</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};