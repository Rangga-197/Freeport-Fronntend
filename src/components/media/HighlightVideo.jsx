"use client";

import { useRef } from 'react';

const videos = [
  {
    title: 'Kendali Jarak Jauh di Pertambangan Bawah Tanah',
    date: '19 October 2022',
    caption: 'Remote Control in Underground Mining',
    img: 'https://images.unsplash.com/photo-1581093458791-9d09b4c2dbe4?q=80&w=600',
  },
  {
    title: 'Mengawali perjalanan dari timur Indonesia',
    date: '28 September 2022',
    caption: 'Happy 77th Mining and Energy Anniversary',
    img: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?q=80&w=600',
  },
  {
    title: 'Papua Football',
    date: '19 September 2022',
    caption: 'Papua Football',
    img: 'https://images.unsplash.com/photo-1521731978332-9e9e714bdd20?q=80&w=600',
  },
];

export default function MediaHighlightVideo() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: direction * 320, behavior: 'smooth' });
    }
  };

  return (
    <section className="bg-[#0d1b2a] py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-bold text-white">Highlight Video</h2>
            <span className="text-cyan-400 text-sm font-semibold cursor-pointer hover:underline">See All Video</span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => scroll(-1)}
              className="w-9 h-9 rounded-full border border-gray-500 text-white flex items-center justify-center hover:bg-white/10 transition"
            >
              ‹
            </button>
            <button
              onClick={() => scroll(1)}
              className="w-9 h-9 rounded-full border border-gray-500 text-white flex items-center justify-center hover:bg-white/10 transition"
            >
              ›
            </button>
          </div>
        </div>

        <div ref={scrollRef} className="flex gap-4 overflow-x-auto scroll-smooth no-scrollbar pb-2">
          {videos.map((v) => (
            <div
              key={v.title}
              className="relative flex-shrink-0 w-72 h-56 rounded overflow-hidden group cursor-pointer"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url('${v.img}')` }}
              />
              <div className="absolute inset-0 bg-black/40" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-14 h-14 rounded-full border-2 border-white flex items-center justify-center text-white group-hover:scale-110 group-hover:bg-white/20 transition-all">
                  ▶
                </div>
              </div>
              <div className="absolute top-3 left-3">
                <span className="bg-teal-500 text-white text-xs font-semibold px-2 py-1 rounded">{v.date}</span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="font-semibold text-sm">{v.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}