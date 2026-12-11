import React from 'react';
import { useApp } from '../../context/AppContext';
import { useTranslation } from 'react-i18next';
import { Package, TrendingUp, TrendingDown, Plus } from 'lucide-react';

export const StokPage = () => {
  const { t } = useTranslation();
  const { products } = useApp();

  return (
    <div className="space-y-6 font-manrope dark:bg-gray-900 transition-colors duration-300">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-poppins font-bold text-[#1c4234] dark:text-white">{t('admin.stockPage.title')}</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">{t('admin.stockPage.subtitle')}</p>
          </div>
          <button className="bg-[#1c4234] text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2">
            <Plus className="w-4 h-4" /> {t('admin.stockPage.sell')}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {products?.map(p => (
            <div key={p.id} className="bg-gray-50 dark:bg-gray-700 p-5 rounded-2xl border border-gray-200 dark:border-gray-600">
              <h3 className="font-bold text-[#1c4234] dark:text-white mb-2">{p.nama}</h3>
              <div className="text-3xl font-bold text-[#2d6a4f] dark:text-[#95d5b2] mb-1">{p.stok} <span className="text-sm font-normal">kg</span></div>
              <p className="text-xs text-gray-500 dark:text-gray-400">{t('admin.stockPage.currentStock')}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};