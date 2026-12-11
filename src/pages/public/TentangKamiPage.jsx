import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useTranslation } from 'react-i18next';
import { MapPin, Leaf, Info, X, Compass, Maximize, CheckCircle2, History, Users } from 'lucide-react';

export const TentangKamiPage = () => {
  const { desaInfo, bloks, currentView } = useApp();
  const { t } = useTranslation();
  const [selectedBlok, setSelectedBlok] = useState(null);

  // Cek halaman yang aktif
  const isProfilDesa = currentView === 'tentang-desa';
  const isSejarah = currentView === 'sejarah-kelompok';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-manrope dark:bg-gray-900 transition-colors duration-300">
      
      {/* HEADER HALAMAN */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-[#1c4234] dark:text-white mb-4">
          {isProfilDesa ? t('about.profileTitle') : t('about.historyTitle')}
        </h1>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed font-manrope">
          {isProfilDesa ? t('about.subtitle') : t('about.historyDesc')}
        </p>
      </div>

      {/* ================= KONTEN: PROFIL DESA ================= */}
      {isProfilDesa && (
        <>
          <div className="bg-white dark:bg-gray-800 p-8 sm:p-10 rounded-3xl border border-gray-200/80 dark:border-gray-700 shadow-sm mb-10">
            <h3 className="text-2xl font-serif font-bold text-[#1c4234] dark:text-white mb-4">{t('about.history')}</h3>
            <div className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed font-manrope whitespace-pre-line mb-6">
              {t('about.profileContent')}
            </div>
            <div className="pt-4 border-t border-gray-100 dark:border-gray-700 flex flex-wrap items-center gap-4 text-xs font-poppins font-semibold text-gray-600 dark:text-gray-400">
              <span className="flex items-center gap-1.5 text-[#1c4234] dark:text-[#95d5b2]"><Compass className="w-4 h-4" /> Elevation: 50 - 80 mdpl</span>
              <span>•</span><span>Slope: 10 Degrees</span>
              <span>•</span><span>Irrigation: 3 Weirs</span>
            </div>
          </div>

          {/* Peta Blok */}
          <div className="mb-12">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-100 dark:bg-green-900/30 text-[#1c4234] dark:text-green-300 text-xs font-bold mb-3">
                <MapPin className="w-4 h-4" /> SPATIAL MAPPING OF LAND
              </div>
              <h2 className="text-3xl font-serif font-bold text-[#1c4234] dark:text-white">{t('about.mapTitle')}</h2>
              <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm max-w-2xl mx-auto">{t('about.mapSubtitle')}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {(bloks || []).map((blok) => (
                <div key={blok.id} onClick={() => setSelectedBlok(blok)} className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-lg hover:border-[#1c4234] dark:hover:border-[#95d5b2] transition-all cursor-pointer group flex flex-col">
                  <div className="h-40 overflow-hidden bg-gray-50 dark:bg-gray-700 relative">
                    <img src={blok.gambar || '/peta/Krikil.jpg'} alt={blok.nama} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-2 right-2 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm px-2 py-1 rounded-md text-[10px] font-bold text-[#1c4234] dark:text-white shadow-sm flex items-center gap-1">
                      <Leaf className="w-3 h-3 text-green-600" /> {(blok.petakOrganik || []).length} Plots
                    </div>
                  </div>
                  <div className="p-4 text-center flex-grow flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-[#1c4234] dark:text-white text-base mb-1">{blok.nama}</h3>
                      <div className="flex justify-center items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mb-2"><span className="flex items-center gap-1"><Maximize className="w-3 h-3" /> {blok.luas}</span></div>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1c4234] dark:text-[#95d5b2] group-hover:text-green-600 dark:group-hover:text-green-400 mt-2">View Detail &rarr;</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* ================= KONTEN: SEJARAH KELOMPOK ================= */}
      {isSejarah && (
        <div className="bg-white dark:bg-gray-800 p-8 sm:p-10 rounded-3xl border border-gray-200/80 dark:border-gray-700 shadow-sm mb-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-amber-100 text-amber-700 rounded-xl"><History className="w-6 h-6" /></div>
            <h3 className="text-2xl font-serif font-bold text-[#1c4234] dark:text-white">{t('about.historyTitle')}</h3>
          </div>
          <div className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed font-manrope whitespace-pre-line mb-6">
            {t('about.historyContent')}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="bg-green-50 dark:bg-green-900/20 p-5 rounded-xl border border-green-200 dark:border-green-800">
              <h4 className="font-bold text-green-900 dark:text-green-300 mb-2">{t('about.vision')}</h4>
              <p className="text-sm text-green-800 dark:text-green-400">{t('about.visionDesc')}</p>
            </div>
            <div className="bg-blue-50 dark:bg-blue-900/20 p-5 rounded-xl border border-blue-200 dark:border-blue-800">
              <h4 className="font-bold text-blue-900 dark:text-blue-300 mb-2">{t('about.mission')}</h4>
              <ul className="text-sm text-blue-800 dark:text-blue-400 list-disc list-inside space-y-1">
                {t('about.missionList', { returnObjects: true }).map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODAL DETAIL PETA ================= */}
      {selectedBlok && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-gray-800 rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl animate-in fade-in zoom-in duration-200">
            
            <div className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-700 bg-[#f8faf8] dark:bg-gray-900">
              <div>
                <h3 className="font-serif font-bold text-xl text-[#1c4234] dark:text-white">{selectedBlok.nama}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">Map Review & Plot Information</p>
              </div>
              <button onClick={() => setSelectedBlok(null)} className="p-2 bg-white dark:bg-gray-700 text-gray-500 dark:text-gray-300 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-gray-600 rounded-full border border-gray-200 dark:border-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto custom-scrollbar flex flex-col md:flex-row gap-8">
              <div className="md:w-3/5 space-y-4">
                <div className="rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700">
                  <img src={selectedBlok.gambar || '/peta/Krikil.jpg'} alt="Peta" className="w-full h-auto object-contain" />
                </div>
                <div className="bg-blue-50 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 p-4 rounded-xl text-sm flex items-start gap-3">
                  <Info className="w-5 h-5 shrink-0 mt-0.5" />
                  <p>{selectedBlok.deskripsi}</p>
                </div>
              </div>

              <div className="md:w-2/5 space-y-4">
                <div className="bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 p-5 rounded-xl">
                  <h4 className="font-bold text-gray-800 dark:text-white mb-3 text-sm">Block Information</h4>
                  <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                    <p className="flex justify-between"><span>Block Leader:</span> <span className="font-bold text-[#1c4234] dark:text-[#95d5b2]">{selectedBlok.ketua}</span></p>
                    <p className="flex justify-between"><span>Land Area:</span> <span className="font-bold text-[#1c4234] dark:text-[#95d5b2]">{selectedBlok.luas}</span></p>
                  </div>
                </div>

                <div className="bg-[#f0fdf4] dark:bg-green-900/30 border border-green-200 dark:border-green-800 p-5 rounded-xl">
                  <h4 className="font-bold text-green-900 dark:text-green-200 flex items-center gap-2 mb-3 text-sm">
                    <Leaf className="w-4 h-4" /> Organic Land Plots
                  </h4>
                  <p className="text-xs text-green-800 dark:text-green-300 mb-4">
                    Plot codes below refer to the map. (Example: <b>JB-18</b> = Jembangan plot 18).
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {(selectedBlok.petakOrganik || []).length > 0 ? (
                      selectedBlok.petakOrganik.map((petak) => (
                        <span key={petak} className="px-3 py-1.5 bg-white dark:bg-gray-800 text-green-700 dark:text-green-300 font-bold text-sm rounded-lg border border-green-200 dark:border-green-700 shadow-sm flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> {petak}
                        </span>
                      ))
                    ) : (
                      <p className="text-xs text-gray-500 dark:text-gray-400 italic">No organic plot data yet.</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};