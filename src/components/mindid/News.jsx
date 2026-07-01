const news = [
  { date: '12 June 2026', title: 'Jalankan Peran Penggerak Hilirisasi, MIND ID Optimalkan Kontribusi Bagi Negara', img: 'https://images.unsplash.com/photo-1560439514-4e9645039924?q=80&w=600' },
  { date: '21 May 2026', title: 'Ketika Tambang Sorowako Ikut Menyalakan Semangat Ruang Kelas', img: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=600' },
  { date: '14 May 2026', title: 'Pendidikan Layak Menuju Kampus Impian', img: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=600' },
];

export default function MindIdNews() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="flex justify-between items-end mb-10">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Berita Terbaru</h2>
          <p className="text-gray-500 text-sm mt-2 max-w-md">
            Sumber komunikasi utama dari MIND ID dalam memberikan informasi melalui rilis berita
            terbaru hingga pengumuman.
          </p>
        </div>
        <span className="text-red-600 text-sm font-semibold whitespace-nowrap">Semua Berita →</span>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {news.map((n) => (
          <div key={n.title}>
            <div
              className="h-44 bg-cover bg-center rounded mb-3"
              style={{ backgroundImage: `url('${n.img}')` }}
            />
            <p className="text-xs text-gray-400 mb-1">{n.date}</p>
            <p className="font-bold text-slate-800 text-sm mb-1">{n.title}</p>
            <span className="text-red-600 text-xs">Selengkapnya →</span>
          </div>
        ))}
      </div>
    </section>
  );
}