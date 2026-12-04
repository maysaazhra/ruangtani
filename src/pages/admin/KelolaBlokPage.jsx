import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Map,
  Plus,
  Pencil,
  Trash2,
  X,
  Upload,
  Image as ImageIcon,
  Leaf,
  User,
  Maximize,
  AlertTriangle
} from 'lucide-react';

const EMPTY_FORM = {
  nama: '',
  ketua: '',
  luas: '',
  deskripsi: '',
  petakText: '',
  gambar: ''
};

export const KelolaBlokPage = () => {
  const { bloks, addBlok, updateBlok, deleteBlok } = useApp();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBlok, setEditingBlok] = useState(null);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [previewUrl, setPreviewUrl] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const openAddModal = () => {
    setEditingBlok(null);
    setFormData(EMPTY_FORM);
    setPreviewUrl('');
    setIsModalOpen(true);
  };

  const openEditModal = (blok) => {
    setEditingBlok(blok);
    setFormData({
      nama: blok.nama || '',
      ketua: blok.ketua || '',
      luas: blok.luas || '',
      deskripsi: blok.deskripsi || '',
      petakText: Array.isArray(blok.petakOrganik) ? blok.petakOrganik.join(', ') : '',
      gambar: blok.gambar || ''
    });
    setPreviewUrl(blok.gambar || '');
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingBlok(null);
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
    if (!formData.nama.trim() || !formData.ketua.trim() || !formData.luas.trim()) return;

    const petakOrganik = formData.petakText
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);

    const payload = {
      nama: formData.nama.trim(),
      ketua: formData.ketua.trim(),
      luas: formData.luas.trim(),
      deskripsi: formData.deskripsi.trim(),
      gambar: formData.gambar || '/peta/Krikil.jpg',
      petakOrganik
    };

    if (editingBlok) {
      updateBlok(editingBlok.id, payload);
    } else {
      addBlok(payload);
    }

    closeModal();
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    deleteBlok(deleteTarget.id);
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6 font-manrope pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-green-50 text-[#1c4234] rounded-xl border border-green-100">
            <Map className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-poppins font-bold text-[#1c4234]">Kelola Blok Hamparan</h1>
            <p className="text-sm text-gray-500">
              Tambah, ubah, dan kelola data blok hamparan pertanian yang tampil di halaman publik.
            </p>
          </div>
        </div>
        <button
          onClick={openAddModal}
          className="bg-[#1c4234] hover:bg-[#0a1f14] text-white px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 transition-colors cursor-pointer shadow-md shrink-0"
        >
          <Plus className="w-4 h-4" />
          Tambah Blok Baru
        </button>
      </div>

      {/* Tabel Daftar Blok */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#f8faf8] border-b border-gray-100 text-xs font-poppins font-bold uppercase tracking-wider text-gray-500">
                <th className="py-4 px-6">Nama Blok</th>
                <th className="py-4 px-6">Ketua Blok</th>
                <th className="py-4 px-6">Luas Lahan</th>
                <th className="py-4 px-6">Jumlah Petak</th>
                <th className="py-4 px-6 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {bloks.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-gray-500">
                    Belum ada data blok hamparan. Klik "Tambah Blok Baru" untuk menambahkan.
                  </td>
                </tr>
              ) : (
                bloks.map((blok) => (
                  <tr key={blok.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <img
                          src={blok.gambar || '/peta/Krikil.jpg'}
                          alt={blok.nama}
                          onError={(e) => {
                            e.currentTarget.src = '/peta/Krikil.jpg';
                          }}
                          className="w-12 h-12 rounded-lg object-cover border border-gray-200 bg-gray-50 shrink-0"
                        />
                        <div>
                          <div className="font-bold text-[#1c4234]">{blok.nama}</div>
                          <div className="text-xs text-gray-500 line-clamp-1 max-w-xs">
                            {blok.deskripsi || 'Tidak ada deskripsi'}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-gray-700 font-medium">
                      <span className="inline-flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-gray-400" />
                        {blok.ketua}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-gray-700 font-semibold">
                      <span className="inline-flex items-center gap-1.5">
                        <Maximize className="w-3.5 h-3.5 text-gray-400" />
                        {blok.luas}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-green-50 text-green-700 border border-green-200">
                        <Leaf className="w-3 h-3" />
                        {Array.isArray(blok.petakOrganik) ? blok.petakOrganik.length : 0} Petak
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEditModal(blok)}
                          className="p-2 rounded-lg text-blue-600 bg-blue-50 hover:bg-blue-100 transition-colors cursor-pointer"
                          title="Edit Blok"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteTarget(blok)}
                          className="p-2 rounded-lg text-rose-600 bg-rose-50 hover:bg-rose-100 transition-colors cursor-pointer"
                          title="Hapus Blok"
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

      {/* Modal Tambah / Edit Blok */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl">
            <div className="flex items-center justify-between p-5 border-b border-gray-100 bg-[#f8faf8]">
              <div>
                <h2 className="font-poppins font-bold text-lg text-[#1c4234]">
                  {editingBlok ? 'Edit Blok Hamparan' : 'Tambah Blok Hamparan Baru'}
                </h2>
                <p className="text-xs text-gray-500">
                  Lengkapi informasi blok dan unggah gambar peta lahan.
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
                    Nama Blok <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.nama}
                    onChange={(e) => setFormData(prev => ({ ...prev, nama: e.target.value }))}
                    placeholder="cth: Blok Krikil"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1c4234]/20 focus:border-[#1c4234]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    Ketua Blok <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.ketua}
                    onChange={(e) => setFormData(prev => ({ ...prev, ketua: e.target.value }))}
                    placeholder="cth: Pak Suwarman"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1c4234]/20 focus:border-[#1c4234]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    Luas Lahan <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.luas}
                    onChange={(e) => setFormData(prev => ({ ...prev, luas: e.target.value }))}
                    placeholder="cth: 7.20 Ha"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1c4234]/20 focus:border-[#1c4234]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1.5">
                    Daftar Petak Organik (pisahkan koma)
                  </label>
                  <input
                    type="text"
                    value={formData.petakText}
                    onChange={(e) => setFormData(prev => ({ ...prev, petakText: e.target.value }))}
                    placeholder="cth: KR-03, KR-11, KR-12"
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
                  placeholder="Tuliskan kondisi irigasi, letak geografis, atau keterangan lahan..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1c4234]/20 focus:border-[#1c4234]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Upload Gambar Peta (JPG / PNG)
                </label>
                <label className="flex flex-col items-center justify-center w-full p-4 border-2 border-dashed border-gray-300 rounded-2xl cursor-pointer hover:border-[#1c4234] hover:bg-green-50/30 transition-colors">
                  <div className="flex items-center gap-2 text-sm text-gray-600 font-medium">
                    <Upload className="w-4 h-4 text-[#1c4234]" />
                    <span>Pilih file gambar peta (.jpg, .jpeg, .png)</span>
                  </div>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/jpg"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>

                {previewUrl ? (
                  <div className="mt-3 rounded-xl overflow-hidden border border-gray-200 bg-gray-50">
                    <div className="px-3 py-1.5 bg-gray-100 text-[11px] font-bold text-gray-600 flex items-center gap-1.5">
                      <ImageIcon className="w-3.5 h-3.5" /> Preview Gambar Peta
                    </div>
                    <img
                      src={previewUrl}
                      alt="Preview Peta"
                      className="w-full max-h-56 object-contain bg-white"
                    />
                  </div>
                ) : (
                  <p className="mt-2 text-xs text-gray-400">
                    Jika tidak mengunggah gambar baru, gambar default akan digunakan.
                  </p>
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
                  {editingBlok ? 'Simpan Perubahan' : 'Simpan Blok'}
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
                  Blok ini akan dihapus dari daftar admin dan tidak lagi tampil di halaman publik.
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
