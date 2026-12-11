import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useTranslation } from 'react-i18next';
import { Save, PlusCircle } from 'lucide-react';

export const InputPanenPage = () => {
  const { t } = useTranslation();
  const { navigateTo, petaniList, saveHarvest } = useApp(); // Sesuaikan dengan fungsi context Anda

  const [formData, setFormData] = useState({
    petaniNama: '', komoditas: '', jumlahKg: '', tanggal: new Date().toISOString().split('T')[0], pengelolaan: 'Organik', catatan: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    saveHarvest(formData);
    navigateTo('admin-riwayat');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 font-manrope dark:bg-gray-900 transition-colors duration-300">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
        <h1 className="text-2xl font-poppins font-bold text-[#1c4234] dark:text-white">{t('admin.form.title')}</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{t('admin.form.subtitle')}</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {/* Nama Petani */}
          <div>
            <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">{t('admin.form.farmerName')}</label>
            <select 
              className="w-full p-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1c4234]"
              value={formData.petaniNama} onChange={(e) => setFormData({...formData, petaniNama: e.target.value})} required
            >
              <option value="">{t('admin.form.selectFarmer')}</option>
              {petaniList?.map(p => <option key={p.id} value={p.nama}>{p.nama}</option>)}
            </select>
          </div>

          {/* Komoditas & Jumlah */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">{t('admin.form.commodity')}</label>
              <select 
                className="w-full p-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1c4234]"
                value={formData.komoditas} onChange={(e) => setFormData({...formData, komoditas: e.target.value})} required
              >
                <option value="">{t('admin.form.selectCommodity')}</option>
                <option value="Padi">Padi</option>
                <option value="Jagung">Jagung</option>
                <option value="Kedelai">Kedelai</option>
                <option value="Kacang Hijau">Kacang Hijau</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">{t('admin.form.amount')}</label>
              <input 
                type="number" 
                className="w-full p-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1c4234]"
                value={formData.jumlahKg} onChange={(e) => setFormData({...formData, jumlahKg: e.target.value})} required
              />
            </div>
          </div>

          {/* Tanggal & Pengelolaan */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">{t('admin.form.date')}</label>
              <input 
                type="date" 
                className="w-full p-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1c4234]"
                value={formData.tanggal} onChange={(e) => setFormData({...formData, tanggal: e.target.value})} required
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">{t('admin.form.management')}</label>
              <select 
                className="w-full p-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1c4234]"
                value={formData.pengelolaan} onChange={(e) => setFormData({...formData, pengelolaan: e.target.value})}
              >
                <option value="Organik">{t('admin.form.organic')}</option>
                <option value="Konversi">{t('admin.form.conversion')}</option>
                <option value="Non-Organik">{t('admin.form.nonOrganic')}</option>
              </select>
            </div>
          </div>

          {/* Catatan */}
          <div>
            <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">{t('admin.form.notes')}</label>
            <textarea 
              className="w-full p-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1c4234]"
              value={formData.catatan} onChange={(e) => setFormData({...formData, catatan: e.target.value})}
            ></textarea>
          </div>

          {/* Tombol Aksi */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <button type="submit" className="flex-1 bg-[#1c4234] hover:bg-[#0a1f14] text-white p-3 rounded-xl font-bold flex items-center justify-center gap-2">
              <Save className="w-5 h-5" /> {t('admin.form.save')}
            </button>
            <button type="button" onClick={() => { handleSubmit(new Event('submit')); setFormData({...formData, petaniNama: '', komoditas: '', jumlahKg: ''}); }} className="flex-1 bg-[#c9a96e] hover:bg-[#b8985c] text-[#0a1f14] p-3 rounded-xl font-bold flex items-center justify-center gap-2">
              <PlusCircle className="w-5 h-5" /> {t('admin.form.saveAndNew')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};