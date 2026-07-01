const items = [
  { title: 'Insan MIND ID', img: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=600' },
  { title: 'Kemasyarakatan', img: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d?q=80&w=600' },
  { title: 'Pengembangan Ekonomi', img: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=600' },
  { title: 'Smart Operation & Tata Laksana Produk', img: 'https://images.unsplash.com/photo-1544377193-33dcf4d68fb5?q=80&w=600' },
  { title: 'Lingkungan dan Perubahan Iklim', img: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=600' },
  { title: 'Tata Kelola', img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600' },
];

export default function MindIdCommitment() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Komitmen Kami untuk Keberlanjutan
          </h2>
          <p className="text-gray-500 text-sm">
            Keberlanjutan adalah prinsip yang tidak terpisahkan dalam menetapkan strategi, bisnis,
            dan operasi sehari-hari MIND ID dan semua anggota MIND ID.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item) => (
            <div key={item.title}>
              <div
                className="h-48 bg-cover bg-center rounded mb-3"
                style={{ backgroundImage: `url('${item.img}')` }}
              />
              <p className="font-bold text-slate-800 text-sm">{item.title}</p>
              <span className="text-red-600 text-xs">Selengkapnya →</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}