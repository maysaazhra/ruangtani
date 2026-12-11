import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useTranslation } from 'react-i18next';
import { Search, Filter, Edit, Trash2 } from 'lucide-react';

export const RiwayatPanenPage = () => {
  const { t } = useTranslation();
  const { harvests, deleteHarvest } = useApp(); // Sesuaikan dengan fungsi context Anda
  const [searchTerm, setSearchTerm] = useState('');

  const filteredHarvests = harvests?.filter(h => 
    h.petaniNama.toLowerCase().includes(searchTerm.toLowerCase()) ||
    h.komoditas.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  return (
    <div className="space-y-6 font-manrope dark:bg-gray-900 transition-colors duration-300">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-poppins font-bold text-[#1c4234] dark:text-white">{t('admin.historyTable.title')}</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">{t('admin.historyTable.subtitle')}</p>
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                type="text" placeholder={t('admin.historyTable.search')} 
                className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1c4234]"
                value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button className="p-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl"><Filter className="w-5 h-5 text-gray-500 dark:text-gray-300" /></button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300 font-bold uppercase text-xs">
              <tr>
                <th className="px-4 py-3">{t('admin.historyTable.date')}</th>
                <th className="px-4 py-3">{t('admin.historyTable.farmer')}</th>
                <th className="px-4 py-3">{t('admin.historyTable.commodity')}</th>
                <th className="px-4 py-3">{t('admin.historyTable.amount')}</th>
                <th className="px-4 py-3">{t('admin.historyTable.action')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {filteredHarvests.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                  <td className="px-4 py-3">{item.tanggal}</td>
                  <td className="px-4 py-3 font-bold text-[#1c4234] dark:text-white">{item.petaniNama}</td>
                  <td className="px-4 py-3">{item.komoditas}</td>
                  <td className="px-4 py-3">{item.jumlahKg} kg</td>
                  <td className="px-4 py-3 flex gap-2">
                    <button className="p-1 text-blue-600 hover:bg-blue-50 rounded"><Edit className="w-4 h-4" /></button>
                    <button onClick={() => deleteHarvest(item.id)} className="p-1 text-red-600 hover:bg-red-50 rounded"><Trash2 className="w-4 h-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};