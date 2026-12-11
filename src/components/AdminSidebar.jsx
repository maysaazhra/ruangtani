import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useTranslation } from 'react-i18next';
import {
  LayoutDashboard,
  PlusCircle,
  History,
  Boxes,
  FileSpreadsheet,
  LogOut,
  Globe,
  Menu,
  X,
  UserCheck,
  ChevronRight,
  BarChart3,
  Map,
  ShoppingBag
} from 'lucide-react';

export const AdminSidebar = () => {
  const { currentView, navigateTo, logout, adminRole } = useApp();
  const { t } = useTranslation();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Label menu menggunakan t()
  const menuItems = [
    { id: 'admin-dashboard', label: t('admin.dashboard'), icon: LayoutDashboard, badge: null },
    { id: 'admin-input-panen', label: t('admin.inputHarvest'), icon: PlusCircle, badge: 'Cepat' },
    { id: 'admin-riwayat', label: t('admin.history'), icon: History, badge: null },
    { id: 'admin-stok', label: t('admin.stock'), icon: Boxes, badge: null },
    { id: 'admin-kelola-produk', label: t('admin.manageProducts'), icon: ShoppingBag, badge: null },
    { id: 'admin-kelola-blok', label: t('admin.manageBlocks'), icon: Map, badge: null },
    { id: 'admin-laporan', label: t('admin.reports'), icon: FileSpreadsheet, badge: null },
    { id: 'admin-analytics', label: t('admin.analytics'), icon: BarChart3, badge: null }
  ];

  const handleSelect = (viewId) => {
    navigateTo(viewId);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="lg:hidden bg-[#0a1f14] text-white px-4 py-3 flex items-center justify-between sticky top-0 z-40 shadow-md border-b border-white/10 font-manrope">
        <div className="flex items-center gap-2">
          <img src="/logo-desa.jpeg" alt="Logo" className="w-8 h-8 object-contain" />
          <span className="font-poppins font-bold text-sm tracking-tight">Admin RuangTani</span>
        </div>
        <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2 rounded-lg bg-[#1c4234] text-white">
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-xs" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar Drawer */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-[#0a1f14] dark:bg-black text-white flex flex-col justify-between border-r border-white/10 shadow-2xl transition-transform duration-300 ease-in-out lg:translate-x-0 font-manrope ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="overflow-y-auto custom-scrollbar flex-grow">
          {/* Brand Header */}
          <div className="p-6 border-b border-white/10 bg-[#1c4234]/30">
            <div className="flex items-center gap-3">
              <img src="/logo-desa.jpeg" alt="Logo" className="w-8 h-8 object-contain" />
              <div>
                <span className="text-[10px] font-poppins font-bold uppercase tracking-widest text-[#c9a96e] bg-[#c9a96e]/15 px-2 py-0.5 rounded-full border border-[#c9a96e]/30">
                  {t('admin.adminPanel')}
                </span>
                <h2 className="text-base font-poppins font-bold text-white leading-tight mt-1">RuangTani Dawuhan</h2>
                <p className="text-[11px] text-[#95d5b2] font-medium font-manrope">Marsudi Among Tani</p>
              </div>
            </div>
          </div>

          {/* User Info */}
          <div className="mx-4 my-4 p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#1c4234] flex items-center justify-center text-[#95d5b2]">
              <UserCheck className="w-4 h-4" />
            </div>
            <div className="overflow-hidden">
              <div className="text-[11px] font-semibold text-[#95d5b2]">
                {adminRole === 'superadmin' ? t('admin.superAdminRole') : t('admin.adminRole')}
              </div>
              <div className="text-xs font-poppins font-bold text-white truncate">
                {adminRole === 'superadmin' ? 'Pengelola Website' : 'Operator Lumbung'}
              </div>
              <div className="text-[10px] text-emerald-400 font-medium flex items-center gap-1 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                {t('admin.systemActive')}
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="px-4 py-2 space-y-1.5">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button key={item.id} onClick={() => handleSelect(item.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-full font-poppins font-medium text-xs transition-all cursor-pointer group ${isActive ? 'bg-[#1c4234] text-white shadow-md border border-[#2d6a4f]' : 'text-white/80 hover:bg-white/5 hover:text-white'}`}>
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'scale-110 text-[#95d5b2]' : 'text-white/50 group-hover:text-[#95d5b2]'}`} />
                    <span>{item.label}</span>
                  </div>
                  <ChevronRight className={`w-3.5 h-3.5 opacity-40 ${isActive ? 'opacity-100 text-[#95d5b2]' : ''}`} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/10 space-y-3 bg-[#0a1f14] dark:bg-black">
          <button onClick={() => handleSelect('home')} className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs font-poppins font-semibold text-[#95d5b2] bg-white/5 hover:bg-white/10 hover:text-white transition-all border border-white/10">
            <Globe className="w-3.5 h-3.5" />
            <span>{t('admin.viewPublic')}</span>
          </button>
          <button onClick={logout} className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs font-poppins font-semibold text-rose-300 bg-rose-950/30 hover:bg-rose-900/50 hover:text-white transition-all border border-rose-900/40">
            <LogOut className="w-3.5 h-3.5" />
            <span>{t('admin.logout')}</span>
          </button>
        </div>
      </aside>
    </>
  );
};