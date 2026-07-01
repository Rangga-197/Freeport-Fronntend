import Link from 'next/link';

export default function MindIdNavbar() {
  return (
    <header className="bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-6 text-sm text-gray-600">
          <span className="text-red-600 font-semibold">ID</span>
          <span>/</span>
          <span>EN</span>
        </div>

        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-800">
          <Link href="#" className="hover:text-red-600">Tentang Kami</Link>
          <Link href="#" className="hover:text-red-600">Anggota</Link>
          <Link href="#" className="hover:text-red-600">Keberlanjutan</Link>
          <Link href="#" className="hover:text-red-600">News</Link>
          <Link href="#" className="hover:text-red-600">OpenMIND</Link>
          <Link href="#" className="hover:text-red-600">Karir</Link>
        </nav>

        <div className="flex items-center space-x-4">
          <span className="text-gray-500">🔍</span>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full border-2 border-red-600" />
            <span className="font-bold text-slate-900 text-lg">MIND ID</span>
          </div>
        </div>
      </div>
    </header>
  );
}