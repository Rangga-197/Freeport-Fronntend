import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-10">
          <p className="text-cyan-400 font-semibold text-lg">Sekilas Tentang Kami</p>
          <h3 className="text-2xl font-bold text-slate-800 mt-1">
            Salah Satu Perusahaan Tambang Terkemuka
          </h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-gray-200 pt-10">
          <div>
            <h4 className="font-bold text-slate-800 mb-3">Beranda</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="#" className="hover:text-cyan-500">Tentang Kami</Link></li>
              <li><Link href="#" className="hover:text-cyan-500">Keberlanjutan</Link></li>
              <li><Link href="/media" className="hover:text-cyan-500">Media</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-800 mb-3">Tentang Kami</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="#" className="hover:text-cyan-500">Sekilas Tentang Kami</Link></li>
              <li><Link href="#" className="hover:text-cyan-500">Bagaimana Kami Beroperasi</Link></li>
              <li><Link href="#" className="hover:text-cyan-500">PTFI di Masyarakat</Link></li>
              <li><Link href="#" className="hover:text-cyan-500">PTFI di Lingkungan</Link></li>
              <li><Link href="#" className="hover:text-cyan-500">Berita</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-800 mb-3">Bagaimana Kami membantu Anda?</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="#" className="hover:text-cyan-500">Kontak</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-800 mb-3">Terhubung dengan kami</h4>
            <div className="flex space-x-4 text-slate-700">
              <Link href="#">FB</Link>
              <Link href="#">TW</Link>
              <Link href="#">IG</Link>
              <Link href="#">YT</Link>
              <Link href="#">IN</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#0d1b2a] text-gray-400 text-xs mt-12 pt-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between pb-6">
          <p className="max-w-xl">
            PT Freeport Indonesia adheres to the International Council on Mining & Metals (ICMM)
            Sustainable Development Framework and the Global Reporting Initiative (GRI)
            Sustainability Reporting Guidelines.
          </p>
        </div>
        <div className="max-w-7xl mx-auto px-6 pb-4 text-gray-500">
          Copyrights © 2026 - PT Freeport Indonesia
        </div>
      </div>
    </footer>
  );
}