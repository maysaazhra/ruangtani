import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useTranslation } from 'react-i18next';
import {
  Calendar, TrendingUp, Package, Users,
  Sprout, CheckCircle2, FileDown
} from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export const ProgramPage = () => {
  const { getSummaryForPeriod, desaInfo } = useApp();
  const { t, i18n } = useTranslation();

  const [bulan, setBulan] = useState('10');
  const [tahun, setTahun] = useState('2026');

  const summary = getSummaryForPeriod(bulan, tahun);

  const formatRupiah = (angka) => {
    return new Intl.NumberFormat(i18n.language === 'id' ? 'id-ID' : 'en-US', { style: 'currency', currency: i18n.language === 'id' ? 'IDR' : 'USD', maximumFractionDigits: 0 }).format(angka);
  };

  const handleExportPDF = () => {
    const doc = new jsPDF();
    const bulanNama = new Date(tahun, parseInt(bulan) - 1).toLocaleString(i18n.language === 'id' ? 'id-ID' : 'en-US', { month: 'long' });

    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("KELOMPOK TANI MARSUDI AMONG TANI", 105, 20, { align: "center" });

    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text(desaInfo.alamatSekretariat, 105, 27, { align: "center", maxWidth: 180 });

    doc.setLineWidth(1);
    doc.line(15, 35, 195, 35);

    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text(`LAPORAN HASIL PANEN & PENJUALAN`, 105, 45, { align: "center" });
    doc.text(`PERIODE: ${bulanNama.toUpperCase()} ${tahun}`, 105, 52, { align: "center" });

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    let currentY = 65;
    doc.text(`Total Panen        : ${summary.totalPanen} kg`, 15, currentY);
    doc.text(`Total Terdistribusi : ${summary.totalJual} kg`, 15, currentY + 6);
    doc.text(`Total Pendapatan  : ${formatRupiah(summary.totalNilaiJual)}`, 15, currentY + 12);
    doc.text(`Petani Aktif       : ${summary.petaniAktif} orang`, 15, currentY + 18);

    const tableData = summary.periodHarvests.map((item, index) => [
      index + 1,
      item.tanggal,
      item.petaniNama,
      item.komoditas,
      item.pengelolaan,
      `${item.jumlahKg} kg`
    ]);

    autoTable(doc, {
      startY: currentY + 25,
      head: [['No', 'Tanggal', 'Nama Petani', 'Komoditas', 'Pengelolaan', 'Jumlah']],
      body: tableData,
      theme: 'grid',
      headStyles: { fillColor: [28, 66, 52], textColor: [255, 255, 255] },
      styles: { fontSize: 9, cellPadding: 3 },
      columnStyles: { 0: { cellWidth: 10 }, 5: { halign: 'right' } }
    });

    const finalY = doc.lastAutoTable.finalY || currentY + 30;

    doc.setFontSize(10);
    doc.text(`${desaInfo.kecamatan}, ${new Date().toLocaleDateString(i18n.language === 'id' ? 'id-ID' : 'en-US')}`, 140, finalY + 20);
    doc.text(`Ketua Kelompok Tani`, 140, finalY + 30);
    doc.text(`${desaInfo.ketua}`, 140, finalY + 55);

    doc.save(`Laporan_Panen_${bulanNama}_${tahun}.pdf`);
  };

  return (
    <div className="bg-[#f8faf8] dark:bg-gray-900 min-h-screen py-12 font-manrope transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* HEADER SECTION */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-100 dark:bg-green-900/30 text-[#1c4234] dark:text-green-300 text-xs font-bold mb-4">
              <Calendar className="w-4 h-4" />
              {t('program.title')}
            </div>
            <h1 className="text-4xl font-serif font-bold text-[#1c4234] dark:text-white mb-3 leading-tight">
              {t('program.title')}
            </h1>
            <p className="text-gray-500 dark:text-gray-400 max-w-2xl text-sm leading-relaxed">
              {t('program.subtitle')}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto bg-white dark:bg-gray-800 p-2 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-2 px-3">
              <span className="text-sm font-bold text-gray-600 dark:text-gray-300">{t('program.selectPeriod')}:</span>
              <select
                value={bulan}
                onChange={(e) => setBulan(e.target.value)}
                className="bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2 text-sm font-bold text-[#1c4234] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1c4234] cursor-pointer"
              >
                <option value="01">{i18n.language === 'id' ? 'Januari' : 'January'}</option>
                <option value="02">{i18n.language === 'id' ? 'Februari' : 'February'}</option>
                <option value="03">{i18n.language === 'id' ? 'Maret' : 'March'}</option>
                <option value="04">{i18n.language === 'id' ? 'April' : 'April'}</option>
                <option value="05">{i18n.language === 'id' ? 'Mei' : 'May'}</option>
                <option value="06">{i18n.language === 'id' ? 'Juni' : 'June'}</option>
                <option value="07">{i18n.language === 'id' ? 'Juli' : 'July'}</option>
                <option value="08">{i18n.language === 'id' ? 'Agustus' : 'August'}</option>
                <option value="09">{i18n.language === 'id' ? 'September' : 'September'}</option>
                <option value="10">{i18n.language === 'id' ? 'Oktober' : 'October'}</option>
                <option value="11">{i18n.language === 'id' ? 'November' : 'November'}</option>
                <option value="12">{i18n.language === 'id' ? 'Desember' : 'December'}</option>
              </select>

              <select
                value={tahun}
                onChange={(e) => setTahun(e.target.value)}
                className="bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2 text-sm font-bold text-[#1c4234] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#1c4234] cursor-pointer"
              >
                <option value="2024">2024</option>
                <option value="2025">2025</option>
                <option value="2026">2026</option>
                <option value="2027">2027</option>
                <option value="2028">2028</option>
              </select>
            </div>

            <button
              onClick={handleExportPDF}
              className="w-full sm:w-auto bg-[#1c4234] hover:bg-[#0a1f14] text-white px-5 py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-colors shadow-sm cursor-pointer"
            >
              <FileDown className="w-4 h-4" /> {t('program.downloadPdf')}
            </button>
          </div>
        </div>

        {/* Akses Cepat Arsip */}
        <div className="bg-[#f0fdf4] dark:bg-green-900/20 rounded-2xl p-4 mb-8 flex flex-wrap items-center gap-3 text-sm border border-green-100 dark:border-green-800">
          <span className="font-bold text-[#1c4234] dark:text-green-300 mr-2 flex items-center gap-2">
            <Calendar className="w-4 h-4" /> Quick Archive:
          </span>
          <button onClick={() => setBulan('10')} className={`px-4 py-1.5 rounded-full border border-green-200 font-bold transition-all ${bulan === '10' ? 'bg-[#1c4234] text-white shadow-md' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-green-50'}`}>{i18n.language === 'id' ? 'Oktober' : 'October'} 2026</button>
          <button onClick={() => setBulan('09')} className={`px-4 py-1.5 rounded-full border border-green-200 font-bold transition-all ${bulan === '09' ? 'bg-[#1c4234] text-white shadow-md' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-green-50'}`}>{i18n.language === 'id' ? 'September' : 'September'} 2026</button>
          <button onClick={() => setBulan('08')} className={`px-4 py-1.5 rounded-full border border-green-200 font-bold transition-all ${bulan === '08' ? 'bg-[#1c4234] text-white shadow-md' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-green-50'}`}>{i18n.language === 'id' ? 'Agustus' : 'August'} 2026</button>
          <button onClick={() => setBulan('05')} className={`px-4 py-1.5 rounded-full border border-green-200 font-bold transition-all ${bulan === '05' ? 'bg-[#1c4234] text-white shadow-md' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-green-50'}`}>{i18n.language === 'id' ? 'Mei' : 'May'} 2026</button>
        </div>

        {/* Ringkasan Statistik */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-serif font-bold text-[#1c4234] dark:text-white">
            {t('admin.welcomeTitle').split(',')[0]}: <span className="text-[#2d6a4f] dark:text-[#95d5b2]">{bulan} {tahun}</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-500 dark:text-gray-400 text-xs uppercase tracking-wider">{t('program.totalHarvest')}</h3>
              <div className="p-2 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-lg"><Sprout className="w-5 h-5" /></div>
            </div>
            <div className="text-3xl font-bold text-[#1c4234] dark:text-white">{summary.totalPanen} <span className="text-sm font-normal text-gray-500 dark:text-gray-400">kg</span></div>
            <p className="text-xs text-green-600 dark:text-green-400 font-medium mt-2 flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> {summary.periodHarvests.length} {t('admin.form.title')}
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-500 dark:text-gray-400 text-xs uppercase tracking-wider">{t('program.totalDistributed')}</h3>
              <div className="p-2 bg-yellow-50 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 rounded-lg"><TrendingUp className="w-5 h-5" /></div>
            </div>
            <div className="text-3xl font-bold text-[#1c4234] dark:text-white">{summary.totalJual} <span className="text-sm font-normal text-gray-500 dark:text-gray-400">kg</span></div>
            <p className="text-xs text-yellow-600 dark:text-yellow-400 font-medium mt-2">{formatRupiah(summary.totalNilaiJual)}</p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-500 dark:text-gray-400 text-xs uppercase tracking-wider">{t('program.finalStock')}</h3>
              <div className="p-2 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg"><Package className="w-5 h-5" /></div>
            </div>
            <div className="text-3xl font-bold text-[#1c4234] dark:text-white">{summary.stokAkhir} <span className="text-sm font-normal text-gray-500 dark:text-gray-400">kg</span></div>
            <p className="text-xs text-gray-400 dark:text-gray-500 font-medium mt-2">{t('admin.stockDesc')}</p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-500 dark:text-gray-400 text-xs uppercase tracking-wider">{t('program.activeFarmers')}</h3>
              <div className="p-2 bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded-lg"><Users className="w-5 h-5" /></div>
            </div>
            <div className="text-3xl font-bold text-[#1c4234] dark:text-white">{summary.petaniAktif} <span className="text-sm font-normal text-gray-500 dark:text-gray-400">{t('admin.farmersUnit')}</span></div>
            <p className="text-xs text-blue-600 dark:text-blue-400 font-medium mt-2">{t('admin.farmerDesc')}</p>
          </div>
        </div>

        {/* Tabel Detail Transaksi */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden mb-8">
          <div className="p-6 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
            <div>
              <h2 className="text-xl font-serif font-bold text-[#1c4234] dark:text-white">{t('program.tableTitle')}</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">{t('program.subtitle')}</p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300 font-bold uppercase text-xs">
                <tr>
                  <th className="px-6 py-4">{t('admin.historyTable.date')}</th>
                  <th className="px-6 py-4">{t('admin.historyTable.farmer')}</th>
                  <th className="px-6 py-4">{t('admin.historyTable.commodity')}</th>
                  <th className="px-6 py-4">{t('admin.historyTable.action')}</th>
                  <th className="px-6 py-4">{t('admin.historyTable.amount')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {summary.periodHarvests.length > 0 ? (
                  summary.periodHarvests.map((item, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                      <td className="px-6 py-4">{item.tanggal}</td>
                      <td className="px-6 py-4 font-bold text-[#1c4234] dark:text-white">{item.petaniNama}</td>
                      <td className="px-6 py-4">{item.komoditas}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded text-xs font-bold border ${item.pengelolaan === 'Organik' ? 'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-800' :
                            item.pengelolaan === 'Konversi' ? 'bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-300 dark:border-yellow-800' :
                              'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800'
                          }`}>
                          {item.pengelolaan}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-bold">{item.jumlahKg} kg</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="px-6 py-8 text-center text-gray-400 dark:text-gray-500 italic">
                      {t('program.noData')}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};