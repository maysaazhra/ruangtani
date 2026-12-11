import React from 'react';
import { useApp } from '../../context/AppContext';
import { useTranslation } from 'react-i18next';
import { FileText, Download } from 'lucide-react';

export const LaporanPage = () => {
  const { t } = useTranslation();
  const { navigateTo } = useApp();

  return (
    <div className="max-w-4xl mx-auto space-y-6 font-manrope dark:bg-gray-900 transition-colors duration-300">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
        <h1 className="text-2xl font-poppins font-bold text-[#1c4234] dark:text-white">{t('admin.reportPage.title')}</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{t('admin.reportPage.subtitle')}</p>

        <div className="mt-6 flex items-center gap-4">
          <select className="p-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-800 dark:text-white">
            <option>Oktober 2026</option>
            <option>September 2026</option>
          </select>
          <button className="bg-[#1c4234] text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2">
            <Download className="w-5 h-5" /> {t('admin.reportPage.download')}
          </button>
        </div>
      </div>
    </div>
  );
};