const facts = [
  {
    title: 'Shares Divestment',
    img: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=800',
  },
  {
    title: 'Environmental Management',
    img: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=800',
  },
];

export default function MediaFreeportFact() {
  return (
    <section className="bg-[#0d1b2a] pb-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-8">
          <h2 className="text-2xl font-bold text-white">Freeport Fact</h2>
          <span className="text-cyan-400 text-sm font-semibold cursor-pointer hover:underline">See All</span>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {facts.map((f) => (
            <div
              key={f.title}
              className="relative h-64 rounded overflow-hidden group cursor-pointer shadow-md hover:shadow-2xl transition-shadow duration-300"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url('${f.img}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              <div className="relative z-10 h-full flex flex-col justify-end p-6 text-white">
                <p className="font-bold text-lg mb-2">{f.title}</p>
                <span className="flex items-center gap-2 text-cyan-300 text-sm font-semibold">
                  📄 Detail
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}