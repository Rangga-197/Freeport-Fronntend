const commodities = [
  { name: 'Aluminium', img: 'https://images.unsplash.com/photo-1610133600093-52d1fb03fe74?q=80&w=600' },
  { name: 'Bauksit', img: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?q=80&w=600' },
  { name: 'Batu Bara', img: 'https://images.unsplash.com/photo-1610047926949-1382e0b8b95f?q=80&w=600' },
  { name: 'Tembaga', img: 'https://images.unsplash.com/photo-1605106702734-205df224ecce?q=80&w=600' },
  { name: 'Feronikel', img: 'https://images.unsplash.com/photo-1614624532983-4ce03382d63d?q=80&w=600' },
  { name: 'Emas', img: 'https://images.unsplash.com/photo-1610375461369-d613b564f4c4?q=80&w=600' },
  { name: 'Bijih Nikel', img: 'https://images.unsplash.com/photo-1518131678677-a3770f9b8b9c?q=80&w=600' },
  { name: 'Logam Timah dan Tin Solder', img: 'https://images.unsplash.com/photo-1607893378714-007fd47c8719?q=80&w=600' },
];

export default function MindIdCommodities() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-10">
        <h2 className="text-2xl font-bold text-slate-900">Komoditas kami</h2>
        <p className="text-gray-500 text-sm max-w-md mt-2 md:mt-0">
          Bersinergi mengolah hasil sumber daya alam mineral strategis kebanggaan Indonesia demi
          masa depan negeri.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {commodities.map((item) => (
          <div key={item.name} className="relative h-48 overflow-hidden group">
            <div
              className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition"
              style={{ backgroundImage: `url('${item.img}')` }}
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="relative z-10 h-full flex flex-col justify-end p-4 text-white">
              <p className="font-bold text-sm uppercase">{item.name}</p>
              <span className="text-xs text-gray-200">Selengkapnya →</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}