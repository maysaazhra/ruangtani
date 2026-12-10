import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import confetti from 'canvas-confetti';
import {
  INITIAL_PRODUCTS,
  INITIAL_FARMERS,
  INITIAL_HARVESTS,
  INITIAL_SALES,
  DESA_DAWUHAN_INFO,
  INITIAL_BLOKS
} from '../data/dummyData';
import { getMasaTanamFromDate } from '../utils/formatters';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Navigation / View State
  const [currentView, setCurrentView] = useState(() => {
    return localStorage.getItem('ruangtani_view') || 'home';
  });

  // Authentication State
  const [isAdmin, setIsAdmin] = useState(() => {
    return localStorage.getItem('ruangtani_isAdmin') === 'true';
  });

  // Role State (Operator / Superadmin)
  const [adminRole, setAdminRole] = useState(() => {
    return localStorage.getItem('ruangtani_role') || null;
  });

  // Data States with LocalStorage Persistence
  const [harvests, setHarvests] = useState(() => {
    const saved = localStorage.getItem('ruangtani_harvests');
    return saved ? JSON.parse(saved) : INITIAL_HARVESTS;
  });

  const [sales, setSales] = useState(() => {
    const saved = localStorage.getItem('ruangtani_sales');
    return saved ? JSON.parse(saved) : INITIAL_SALES;
  });

  const [farmers, setFarmers] = useState(() => {
    const saved = localStorage.getItem('ruangtani_farmers');
    return saved ? JSON.parse(saved) : INITIAL_FARMERS;
  });

  const [bloks, setBloks] = useState(() => {
    const saved = localStorage.getItem('ruangtani_bloks');
    return saved ? JSON.parse(saved) : INITIAL_BLOKS;
  });

  const [customProducts, setCustomProducts] = useState(() => {
    const saved = localStorage.getItem('ruangtani_custom_products');
    return saved ? JSON.parse(saved) : [];
  });

  // Selected filter period
  const [selectedPeriod, setSelectedPeriod] = useState({
    month: '10',
    year: '2026'
  });

  // Toast Notification State
  const [toast, setToast] = useState({
    show: false,
    message: '',
    type: 'success'
  });

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast(prev => ({ ...prev, show: false }));
    }, 3500);
  };

  // Sync state to LocalStorage
  useEffect(() => {
    localStorage.setItem('ruangtani_view', currentView);
  }, [currentView]);

  useEffect(() => {
    localStorage.setItem('ruangtani_isAdmin', isAdmin);
  }, [isAdmin]);

  useEffect(() => {
    if (adminRole) {
      localStorage.setItem('ruangtani_role', adminRole);
    } else {
      localStorage.removeItem('ruangtani_role');
    }
  }, [adminRole]);

  useEffect(() => {
    localStorage.setItem('ruangtani_harvests', JSON.stringify(harvests));
  }, [harvests]);

  useEffect(() => {
    localStorage.setItem('ruangtani_sales', JSON.stringify(sales));
  }, [sales]);

  useEffect(() => {
    localStorage.setItem('ruangtani_farmers', JSON.stringify(farmers));
  }, [farmers]);

  useEffect(() => {
    localStorage.setItem('ruangtani_bloks', JSON.stringify(bloks));
  }, [bloks]);

  useEffect(() => {
    localStorage.setItem('ruangtani_custom_products', JSON.stringify(customProducts));
  }, [customProducts]);

  // Auth Handlers
  const login = (username, password) => {
    // AKUN 1: Admin Desa (Operator)
    if (username === 'admindesa' && password === 'dawuhan2026') {
      setIsAdmin(true);
      setAdminRole('operator');
      setCurrentView('admin-dashboard');
      showToast('Berhasil masuk sebagai Admin Desa', 'success');
      return { success: true };
    }

    // AKUN 2: Super Admin (Pengelola UI/UX)
    if (username === 'superadmin' && password === 'marsudi1979') {
      setIsAdmin(true);
      setAdminRole('superadmin');
      setCurrentView('admin-dashboard');
      showToast('Berhasil masuk sebagai Super Admin (UI/UX)', 'success');
      return { success: true };
    }

    return { success: false, message: 'Username atau Password salah!' };
  };

  const logout = () => {
    setIsAdmin(false);
    setAdminRole(null);
    setCurrentView('home');
    showToast('Anda telah keluar dari Mode Admin', 'info');
  };

  // Safe Navigation
  const navigateTo = (view) => {
    if (view.startsWith('admin-') && !isAdmin) {
      setCurrentView('login');
      showToast('Silakan login terlebih dahulu untuk mengakses area Admin', 'info');
      return;
    }
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Stock Calculation
  const currentStocks = useMemo(() => {
    const baseStocks = {
      Padi: 2500,
      Jagung: 1800,
      Kedelai: 1200,
      'Kacang Hijau': 950
    };

    const stockMap = { ...baseStocks };

    harvests.forEach(h => {
      if (stockMap[h.komoditas] !== undefined) {
        stockMap[h.komoditas] += Number(h.jumlahKg) || 0;
      }
    });

    sales.forEach(s => {
      if (stockMap[s.komoditas] !== undefined) {
        stockMap[s.komoditas] -= Number(s.jumlahKg) || 0;
      }
    });

    return stockMap;
  }, [harvests, sales]);

  // Reactive Products (4 Produk Unggulan + Produk Tambahan Admin)
  const reactiveProducts = useMemo(() => {
    const flagship = INITIAL_PRODUCTS.map(prod => ({
      ...prod,
      isFlagship: true,
      stok: Math.max(0, currentStocks[prod.komoditasKey] || 0)
    }));

    const additional = customProducts.map(prod => {
      const sold = sales
        .filter(s => s.komoditas === prod.nama)
        .reduce((sum, s) => sum + (Number(s.jumlahKg) || 0), 0);
      return {
        ...prod,
        isFlagship: false,
        stok: Math.max(0, (Number(prod.stokAwal) || 0) - sold)
      };
    });

    return [...flagship, ...additional];
  }, [currentStocks, customProducts, sales]);

  // Add Harvest Action
  const addHarvest = (data, options = { keepOpen: false }) => {
    const now = new Date();
    const id = `PN-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}-${String(Date.now()).slice(-4)}`;
    const harvestDate = data.tanggal || new Date().toISOString().split('T')[0];
    const mt = data.masaTanam || getMasaTanamFromDate(harvestDate);

    const newEntry = {
      id,
      tanggal: harvestDate,
      petaniId: data.petaniId || 'petani-1',
      petaniNama: data.petaniNama || 'Petani Dawuhan',
      komoditas: data.komoditas || 'Padi',
      pengelolaan: data.pengelolaan || 'Organik',
      masaTanam: mt,
      jumlahKg: Number(data.jumlahKg) || 0,
      catatan: data.catatan || '',
      kualitas: data.kualitas || 'A'
    };

    setHarvests(prev => [newEntry, ...prev]);

    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#166534', '#22c55e', '#c9a96e', '#ffffff']
      });
    } catch {
      // ignore
    }

    showToast(`Data panen ${newEntry.komoditas} (${newEntry.jumlahKg} kg - ${newEntry.pengelolaan}) dari ${newEntry.petaniNama} berhasil dicatat!`, 'success');

    if (!options.keepOpen) {
      navigateTo('admin-riwayat');
    }
  };

  // Update Harvest
  const updateHarvest = (id, updatedData) => {
    setHarvests(prev => prev.map(item => {
      if (item.id === id) {
        const harvestDate = updatedData.tanggal || item.tanggal;
        const mt = updatedData.masaTanam || getMasaTanamFromDate(harvestDate);
        return {
          ...item,
          ...updatedData,
          tanggal: harvestDate,
          masaTanam: mt,
          jumlahKg: Number(updatedData.jumlahKg) || item.jumlahKg
        };
      }
      return item;
    }));
    showToast('Data panen berhasil diperbarui', 'success');
  };

  // Delete Harvest
  const deleteHarvest = (id) => {
    setHarvests(prev => prev.filter(item => item.id !== id));
    showToast('Data panen berhasil dihapus', 'info');
  };

  // Add Sale
  const addSale = (saleData) => {
    const now = new Date();
    const id = `JL-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}-${String(Date.now()).slice(-4)}`;
    const newSale = {
      id,
      tanggal: saleData.tanggal || new Date().toISOString().split('T')[0],
      komoditas: saleData.komoditas,
      jumlahKg: Number(saleData.jumlahKg) || 0,
      pembeli: saleData.pembeli || 'Pembeli Umum',
      hargaPerKg: Number(saleData.hargaPerKg) || 10000,
      totalNilai: (Number(saleData.jumlahKg) || 0) * (Number(saleData.hargaPerKg) || 10000),
      status: saleData.status || 'Lunas'
    };

    setSales(prev => [newSale, ...prev]);
    showToast(`Penyaluran/Penjualan ${newSale.jumlahKg} kg ${newSale.komoditas} (${newSale.status}) berhasil dicatat!`, 'success');
  };

  // Update Sale Payment Status
  const updateSaleStatus = (id, newStatus) => {
    setSales(prev => prev.map(s => (s.id === id ? { ...s, status: newStatus } : s)));
    showToast(`Status pembayaran diperbarui menjadi "${newStatus}"`, 'success');
  };

  // Delete Sale
  const deleteSale = (id) => {
    setSales(prev => prev.filter(s => s.id !== id));
    showToast('Catatan penjualan berhasil dihapus', 'info');
  };

  // Add Blok Hamparan
  const addBlok = (blokData) => {
    const newBlok = {
      id: `blok-${Date.now()}`,
      nama: blokData.nama,
      ketua: blokData.ketua,
      luas: blokData.luas,
      deskripsi: blokData.deskripsi || '',
      gambar: blokData.gambar || '/peta/Krikil.jpg',
      petakOrganik: Array.isArray(blokData.petakOrganik) ? blokData.petakOrganik : []
    };
    setBloks(prev => [...prev, newBlok]);
    showToast(`Blok "${newBlok.nama}" berhasil ditambahkan!`, 'success');
  };

  // Update Blok Hamparan
  const updateBlok = (id, updatedData) => {
    setBloks(prev => prev.map(item => (item.id === id ? { ...item, ...updatedData } : item)));
    showToast(`Data blok "${updatedData.nama || ''}" berhasil diperbarui!`, 'success');
  };

  // Delete Blok Hamparan
  const deleteBlok = (id) => {
    setBloks(prev => prev.filter(item => item.id !== id));
    showToast('Blok hamparan berhasil dihapus', 'info');
  };

  // Add Custom Product (di luar 4 produk unggulan)
  const addProduct = (productData) => {
    const newProduct = {
      id: `prod-${Date.now()}`,
      nama: productData.nama,
      kategori: productData.kategori || 'Produk Tambahan',
      komoditasKey: productData.nama,
      harga: Number(productData.harga) || 0,
      satuan: productData.satuan || 'kg',
      stokAwal: Number(productData.stokAwal) || 0,
      deskripsi: productData.deskripsi || '',
      gambar: productData.gambar || '/beras-organik.jpeg',
      keunggulan: Array.isArray(productData.keunggulan) ? productData.keunggulan : [],
      kemasanTersedia: Array.isArray(productData.kemasanTersedia) ? productData.kemasanTersedia : [],
      isFlagship: false
    };
    setCustomProducts(prev => [...prev, newProduct]);
    showToast(`Produk "${newProduct.nama}" berhasil ditambahkan ke katalog!`, 'success');
  };

  // Update Custom Product
  const updateProduct = (id, updatedData) => {
    setCustomProducts(prev => prev.map(item => (item.id === id ? { ...item, ...updatedData } : item)));
    showToast(`Produk "${updatedData.nama || ''}" berhasil diperbarui!`, 'success');
  };

  // Delete Custom Product
  const deleteProduct = (id) => {
    setCustomProducts(prev => prev.filter(item => item.id !== id));
    showToast('Produk tambahan berhasil dihapus', 'info');
  };

  // Reset to Default Data
  const resetToDefault = () => {
    setHarvests(INITIAL_HARVESTS);
    setSales(INITIAL_SALES);
    setFarmers(INITIAL_FARMERS);
    setBloks(INITIAL_BLOKS);
    setCustomProducts([]);
    localStorage.removeItem('ruangtani_harvests');
    localStorage.removeItem('ruangtani_sales');
    localStorage.removeItem('ruangtani_farmers');
    localStorage.removeItem('ruangtani_bloks');
    localStorage.removeItem('ruangtani_custom_products');
    showToast('Semua data berhasil di-reset kembali ke data default resmi Dawuhan', 'info');
  };

  // Summaries by Period
  const getSummaryForPeriod = (month, year) => {
    const mStr = String(month).padStart(2, '0');
    const yStr = String(year);

    const periodHarvests = harvests.filter(h => {
      const [hY, hM] = h.tanggal.split('-');
      return hY === yStr && hM === mStr;
    });

    const periodSales = sales.filter(s => {
      const [sY, sM] = s.tanggal.split('-');
      return sY === yStr && sM === mStr;
    });

    const totalPanen = periodHarvests.reduce((acc, curr) => acc + (Number(curr.jumlahKg) || 0), 0);
    const totalJual = periodSales.reduce((acc, curr) => acc + (Number(curr.jumlahKg) || 0), 0);
    const totalNilaiJual = periodSales.reduce((acc, curr) => acc + (Number(curr.totalNilai) || 0), 0);

    const activeFarmerIds = new Set(periodHarvests.map(h => h.petaniId || h.petaniNama));
    const petaniAktif = activeFarmerIds.size;

    const panenOrganik = periodHarvests
      .filter(h => h.pengelolaan === 'Organik')
      .reduce((sum, h) => sum + (Number(h.jumlahKg) || 0), 0);
    const panenNonOrganik = periodHarvests
      .filter(h => h.pengelolaan === 'Non-Organik')
      .reduce((sum, h) => sum + (Number(h.jumlahKg) || 0), 0);
    const panenKonversi = periodHarvests
      .filter(h => h.pengelolaan === 'Konversi')
      .reduce((sum, h) => sum + (Number(h.jumlahKg) || 0), 0);

    const totalStokGudang =
      (currentStocks.Padi || 0) +
      (currentStocks.Jagung || 0) +
      (currentStocks.Kedelai || 0) +
      (currentStocks['Kacang Hijau'] || 0);

    return {
      periodHarvests,
      periodSales,
      totalPanen,
      totalJual,
      totalNilaiJual,
      stokAkhir: totalStokGudang,
      petaniAktif,
      panenOrganik,
      panenNonOrganik,
      panenKonversi,
      stocks: currentStocks
    };
  };

  // Today's stats
  const todayStats = useMemo(() => {
    const todayStr = new Date().toISOString().split('T')[0];
    const todayHarvests = harvests.filter(h => h.tanggal === todayStr);
    const totalKgToday = todayHarvests.reduce((acc, curr) => acc + (Number(curr.jumlahKg) || 0), 0);

    const [currentYear, currentMonth] = todayStr.split('-');
    const currentMonthHarvests = harvests.filter(h => {
      const [y, m] = h.tanggal.split('-');
      return y === currentYear && m === currentMonth;
    });
    const totalKgMonth = currentMonthHarvests.reduce((acc, curr) => acc + (Number(curr.jumlahKg) || 0), 0);

    const totalStokGabah =
      (currentStocks.Padi || 0) +
      (currentStocks.Jagung || 0) +
      (currentStocks.Kedelai || 0) +
      (currentStocks['Kacang Hijau'] || 0);

    return {
      todayStr,
      totalKgToday,
      todayCount: todayHarvests.length,
      totalKgMonth,
      totalPetaniAktif: farmers.length,
      totalStokGabah
    };
  }, [harvests, farmers, currentStocks]);

  return (
    <AppContext.Provider
      value={{
        currentView,
        navigateTo,
        isAdmin,
        adminRole, // <-- Diekspos ke seluruh aplikasi
        login,
        logout,
        harvests,
        sales,
        farmers,
        bloks,
        customProducts,
        products: reactiveProducts,
        currentStocks,
        desaInfo: DESA_DAWUHAN_INFO,
        toast,
        showToast,
        selectedPeriod,
        setSelectedPeriod,
        addHarvest,
        updateHarvest,
        deleteHarvest,
        addSale,
        updateSaleStatus,
        deleteSale,
        addBlok,
        updateBlok,
        deleteBlok,
        addProduct,
        updateProduct,
        deleteProduct,
        resetToDefault,
        getSummaryForPeriod,
        todayStats
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};