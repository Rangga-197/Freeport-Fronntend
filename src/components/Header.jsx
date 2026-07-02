"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: '/mind-id', label: 'MIND ID' },
    { href: '/fcx-global', label: 'FCX Global' },
    { href: '/kontak', label: 'Kontak' },
    { href: '/faq', label: 'FAQ' },
  ];

  return (
    <header className="bg-[#0d1b2a] text-white relative z-50">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Image src="/images/logo-fm.jpg" alt="Freeport-McMoRan Logo" width={36} height={28} />
          <span className="font-bold tracking-wide text-sm md:text-base">PT FREEPORT INDONESIA</span>
        </div>

        {/* Menu desktop */}
        <div className="hidden md:flex items-center space-x-8 text-sm">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-cyan-400 transition">
              {link.label}
            </Link>
          ))}
        </div>

        {/* Hamburger button (mobile) */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="bg-cyan-400 hover:bg-cyan-500 text-[#0d1b2a] p-2.5 rounded transition"
        >
          {menuOpen ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>
      </div>

      {/* Menu mobile (dropdown) */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out bg-[#0d1b2a] border-t border-white/10 ${
          menuOpen ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-6 py-4 flex flex-col space-y-4 text-sm">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="hover:text-cyan-400 transition"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}