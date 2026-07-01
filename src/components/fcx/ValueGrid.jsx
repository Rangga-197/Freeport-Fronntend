const items = [
  { title: 'News Releases', img: 'https://images.unsplash.com/photo-1495107334309-fcf20504a5ab?q=80&w=800' },
  { title: 'Presentations', img: 'https://images.unsplash.com/photo-1581093458791-9d09b4c2dbe4?q=80&w=800' },
  { title: 'Board & Management', img: 'https://images.unsplash.com/photo-1541746972996-4e0b0f43e02a?q=80&w=800' },
  { title: 'Freeport: America\'s Copper Champion™', img: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?q=80&w=800' },
];

export default function FcxValueGrid() {
  return (
    <section className="max-w-6xl mx-auto px-6 pb-16">
      <h2 className="text-2xl md:text-3xl font-bold text-[#00aeef] mb-8">
        FOCUSED ON BUILDING VALUE FOR SHAREHOLDERS
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((item) => (
          <div key={item.title} className="relative h-56 overflow-hidden group cursor-pointer">
            <div
              className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition"
              style={{ backgroundImage: `url('${item.img}')` }}
            />
            <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white">
              <p className="text-xl font-semibold mb-3 text-center px-4">{item.title}</p>
              <div className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center">▶</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}