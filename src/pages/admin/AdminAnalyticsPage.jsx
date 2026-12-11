import React from 'react';
import { useTranslation } from 'react-i18next';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Sparkles, TrendingUp, AlertTriangle } from 'lucide-react';

export const AdminAnalyticsPage = () => {
  const { t } = useTranslation();

  // Contoh data (sesuaikan dengan data asli Anda)
  const dataTren = [{ musim: '2024-MT1', aktual: 15100 }, { musim: '2024-MT2', prediksi: 14500 }];
  const dataRisiko = [{ name: 'Yatiman', skor: 0.82 }, { name: 'Slamet', skor: 0.65 }];

  return (
    <div className="space-y-6 font-manrope dark:bg-gray-900 transition-colors duration-300">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
        <h1 className="text-2xl font-poppins font-bold text-[#1c4234] dark:text-white">{t('admin.analyticsPage.title')}</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{t('admin.analyticsPage.subtitle')}</p>
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
        <h2 className="text-lg font-bold text-[#1c4234] dark:text-white mb-4">{t('admin.analyticsPage.prediction')}</h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={dataTren}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="musim" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="aktual" stroke="#1c4234" />
              <Line type="monotone" dataKey="prediksi" stroke="#c9a96e" strokeDasharray="5 5" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
        <h2 className="text-lg font-bold text-[#1c4234] dark:text-white mb-4">{t('admin.analyticsPage.risk')}</h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={dataRisiko} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis type="number" domain={[0, 1]} />
              <YAxis dataKey="name" type="category" />
              <Tooltip />
              <Bar dataKey="skor" fill="#e11d48" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};