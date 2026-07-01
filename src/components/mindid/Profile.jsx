export default function MindIdProfile() {
  return (
    <section className="bg-[#0d1b2a] text-white">
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        <div className="bg-white/5 border border-white/10 rounded-lg h-72 flex items-center justify-center">
          <span className="text-white/40 text-sm">[ Video/Peta Anggota MIND ID ]</span>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-red-500 mb-4">Profil</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            Mining Industry Indonesia (MIND ID) adalah Holding Industri Pertambangan Indonesia
            yang mengelola dan mengembangkan sumber daya mineral nasional secara terintegrasi.
          </p>
          <p className="text-gray-300 leading-relaxed mb-6">
            Berlandaskan semangat MIND ID for Indonesia and The World, MIND ID berkomitmen
            mendukung kemakmuran Indonesia, kemajuan peradaban dunia, dan masa depan yang
            berkelanjutan.
          </p>
          <button className="bg-red-600 hover:bg-red-700 px-6 py-3 text-sm font-semibold uppercase tracking-wide">
            Baca Selengkapnya →
          </button>
        </div>
      </div>
    </section>
  );
}