export default function MindIdFooter() {
  return (
    <footer className="bg-[#0d1b2a] text-gray-300 pt-16 pb-6">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-5 gap-8 mb-10 text-sm">
        <div className="col-span-2 md:col-span-1">
          <p className="font-bold text-white text-lg mb-3">MIND ID</p>
          <p className="text-xs text-gray-400 leading-relaxed">
            Gedung Energy Lt. 19 SCBD<br />
            Jl. Jenderal Sudirman Kav. 52-53<br />
            DKI Jakarta 12190, Indonesia
          </p>
        </div>
        <div>
          <p className="font-bold text-white mb-3">Tentang Kami</p>
          <ul className="space-y-2 text-gray-400">
            <li>Profil</li><li>Komoditi</li><li>Sejarah Kami</li><li>Direksi</li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-white mb-3">Anggota</p>
          <ul className="space-y-2 text-gray-400">
            <li>PT ANTAM Tbk</li><li>PT Freeport Indonesia</li><li>PT Indonesia Asahan Aluminium</li><li>PT Timah (Persero) Tbk</li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-white mb-3">Keberlanjutan</p>
          <ul className="space-y-2 text-gray-400">
            <li>Pendekatan Kami</li><li>Perilaku Bisnis</li><li>Berita</li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-white mb-3">OpenMIND</p>
          <ul className="space-y-2 text-gray-400">
            <li>Buat Pelaporan</li><li>Hubungi Kami</li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 border-t border-white/10 pt-6 text-xs text-gray-500">
        Copyright © 2026 - All Rights Reserved
      </div>
    </footer>
  );
}