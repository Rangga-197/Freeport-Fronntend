import Link from 'next/link';
import Image from 'next/image';

export default function FcxNavbar() {
  return (
    <header className="bg-[#00aeef] text-white">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
  <Image src="/images/logo-fm.jpg" alt="Freeport-McMoRan Logo" width={36} height={28} />
  <span className="font-bold tracking-wide">FREEPORT-McMoRan</span>
</div>

        <nav className="hidden lg:flex items-center space-x-6 text-xs font-semibold uppercase tracking-wide">
          <Link href="#" className="hover:opacity-80">About Us </Link>
          <Link href="#" className="hover:opacity-80">Operations</Link>
          <Link href="#" className="hover:opacity-80">Investors</Link>
          <Link href="#" className="hover:opacity-80">Sustainability</Link>
          <Link href="#" className="hover:opacity-80">Careers</Link>
          <Link href="#" className="hover:opacity-80">Features</Link>
        </nav>

        <div className="flex items-center space-x-4">
          <div className="w-9 h-9 flex items-center justify-center bg-white/20 rounded">🔍</div>
          <div className="text-right text-xs leading-tight hidden md:block">
            <p className="font-semibold">NYSE: FCX</p>
            <p>$62.89</p>
            <p>1.27</p>
          </div>
        </div>
      </div>
    </header>
  );
}