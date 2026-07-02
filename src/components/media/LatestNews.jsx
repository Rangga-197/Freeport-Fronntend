const news = [
  {
    date: '31 May 2026',
    title: "Supporting the Sustainability of Mimika's Estuarine Ecosystem, Freeport Releases",
    img: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?q=80&w=800',
  },
  {
    date: '31 May 2026',
    title: 'Jayawijaya Education Foundation Elementary School (SD YPJ) Tembagapura',
    img: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=800',
  },
];

export default function MediaLatestNews() {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-center gap-4 mb-8">
          <h2 className="text-2xl font-bold text-slate-900">Latest News</h2>
          <span className="text-cyan-500 text-sm font-semibold cursor-pointer hover:underline">See All</span>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {news.map((n) => (
            <div
              key={n.title}
              className="relative h-72 overflow-hidden rounded shadow-sm hover:shadow-xl transition-shadow duration-300 group cursor-pointer"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url('${n.img}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="relative z-10 h-full flex flex-col justify-end p-6 text-white">
                <span className="inline-block bg-cyan-500 text-xs font-semibold px-3 py-1 rounded-full mb-3 w-fit">
                  {n.date}
                </span>
                <p className="font-semibold leading-snug">{n.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}