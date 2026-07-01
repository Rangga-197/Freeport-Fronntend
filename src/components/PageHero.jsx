"use client";

import { useEffect, useState } from 'react';

export default function PageHero({ smallTitle, bigTitle, imageUrl }) {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => setOffset(window.scrollY * 0.3);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative h-[420px] flex items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center scale-110"
        style={{
          backgroundImage: `url('${imageUrl}')`,
          transform: `translateY(${offset}px) scale(1.1)`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0d1b2a] via-[#0d1b2a]/80 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <p className="text-cyan-400 font-semibold text-xl mb-2 animate-[fadeInUp_0.6s_ease]">{smallTitle}</p>
        <h1 className="text-white text-3xl md:text-5xl font-bold max-w-2xl leading-tight animate-[fadeInUp_0.8s_ease]">
          {bigTitle}
        </h1>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}