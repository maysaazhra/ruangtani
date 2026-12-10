/**
 * AI Engine for RuangTani Dawuhan (AmongTani)
 * Mendukung fokus inovasi AI KLIKSTART 4.0:
 * 1. Prediksi permintaan & hasil panen (Linear Trend + Moving Average)
 * 2. Sistem pendukung keputusan (Decision Support) untuk stok & blok tani
 * 3. Asisten AI percakapan (Conversational Q&A) berbasis data real-time aplikasi
 */

/**
 * Menghitung regresi linear sederhana y = a + b*x untuk prediksi seri waktu.
 * @param {number[]} values - Array nilai historis berurutan
 * @returns {{ nextValue: number, slope: number, trend: 'naik' | 'turun' | 'stabil' }}
 */
export function predictLinearTrend(values) {
  if (!values || values.length === 0) {
    return { nextValue: 0, slope: 0, trend: 'stabil' };
  }
  if (values.length === 1) {
    return { nextValue: Math.round(values[0]), slope: 0, trend: 'stabil' };
  }

  const n = values.length;
  let sumX = 0;
  let sumY = 0;
  let sumXY = 0;
  let sumXX = 0;

  for (let i = 0; i < n; i++) {
    const x = i + 1;
    const y = Number(values[i]) || 0;
    sumX += x;
    sumY += y;
    sumXY += x * y;
    sumXX += x * x;
  }

  const denominator = n * sumXX - sumX * sumX;
  const slope = denominator === 0 ? 0 : (n * sumXY - sumX * sumY) / denominator;
  const intercept = (sumY - slope * sumX) / n;
  const rawNext = intercept + slope * (n + 1);
  const nextValue = Math.max(0, Math.round(rawNext));

  let trend = 'stabil';
  if (slope > 5) trend = 'naik';
  else if (slope < -5) trend = 'turun';

  return { nextValue, slope: Number(slope.toFixed(2)), trend };
}

/**
 * Menghasilkan prediksi panen & permintaan per komoditas serta rekomendasi keputusan.
 */
export function generateAiForecastAndInsights({ harvests = [], sales = [], products = [], bloks = [] }) {
  // 1. Agregasi panen per komoditas & bulan
  const monthlyHarvests = {};
  const commodityTotals = {};

  harvests.forEach((h) => {
    const dateStr = h.tanggal || h.date || '';
    const monthKey = dateStr.slice(0, 7) || '2026-10';
    const qty = Number(h.jumlah || h.berat || h.quantity || 0);
    const name = h.komoditas || h.produk || h.namaProduk || 'Lainnya';

    if (!monthlyHarvests[monthKey]) monthlyHarvests[monthKey] = 0;
    monthlyHarvests[monthKey] += qty;

    if (!commodityTotals[name]) commodityTotals[name] = { harvest: 0, sales: 0, stock: 0 };
    commodityTotals[name].harvest += qty;
  });

  // 2. Agregasi penjualan per komoditas
  sales.forEach((s) => {
    const qty = Number(s.jumlah || s.quantity || 0);
    const name = s.komoditas || s.produk || s.namaProduk || 'Lainnya';
    if (!commodityTotals[name]) commodityTotals[name] = { harvest: 0, sales: 0, stock: 0 };
    commodityTotals[name].sales += qty;
  });

  // 3. Stok produk saat ini
  products.forEach((p) => {
    const name = p.nama || p.name || 'Produk';
    const stock = Number(p.stok ?? p.stock ?? 0);
    if (!commodityTotals[name]) commodityTotals[name] = { harvest: 0, sales: 0, stock: 0 };
    commodityTotals[name].stock = stock;
  });

  const sortedMonths = Object.keys(monthlyHarvests).sort();
  const harvestSeries = sortedMonths.map((m) => monthlyHarvests[m]);
  const harvestPrediction = predictLinearTrend(harvestSeries);

  // 4. Analisis & Rekomendasi Keputusan
  const recommendations = [];

  // Cek stok menipis vs permintaan
  Object.entries(commodityTotals).forEach(([name, stats]) => {
    if (stats.stock > 0 && stats.stock < 50) {
      recommendations.push({
        id: `low-stock-${name}`,
        type: 'warning',
        title: `Peringatan Stok Menipis: ${name}`,
        detail: `Stok tersisa ${stats.stock} kg. AI menyarankan penjadwalan panen atau restock segera untuk menghindari kekosongan katalog.`,
        actionLabel: 'Prioritaskan Panen'
      });
    } else if (stats.sales > stats.harvest * 0.7 && stats.sales > 0) {
      recommendations.push({
        id: `high-demand-${name}`,
        type: 'opportunity',
        title: `Permintaan Tinggi: ${name}`,
        detail: `Rasio serapan pasar tinggi (${stats.sales} kg terjual). Pertimbangkan perluasan alokasi tanam pada masa tanam berikutnya.`,
        actionLabel: 'Tingkatkan Alokasi'
      });
    }
  });

  // Analisis blok paling produktif
  const blokTotals = {};
  harvests.forEach((h) => {
    const blokName = h.blok || h.namaBlok || 'Blok Utama';
    const qty = Number(h.jumlah || h.berat || h.quantity || 0);
    blokTotals[blokName] = (blokTotals[blokName] || 0) + qty;
  });

  const sortedBloks = Object.entries(blokTotals).sort((a, b) => b[1] - a[1]);
  if (sortedBloks.length > 0) {
    const [topBlok, topQty] = sortedBloks[0];
    recommendations.push({
      id: 'top-blok',
      type: 'insight',
      title: `Blok Paling Produktif: ${topBlok}`,
      detail: `Menyumbang ${topQty.toLocaleString('id-ID')} kg total panen. Jadikan standar praktik budidaya (best practice) untuk ${bloks.length || 'blok'} lainnya.`,
      actionLabel: 'Lihat Detail Blok'
    });
  }

  if (recommendations.length === 0) {
    recommendations.push({
      id: 'stable-ops',
      type: 'insight',
      title: 'Operasional & Stok dalam Kondisi Stabil',
      detail: 'Belum ada anomali stok kritis. Terus catat data panen dan penjualan secara rutin agar akurasi prediksi AI semakin meningkat.',
      actionLabel: 'Pertahankan'
    });
  }

  // 5. Data chart perbandingan historis vs prediksi
  const chartData = sortedMonths.slice(-5).map((m) => ({
    periode: m,
    aktual: monthlyHarvests[m],
    prediksi: null
  }));
  chartData.push({
    periode: 'Bulan Depan (AI)',
    aktual: null,
    prediksi: harvestPrediction.nextValue
  });

  return {
    harvestPrediction,
    commodityTotals,
    recommendations,
    chartData,
    totalHistoricalHarvest: harvestSeries.reduce((a, b) => a + b, 0)
  };
}

