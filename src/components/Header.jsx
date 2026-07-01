import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
  return (
    <header className="bg-[#0d1b2a] text-white">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

        {/* Logo */}
<div className="flex items-center gap-2">
  <Image src="/images/logo-fm.jpg" alt="Freeport-McMoRan Logo" width={36} height={28} />
  <span className="font-bold tracking-wide">PT FREEPORT INDONESIA</span>
</div>

        {/* Menu kanan */}
        <div className="hidden md:flex items-center space-x-8 text-sm">
          <Link href="/mind-id" className="hover:text-cyan-400 transition">MIND ID</Link>
          <Link href="/fcx-global" className="hover:text-cyan-400 transition">FCX Global</Link>
          <Link href="/kontak" className="hover:text-cyan-400 transition">Kontak</Link>
          <Link href="/faq" className="hover:text-cyan-400 transition">FAQ</Link>
        </div>

        {/* Hamburger button */}
        <button className="bg-cyan-400 hover:bg-cyan-500 text-[#0d1b2a] p-2.5 rounded transition">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
      </div>
    </header>
    
  );  
}