import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { formatNumber, formatRupiah } from '../../utils/formatters';
import {
  ShoppingBag,
  Plus,
  Pencil,
  Trash2,
  X,
  Upload,
  Image as ImageIcon,
  ShieldCheck,
  AlertTriangle
} from 'lucide-react';

const EMPTY_FORM = {
  nama: '',
  kategori: 'Olahan Pangan',
  harga: '',
  satuan: 'kg',
  stokAwal: '',
  deskripsi: '',
  keunggulanText: '',
  kemasanText: '',
  gambar: ''
};

export const KelolaProdukPage = () => {
  const { products, addProduct, updateProduct, deleteProduct } = useApp();

  const flagshipProducts = (products || []).filter(p => p.isFlagship);
  const customProducts = (products || []).filter(p => !p.isFlagship);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [previewUrl, setPreviewUrl] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const openAddModal = () => {
    setEditingProduct(null);
    setFormData(EMPTY_FORM);
    setPreviewUrl('');
    setIsModalOpen(true);
  };

  const openEditModal = (prod) => {
    setEditingProduct(prod);
    setFormData({
      nama: prod.nama || '',
      kategori: prod.kategori || 'Olahan Pangan',
      harga: String(prod.harga ?? ''),
      satuan: prod.satuan || 'kg',
      stokAwal: String(prod.stokAwal ?? ''),
      deskripsi: prod.deskripsi || '',
      keunggulanText: Array.isArray(prod.keunggulan) ? prod.keunggulan.join(', ') : '',
      kemasanText: Array.isArray(prod.kemasanTersedia) ? prod.kemasanTersedia.join(', ') : '',
      gambar: prod.gambar || ''
    });
    setPreviewUrl(prod.gambar || '');
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
    setFormData(EMPTY_FORM);
    setPreviewUrl('');
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
    setFormData(prev => ({ ...prev, gambar: objectUrl }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.nama.trim() || !formData.harga || formData.stokAwal === '') return;

    const keunggulan = formData.keunggulanText
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);
    const kemasanTersedia = formData.kemasanText
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);

    const payload = {
      nama: formData.nama.trim(),
      kategori: formData.kategori.trim() || 'Produk Tambahan',
      komoditasKey: formData.nama.trim(),
      harga: Number(formData.harga) || 0,
      satuan: formData.satuan.trim() || 'kg',
      stokAwal: Number(formData.stokAwal) || 0,
      deskripsi: formData.deskripsi.trim(),
      keunggulan: keunggulan.length > 0 ? keunggulan : ['Produk Asli Dawuhan'],
      kemasanTersedia: kemasanTersedia.length > 0 ? kemasanTersedia : ['1 ' + (formData.satuan.trim() || 'kg')],
      gambar: formData.gambar || '/beras-organik.jpeg'
    };

    if (editingProduct) {
      updateProduct(editingProduct.id, payload);
    } else {
      addProduct(payload);
    }

    closeModal();
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    deleteProduct(deleteTarget.id);
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6 font-manrope pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-green-50 text-[#1c4234] rounded-xl border border-green-100">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-poppins font-bold text-[#1c4234]">Kelola Produk Katalog</h1>
            <p className="text-sm text-gray-500">
              Tambahkan produk baru di luar 4 produk unggulan utama agar tampil otomatis di Katalog Publik.
            </p>
          </div>
        </div>
        <button
          onClick={openAddModal}
          className="bg-[#1c4234] hover:bg-[#0a1f14] text-white px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 transition-colors cursor-pointer shadow-md shrink-0"
        >
          <Plus className="w-4 h-4" />
          Tambah Produk Baru
        </button>
      </div>

      {/* 4 Produk Unggulan (Terproteksi) */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="font-poppins font-bold text-base text-[#1c4234] flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              4 Produk Unggulan Utama (Terproteksi)
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              Stok 4 produk unggulan ini dihitung otomatis dari data Panen &amp; Penjualan di menu Stok Gabah.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {flagshipProducts.map((prod) => (
            <div key={prod.id} className="border border-gray-200 rounded-xl p-3.5 bg-[#f8faf8] flex items-center gap-3">
              <img
                src={prod.gambar}
                alt={prod.nama}
                className="w-12 h-12 rounded-lg object-cover border border-gray-200 shrink-0"
              />
              <div className="min-w-0">
                <div className="font-bold text-xs text-[#1c4234] truncate">{prod.nama}</div>
                <div className="text-[11px] text-gray-600 mt-0.5">
                  {formatRupiah(prod.harga)} / {prod.satuan}
                </div>
                <div className="text-[11px] font-semibold text-emerald-700">
                  Stok: {formatNumber(prod.stok)} {prod.satuan}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabel Produk Tambahan */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h2 className="font-poppins font-bold text-lg text-[#1c4234]">Daftar Produk Tambahan</h2>
            <p className="text-xs text-gray-500">
              Produk selain 4 komoditas unggulan yang ditambahkan oleh admin.
            </p>
          </div>
          <span className="text-xs font-semibold text-gray-500">
            {customProducts.length} produk tambahan
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#f8faf8] border-b border-gray-100 text-xs font-poppins font-bold uppercase tracking-wider text-gray-500">
                <th className="py-4 px-6">Nama Produk</th>
                <th className="py-4 px-6">Kategori</th>
                <th className="py-4 px-6">Harga</th>
                <th className="py-4 px-6">Stok Tersedia</th>
                <th className="py-4 px-6 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {customProducts.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-gray-500">
                    Belum ada produk tambahan. Klik &quot;Tambah Produk Baru&quot; untuk menambahkan produk ke katalog.
                  </td>
                </tr>
              ) : (
                customProducts.map((prod) => (
                  <tr key={prod.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <img
                          src={prod.gambar || '/beras-organik.jpeg'}
                          alt={prod.nama}
                          onError={(e) => {
                            e.currentTarget.src = '/beras-organik.jpeg';
                          }}
                          className="w-12 h-12 rounded-lg object-cover border border-gray-200 bg-gray-50 shrink-0"
                        />
                        <div>
                          <div className="font-bold text-[#1c4234]">{prod.nama}</div>
                          <div className="text-xs text-gray-500 line-clamp-1 max-w-xs">
                            {prod.deskripsi || 'Tidak ada deskripsi'}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-700">
                        {prod.kategori}
                      </span>
                    </td>
                    <td className="py-4 px-6 font-semibold text-gray-800">
                      {formatRupiah(prod.harga)} / {prod.satuan || 'kg'}
                    </td>
                    <td className="py-4 px-6 font-bold text-emerald-700">
                      {formatNumber(prod.stok)} {prod.satuan || 'kg'}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEditModal(prod)}
                          className="p-2 rounded-lg text-blue-600 bg-blue-50 hover:bg-blue-100 transition-colors cursor-pointer"
                          title="Edit Produk"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteTarget(prod)}
                          className="p-2 rounded-lg text-rose-600 bg-rose-50 hover:bg-rose-100 transition-colors cursor-pointer"
                          title="Hapus Produk"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Tambah / Edit Produk */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl">
            <div className="flex items-center justify-between p-5 border-b border-gray-100 bg-[#f8faf8]">
              <div>
                <h2 className="font-poppins font-bold text-lg text-[#1c4234]">
                  {editingProduct ? 'Edit Produk Tambahan' : 'Tambah Produk Baru'}
                </h2>
                <p className="text-xs text-gray-500">
                  Produk yang ditambahkan akan langsung muncul di halaman Katalog Publik.
                </p>
              </div>
              <button
                onClick={closeModal}
                className="p-2 bg-white text-gray-500 hover:text-rose-500 hover:bg-rose-50 rounded-full transition-colors border border-gray-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    Nama Produk <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.nama}
                    onChange={(e) => setFormData(prev => ({ ...prev, nama: e.target.value }))}
                    placeholder="cth: Beras Merah Organik Dawuhan"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1c4234]/20 focus:border-[#1c4234]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    Kategori
                  </label>
                  <input
                    type="text"
                    value={formData.kategori}
                    onChange={(e) => setFormData(prev => ({ ...prev, kategori: e.target.value }))}
                    placeholder="cth: Beras Khusus / Olahan / Saprotan"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1c4234]/20 focus:border-[#1c4234]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    Harga (Rp) <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="number"
                    required
                    min="100"
                    value={formData.harga}
                    onChange={(e) => setFormData(prev => ({ ...prev, harga: e.target.value }))}
                    placeholder="cth: 18000"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1c4234]/20 focus:border-[#1c4234]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    Satuan
                  </label>
                  <input
                    type="text"
                    value={formData.satuan}
                    onChange={(e) => setFormData(prev => ({ ...prev, satuan: e.target.value }))}
                    placeholder="cth: kg / pak / botol"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1c4234]/20 focus:border-[#1c4234]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    Stok Awal <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    value={formData.stokAwal}
                    onChange={(e) => setFormData(prev => ({ ...prev, stokAwal: e.target.value }))}
                    placeholder="cth: 250"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1c4234]/20 focus:border-[#1c4234]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    Keunggulan (pisahkan koma)
                  </label>
                  <input
                    type="text"
                    value={formData.keunggulanText}
                    onChange={(e) => setFormData(prev => ({ ...prev, keunggulanText: e.target.value }))}
                    placeholder="cth: 100% Organik, Tinggi Serat"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1c4234]/20 focus:border-[#1c4234]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    Pilihan Kemasan (pisahkan koma)
                  </label>
                  <input
                    type="text"
                    value={formData.kemasanText}
                    onChange={(e) => setFormData(prev => ({ ...prev, kemasanText: e.target.value }))}
                    placeholder="cth: 1 kg, 5 kg"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1c4234]/20 focus:border-[#1c4234]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Deskripsi Singkat
                </label>
                <textarea
                  rows={3}
                  value={formData.deskripsi}
                  onChange={(e) => setFormData(prev => ({ ...prev, deskripsi: e.target.value }))}
                  placeholder="Tuliskan penjelasan singkat tentang produk..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1c4234]/20 focus:border-[#1c4234]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Upload Gambar Produk (JPG / PNG)
                </label>
                <label className="flex flex-col items-center justify-center w-full p-4 border-2 border-dashed border-gray-300 rounded-2xl cursor-pointer hover:border-[#1c4234] hover:bg-green-50/30 transition-colors">
                  <div className="flex items-center gap-2 text-sm text-gray-600 font-medium">
                    <Upload className="w-4 h-4 text-[#1c4234]" />
                    <span>Pilih gambar produk (.jpg, .jpeg, .png)</span>
                  </div>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/jpg"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>

                {previewUrl && (
                  <div className="mt-3 rounded-xl overflow-hidden border border-gray-200 bg-gray-50">
                    <div className="px-3 py-1.5 bg-gray-100 text-[11px] font-bold text-gray-600 flex items-center gap-1.5">
                      <ImageIcon className="w-3.5 h-3.5" /> Preview Gambar Produk
                    </div>
                    <img
                      src={previewUrl}
                      alt="Preview Produk"
                      className="w-full max-h-48 object-contain bg-white"
                    />
                  </div>
                )}
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2.5 rounded-xl text-sm font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-[#1c4234] hover:bg-[#0a1f14] transition-colors shadow-md cursor-pointer"
                >
                  {editingProduct ? 'Simpan Perubahan' : 'Simpan Produk'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Konfirmasi Hapus */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl space-y-4">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-rose-50 text-rose-600 shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-poppins font-bold text-base text-gray-900">
                  Hapus {deleteTarget.nama}?
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  Produk ini akan dihapus dari daftar admin dan tidak lagi tampil di Katalog Publik.
                </p>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-xl text-sm font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors cursor-pointer"
              >
                Batal
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 rounded-xl text-sm font-bold text-white bg-rose-600 hover:bg-rose-700 transition-colors cursor-pointer"
              >
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
