import React from 'react';
import { useApp } from '../../context/AppContext';
import { useTranslation } from 'react-i18next';
import { Calendar, TrendingUp, Package, Users, Plus, ChevronRight } from 'lucide-react';

export const AdminDashboard = () => {
  const { t } = useTranslation();
  const { navigateTo } = useApp();

  // Contoh data statis (sesuaikan dengan data asli dari context)
  const stats = {
    todayHarvest: 0,
    totalHarvestMonth: 0,
    totalStock: 12220,
    totalFarmers: 16
  };

  return (
    <div className="space-y-6 font-manrope">
      
      {/* BANNER SELAMAT DATANG */}
      <div className="bg-[#1c4234] rounded-3xl p-8 text-white relative overflow-hidden shadow-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold mb-4 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
            {t('admin.adminPanel')} RuangTani • Desa Dawuhan
          </div>
          <h1 className="text-3xl font-serif font-bold mb-3 leading-tight">
            {t('admin.welcomeTitle')}
          </h1>
          <p className="text-sm text-gray-300 leading-relaxed">
            {t('admin.welcomeDesc')}
          </p>
        </div>
        
        <button 
          onClick={() => navigateTo('admin-input-panen')}
          className="relative z-10 bg-[#c9a96e] hover:bg-[#b8985c] text-[#0a1f14] px-6 py-3 rounded-full font-bold text-sm flex items-center gap-2 transition-colors shadow-md shrink-0 w-full md:w-auto justify-center"
        >
          <Plus className="w-4 h-4" />
          {t('admin.inputNewHarvest')}
        </button>
      </div>

      {/* KARTU STATISTIK */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">{t('admin.todayHarvest')}</h3>
            <div className="p-2 bg-green-50 text-green-700 rounded-lg"><Calendar className="w-5 h-5" /></div>
          </div>
          <div className="text-3xl font-bold text-gray-800 dark:text-white">{stats.todayHarvest} <span className="text-sm font-normal text-gray-500">kg</span></div>
          <p className="text-xs text-green-600 mt-2 font-medium">{t('admin.noHarvestToday')}</p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">{t('admin.totalHarvestMonth')}</h3>
            <div className="p-2 bg-green-50 text-green-700 rounded-lg"><TrendingUp className="w-5 h-5" /></div>
          </div>
          <div className="text-3xl font-bold text-gray-800 dark:text-white">{stats.totalHarvestMonth} <span className="text-sm font-normal text-gray-500">kg</span></div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">{t('admin.totalStock')}</h3>
            <div className="p-2 bg-amber-50 text-amber-700 rounded-lg"><Package className="w-5 h-5" /></div>
          </div>
          <div className="text-3xl font-bold text-gray-800 dark:text-white">{stats.totalStock.toLocaleString('id-ID')} <span className="text-sm font-normal text-gray-500">kg</span></div>
          <p className="text-xs text-gray-500 mt-2 font-medium">{t('admin.stockDesc')}</p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">{t('admin.registeredFarmers')}</h3>
            <div className="p-2 bg-green-50 text-green-700 rounded-lg"><Users className="w-5 h-5" /></div>
          </div>
          <div className="text-3xl font-bold text-gray-800 dark:text-white">{stats.totalFarmers} <span className="text-sm font-normal text-gray-500">{t('admin.registeredFarmers')}</span></div>
          <p className="text-xs text-gray-500 mt-2 font-medium">{t('admin.farmerDesc')}</p>
        </div>

      </div>

      {/* BAGIAN BAWAH (Stok Komoditas) */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-lg font-bold text-gray-800 dark:text-white">{t('admin.commodityStock')}</h2>
            <p className="text-xs text-gray-500">{t('admin.commodityStockDesc')}</p>
          </div>
          <button onClick={() => navigateTo('admin-stok')} className="text-sm font-bold text-[#2d6a4f] flex items-center hover:underline">
            {t('admin.manageDetail')} <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        
        {/* Placeholder untuk grafik/tabel stok */}
        <div className="h-32 bg-gray-50 dark:bg-gray-700 rounded-xl border border-dashed border-gray-300 flex items-center justify-center text-gray-400 text-sm">
          [Grafik/Tabel Stok Komoditas]
        </div>
      </div>

    </div>
  );
};