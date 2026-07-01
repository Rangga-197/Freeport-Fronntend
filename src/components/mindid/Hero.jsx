export default function MindIdHero() {
  return (
    <section
      className="relative h-[420px] bg-cover bg-center flex items-center"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=2000')" }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-white">
        <h1 className="text-3xl md:text-4xl font-bold max-w-lg leading-snug mb-6">
          Digitalisasi Operasional Pertambangan
        </h1>
        <button className="bg-red-600 hover:bg-red-700 px-6 py-3 text-sm font-semibold uppercase tracking-wide flex items-center gap-2">
          Selanjutnya →
        </button>
      </div>
    </section>
  );
}