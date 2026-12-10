import React, { useState, useEffect, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer,
    BarChart, Bar
} from 'recharts';
import { TrendingUp, FileDown, AlertTriangle, Info, Lightbulb, Sparkles, Bot, Sliders } from 'lucide-react';
import { generateAiForecastAndInsights } from '../../utils/aiEngine';

// === TRIK IMPORT VITE YANG PALING STABIL ===
import * as jspdfModule from 'jspdf';
import 'jspdf-autotable'; 

export const AdminAnalyticsPage = () => {
    const { desaInfo, harvests, sales, products, allProducts, bloks } = useApp();
    const [demandDelta, setDemandDelta] = useState(15);

    const aiInsights = useMemo(() => {
        return generateAiForecastAndInsights({
            harvests,
            sales,
            products: products || allProducts || [],
            bloks
        });
    }, [harvests, sales, products, allProducts, bloks]);
    
    const [forecastData, setForecastData] = useState({ riwayat: [], forecast: [], evaluasi: {} });
    const [risikoData, setRisikoData] = useState({ petani: [] });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const resForecast = await fetch('/data/forecast_gkp.json');
                const dataForecast = await resForecast.json();
                const resRisiko = await fetch('/data/risiko_petani.json');
                const dataRisiko = await resRisiko.json();
                setForecastData(dataForecast);
                setRisikoData(dataRisiko);
            } catch (error) {
                console.error("Gagal memuat data analitik:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    // Gabungkan data dengan memastikan nilainya adalah angka (Number)
    const grafikTren = [
        ...(forecastData.riwayat || []).map(d => ({ 
            periode: d.periode, 
            aktual: Number(d.gkp), 
            prediksi: null 
        })),
        ...(forecastData.forecast || []).map(d => ({ 
            periode: d.periode, 
            aktual: null, 
            prediksi: Number(d.prediksi_gkp) 
        }))
    ];

    const grafikRisiko = (risikoData.petani || []).slice(0, 5).map(p => ({
        nama: p.nama,
        skor: Number(p.rata_skor_risiko)
    }));

    const hitungAkurasi = () => {
        const base = forecastData.evaluasi?.baseline_lag2_mae;
        const hw = forecastData.evaluasi?.holt_winters_mae;
        if (!base || !hw) return 0;
        return Math.round(((base - hw) / base) * 100);
    };

    // ==========================================
    // FUNGSI EXPORT PDF (KHUSUS LAPORAN SAINS DATA)
    // ==========================================
    const handleExportPDF = () => {
        try {
            const jsPDF = jspdfModule.jsPDF || jspdfModule.default;
            if (!jsPDF) return alert("Library PDF tidak ditemukan.");

            const doc = new jsPDF();

            // 1. Kop Surat
            doc.setFontSize(16);
            doc.setFont("helvetica", "bold");
            doc.text("KELOMPOK TANI MARSUDI AMONG TANI", 105, 20, { align: "center" });
            
            doc.setFontSize(10);
            doc.setFont("helvetica", "normal");
            doc.text(desaInfo?.alamatSekretariat || "Desa Dawuhan, Banyumas", 105, 27, { align: "center", maxWidth: 180 });
            doc.setLineWidth(1);
            doc.line(15, 32, 195, 32);

            // 2. Judul Laporan
            doc.setFontSize(14);
            doc.setFont("helvetica", "bold");
            doc.text("LAPORAN ANALITIK SAINS DATA", 105, 42, { align: "center" });

            // 3. Ringkasan Eksekutif
            doc.setFontSize(11);
            doc.setFont("helvetica", "bold");
            doc.text("1. Ringkasan Performa Model", 15, 55);
            doc.setFontSize(10);
            doc.setFont("helvetica", "normal");
            
            const teksModel = `Model peramalan yang digunakan: ${forecastData.evaluasi?.model || 'Holt-Winters'}.\nAkurasi model ini adalah ${hitungAkurasi()}% lebih baik dibandingkan metode konvensional. Sistem juga mendeteksi ${(risikoData.petani || []).filter(p => p.rata_skor_risiko > 0.5).length} petani dengan risiko tinggi.`;
            
            const splitTextModel = doc.splitTextToSize(teksModel, 180);
            doc.text(splitTextModel, 15, 62);

            // 4. Tabel Pantauan Risiko Petani
            doc.setFontSize(11);
            doc.setFont("helvetica", "bold");
            doc.text("2. Daftar Pantauan Risiko Petani", 15, 78);

            // Ambil top 5 petani berisiko dari state risikoData
            const tabelRisiko = (risikoData.petani || []).slice(0, 5).map((p, index) => [
                index + 1,
                p.nama,
                Number(p.rata_skor_risiko).toFixed(3),
                p.rata_skor_risiko > 0.5 ? 'Tinggi (Butuh Pendampingan)' : 'Sedang'
            ]);

            doc.autoTable({
                startY: 83,
                head: [['No', 'Nama Petani', 'Skor Risiko (0-1)', 'Status']],
                body: tabelRisiko.length > 0 ? tabelRisiko : [['-', 'Belum ada data', '-', '-']],
                theme: 'grid',
                headStyles: { fillColor: [28, 66, 52], textColor: [255, 255, 255] },
                styles: { fontSize: 10, cellPadding: 4 },
            });

            // 5. Tanda Tangan
            const finalY = doc.lastAutoTable ? doc.lastAutoTable.finalY : 83;
            doc.setFontSize(10);
            doc.setFont("helvetica", "normal");
            doc.text(`Banyumas, ${new Date().toLocaleDateString('id-ID')}`, 140, finalY + 20);
            doc.text(`Admin Lumbung`, 140, finalY + 30);
            doc.text(`( ......................... )`, 140, finalY + 55);

            // 6. Simpan File
            doc.save(`Laporan_Analitik_SainsData.pdf`);
            
        } catch (error) {
            console.error("Detail Error PDF:", error);
            alert(`Gagal membuat PDF: ${error.message}. Cek Console (F12).`);
        }
    };

    if (loading) return <div className="p-6 text-center text-gray-500">Memuat data sains data...</div>;

    return (
        <div className="space-y-6 font-manrope pb-12">
            {/* Header Halaman */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div>
                    <h1 className="text-2xl font-poppins font-bold text-[#1c4234]">Analitik & Laporan</h1>
                    <p className="text-sm text-gray-500">Dapur pengambilan keputusan berbasis data (Sains Data).</p>
                </div>
                <button 
                    onClick={handleExportPDF} 
                    className="bg-[#1c4234] hover:bg-[#0a1f14] text-white px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 transition-colors cursor-pointer shadow-md"
                >
                    <FileDown className="w-4 h-4" /> Unduh Laporan (PDF)
                </button>
            </div>

            {/* Insight Otomatis Atas */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#f0fdf4] border border-green-200 p-5 rounded-2xl flex items-start gap-4">
                    <div className="p-3 bg-green-100 text-green-700 rounded-xl shrink-0"><TrendingUp className="w-6 h-6" /></div>
                    <div>
                        <h3 className="font-bold text-green-900 text-sm">Performa Model Peramalan</h3>
                        <p className="text-sm text-green-800 mt-1">
                            Model <strong>{forecastData.evaluasi?.model || 'Holt-Winters'}</strong> memprediksi panen. Akurasi lebih baik <strong>{hitungAkurasi()}%</strong> dari metode konvensional.
                        </p>
                    </div>
                </div>
                <div className="bg-[#fffbeb] border border-yellow-200 p-5 rounded-2xl flex items-start gap-4">
                    <div className="p-3 bg-yellow-100 text-yellow-700 rounded-xl shrink-0"><AlertTriangle className="w-6 h-6" /></div>
                    <div>
                        <h3 className="font-bold text-yellow-900 text-sm">Pantauan Risiko Petani</h3>
                        <p className="text-sm text-yellow-800 mt-1">
                            Sistem mendeteksi <strong>{(risikoData.petani || []).filter(p => p.rata_skor_risiko > 0.5).length} petani</strong> berisiko tinggi. Disarankan pendampingan lapangan.
                        </p>
                    </div>
                </div>
            </div>

            {/* Grafik 1: Tren Historis */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="mb-6">
                    <h2 className="font-poppins font-bold text-lg text-[#1c4234]">Tren Historis & Prediksi Panen (Sains Data)</h2>
                    <p className="text-sm text-gray-500">Garis putus-putus adalah prediksi 2 musim ke depan.</p>
                </div>
                <div className="h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={grafikTren}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                            <XAxis dataKey="periode" tick={{ fill: '#6B7280', fontSize: 12 }} />
                            <YAxis tick={{ fill: '#6B7280', fontSize: 12 }} domain={['auto', 'auto']} />
                            <RechartsTooltip contentStyle={{ borderRadius: '12px' }} />
                            <Legend />
                            <Line type="monotone" dataKey="aktual" name="Panen Aktual (kg)" stroke="#1c4234" strokeWidth={3} connectNulls />
                            <Line type="monotone" dataKey="prediksi" name="Prediksi Panen (kg)" stroke="#c9a96e" strokeWidth={3} strokeDasharray="5 5" connectNulls />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                    <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg flex items-start gap-3">
                        <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                        <div>
                            <h3 className="font-bold text-blue-900 text-sm mb-1.5">📌 Penjelasan Grafik</h3>
                            <p className="text-sm text-blue-800 leading-relaxed">
                                Grafik ini menampilkan perbandingan antara hasil panen aktual (garis solid) dari tahun 2020 hingga 2024, dengan hasil prediksi panen (garis kuning putus-putus) untuk 2 musim ke depan (2024-MT2 hingga 2025-MT1). Prediksi dibuat menggunakan model Holt-Winters yang mempertimbangkan pola musiman dan tren historis.
                            </p>
                        </div>
                    </div>
                    <div className="bg-green-50 border border-green-200 p-4 rounded-lg flex items-start gap-3">
                        <Lightbulb className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                        <div>
                            <h3 className="font-bold text-green-900 text-sm mb-1.5">💡 Kesimpulan &amp; Insight</h3>
                            <ul className="text-sm text-green-800 space-y-1.5 list-disc pl-4 leading-relaxed">
                                <li>Terlihat adanya penurunan signifikan pada MT1 2023 (titik terendah ±11.800 kg), namun berhasil pulih kembali pada MT2 2023 dan terus meningkat hingga MT1 2024.</li>
                                <li>Model memprediksi tren positif yang stabil pada 2024-MT2 hingga 2025-MT1 (berkisar di angka ±14.500 kg).</li>
                                <li><strong>Rekomendasi:</strong> Stok lumbung sebaiknya disiapkan untuk mengantisipasi kenaikan hasil panen di musim mendatang, serta dilakukan evaluasi penyebab penurunan ekstrem di MT1 2023 agar tidak terulang.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* Grafik 2: Top 5 Petani Berisiko */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="mb-6">
                    <h2 className="font-poppins font-bold text-lg text-[#1c4234]">Top 5 Petani Berisiko (Machine Learning)</h2>
                </div>
                <div className="h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={grafikRisiko} layout="vertical" margin={{ left: 40 }}>
                            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E5E7EB" />
                            <XAxis type="number" domain={[0, 1]} tick={{ fill: '#6B7280', fontSize: 12 }} />
                            <YAxis dataKey="nama" type="category" tick={{ fill: '#6B7280', fontSize: 12 }} width={120} />
                            <RechartsTooltip formatter={(value) => value.toFixed(3)} />
                            <Bar dataKey="skor" name="Skor Risiko (0-1)" fill="#e11d48" radius={[0, 6, 6, 0]} barSize={30} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                    <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg flex items-start gap-3">
                        <Info className="w-5 h-5 text-yellow-600 shrink-0 mt-0.5" />
                        <div>
                            <h3 className="font-bold text-yellow-900 text-sm mb-1.5">📌 Penjelasan Grafik</h3>
                            <p className="text-sm text-yellow-800 leading-relaxed">
                                Grafik ini menampilkan 5 petani dengan skor risiko tertinggi berdasarkan analisis model Machine Learning. Skala skor berkisar antara 0 (risiko sangat rendah) hingga 1 (risiko sangat tinggi). Skor ini dihitung berdasarkan berbagai faktor, seperti kondisi lahan, pola cuaca, riwayat panen, dan jadwal pemeliharaan.
                            </p>
                        </div>
                    </div>
                    <div className="bg-red-50 border border-red-200 p-4 rounded-lg flex items-start gap-3">
                        <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                        <div>
                            <h3 className="font-bold text-red-900 text-sm mb-1.5">💡 Kesimpulan &amp; Tindakan</h3>
                            <ul className="text-sm text-red-800 space-y-1.5 list-disc pl-4 leading-relaxed">
                                <li>Yatiman (skor ±0.82) dan Slamet (skor ±0.65) menjadi dua petani dengan risiko tertinggi dan memerlukan perhatian khusus.</li>
                                <li>Risiko ini bukan berarti pasti gagal panen, melainkan peringatan dini (early warning) agar admin dapat melakukan tindakan preventif.</li>
                                <li><strong>Rekomendasi Tindakan:</strong> Segera jadwalkan kunjungan lapangan atau hubungi petani terkait untuk memverifikasi kondisi lahan dan memberikan pendampingan (misalnya bantuan irigasi atau pupuk tambahan).</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* BAGIAN 3: AI DECISION SUPPORT & SIMULASI PREDIKSI */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-emerald-200">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                            <Bot className="w-6 h-6" />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                                AI Decision Support &amp; Simulasi Prediksi
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                                    <Sparkles className="w-3 h-3" /> Real-time AI
                                </span>
                            </h2>
                            <p className="text-sm text-gray-500">
                                Analisis otomatis data panen, stok katalog, dan simulasi skenario permintaan pasar
                            </p>
                        </div>
                    </div>
                </div>

                {/* Simulasi What-If */}
                <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-4 mb-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex-1">
                            <label className="text-sm font-semibold text-emerald-900 flex items-center gap-2 mb-1">
                                <Sliders className="w-4 h-4" />
                                Simulasi Perubahan Permintaan Pasar: <span className="text-emerald-700">{demandDelta > 0 ? `+${demandDelta}%` : `${demandDelta}%`}</span>
                            </label>
                            <input
                                type="range"
                                min="-20"
                                max="50"
                                step="5"
                                value={demandDelta}
                                onChange={(e) => setDemandDelta(Number(e.target.value))}
                                className="w-full accent-emerald-600 cursor-pointer"
                            />
                            <div className="flex justify-between text-xs text-emerald-700 mt-1">
                                <span>-20% (Lesu)</span>
                                <span>0% (Normal)</span>
                                <span>+50% (Lonjakan)</span>
                            </div>
                        </div>
                        <div className="bg-white rounded-lg p-3.5 border border-emerald-200 min-w-[240px]">
                            <p className="text-xs text-gray-500 mb-1">Proyeksi Kebutuhan Panen Bulan Depan</p>
                            <p className="text-2xl font-bold text-emerald-700">
                                {Math.round(aiInsights.harvestPrediction.nextValue * (1 + demandDelta / 100)).toLocaleString('id-ID')} kg
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                                Baseline AI: {aiInsights.harvestPrediction.nextValue.toLocaleString('id-ID')} kg (Tren: <strong className="capitalize">{aiInsights.harvestPrediction.trend}</strong>)
                            </p>
                        </div>
                    </div>
                </div>

                {/* Rekomendasi Keputusan Otomatis */}
                <h3 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 text-amber-500" />
                    Rekomendasi Keputusan Otomatis
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {aiInsights.recommendations.map((rec) => (
                        <div
                            key={rec.id}
                            className={`p-4 rounded-xl border ${
                                rec.type === 'warning'
                                    ? 'bg-amber-50 border-amber-200'
                                    : rec.type === 'opportunity'
                                    ? 'bg-blue-50 border-blue-200'
                                    : 'bg-slate-50 border-slate-200'
                            }`}
                        >
                            <div className="flex items-center justify-between gap-2 mb-1.5">
                                <h4 className="font-bold text-sm text-gray-800">{rec.title}</h4>
                                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-white border border-gray-200 text-gray-700 shrink-0">
                                    {rec.actionLabel}
                                </span>
                            </div>
                            <p className="text-xs text-gray-600 leading-relaxed">{rec.detail}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};