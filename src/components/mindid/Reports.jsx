export default function MindIdReports() {
  return (
    <section
      className="relative py-20 bg-cover bg-center text-white"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1500534623283-312aade485b7?q=80&w=2000')" }}
    >
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12">
        {[
          { title: 'Laporan Keberlanjutan 2025', desc: 'Laporan keberlanjutan atau sustainability report adalah laporan kinerja yang dilakukan oleh perusahaan untuk mengukur, mengungkapkan, dan mengelola perubahan dalam rangka membuat kegiatan yang berkelanjutan.' },
          { title: 'Laporan TJSL 2025', desc: 'Grup MIND ID berkomitmen untuk terus mengambil peran strategis dalam mendorong peningkatan potensi daerah melalui penyelenggaraan program Tanggung Jawab Sosial dan Lingkungan (TJSL) yang dilakukan secara terstruktur untuk mendukung pembangunan berkelanjutan.' },
        ].map((r) => (
          <div key={r.title}>
            <div className="w-28 h-28 rounded-full border-4 border-red-600 flex items-center justify-center mb-6 text-xs text-center font-bold">
              MINING FOR
            </div>
            <h3 className="text-xl font-bold mb-3">{r.title}</h3>
            <p className="text-gray-300 text-sm mb-4">{r.desc}</p>
            <button className="bg-red-600 hover:bg-red-700 px-5 py-2 text-xs font-semibold uppercase">
              Unduh →
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}