/**
 * Menjawab pertanyaan pengguna secara cerdas menggunakan data real-time aplikasi.
 */
export function generateAiChatResponse(query, contextData) {
  const q = (query || '').toLowerCase().trim();
  const { products = [], harvests = [], sales = [], bloks = [], isAdmin = false } = contextData || {};

  if (!q) {
    return 'Halo! Saya Asisten AI AmongTani. Ada yang bisa saya bantu terkait produk pertanian, stok, atau prediksi panen?';
  }

  // 1. Pertanyaan tentang prediksi / panen / AI / analisis
  if (q.includes('prediksi') || q.includes('panen') || q.includes('analisis') || q.includes('rekomendasi') || q.includes('blok')) {
    const { harvestPrediction, recommendations } = generateAiForecastAndInsights({ harvests, sales, products, bloks });
    const topRec = recommendations[0];
    return (
      `Berdasarkan analisis AI terhadap ${harvests.length} data panen:\n` +
      `• Proyeksi panen bulan depan: ~${harvestPrediction.nextValue.toLocaleString('id-ID')} kg (tren: ${harvestPrediction.trend}).\n` +
      `• Rekomendasi utama: ${topRec.title} — ${topRec.detail}` +
      (isAdmin ? '\n\nAnda dapat melihat simulasi lengkapnya di menu Analitik AI.' : '')
    );
  }

  // 2. Pertanyaan tentang produk, harga, atau stok
  const matchedProduct = products.find((p) => {
    const name = (p.nama || p.name || '').toLowerCase();
    return name && q.includes(name.split(' ')[0]);
  });

  if (matchedProduct) {
    const name = matchedProduct.nama || matchedProduct.name;
    const price = Number(matchedProduct.harga || matchedProduct.price || 0).toLocaleString('id-ID');
    const stock = matchedProduct.stok ?? matchedProduct.stock ?? 0;
    return `Info ${name}: Harga Rp ${price}/kg, stok tersedia saat ini ${stock} kg. Kualitas langsung dari petani Desa Dawuhan!`;
  }

  if (q.includes('produk') || q.includes('katalog') || q.includes('harga') || q.includes('stok') || q.includes('beli') || q.includes('jual')) {
    if (products.length === 0) {
      return 'Saat ini data produk belum tersedia. Silakan cek halaman Katalog secara berkala.';
    }
    const list = products
      .slice(0, 4)
      .map((p) => `• ${p.nama || p.name}: Rp ${Number(p.harga || p.price || 0).toLocaleString('id-ID')}/kg (Stok: ${p.stok ?? p.stock ?? 0} kg)`)
      .join('\n');
    return `Berikut komoditas unggulan kami yang tersedia:\n${list}\n\nAnda bisa melihat detail lengkap dan memesan melalui halaman Katalog.`;
  }

  // 3. Pertanyaan tentang program / desa / kontak
  if (q.includes('desa') || q.includes('dawuhan') || q.includes('program') || q.includes('tentang')) {
    return 'RuangTani Dawuhan (AmongTani) adalah platform digitalisasi pertanian Desa Dawuhan yang mengintegrasikan pencatatan panen, manajemen stok, dan kecerdasan buatan (AI) untuk prediksi kebutuhan pasar serta transparansi hasil tani.';
  }

  // 4. Sapaan
  if (q.includes('halo') || q.includes('hai') || q.includes('pagi') || q.includes('siang') || q.includes('sore') || q.includes('malam')) {
    return 'Halo! Saya Asisten AI AmongTani 🤖. Saya bisa membantu Anda mengecek stok & harga produk, melihat prediksi panen bulan depan, atau memberi rekomendasi pengelolaan tani. Mau tanya apa hari ini?';
  }

  return 'Terima kasih atas pertanyaannya! Saya dapat membantu Anda seputar:\n• Cek harga & stok produk (contoh: "harga beras", "cek stok")\n• Prediksi panen & analisis AI (contoh: "prediksi panen bulan depan")\n• Informasi program RuangTani Dawuhan.';
}
