export default function MediaHero() {
  return (
    <section className="relative h-[280px] md:h-[320px] bg-[#0d1b2a] overflow-hidden">
      <div className="absolute inset-0 flex justify-end">
        <div
          className="w-full md:w-2/3 h-full bg-cover bg-center opacity-90"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?q=80&w=1600')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d1b2a] via-[#0d1b2a]/70 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 h-full flex flex-col justify-center">
        <p className="text-cyan-400 font-semibold text-lg mb-2 animate-[fadeInUp_0.6s_ease]">Media</p>
        <h1 className="text-white text-2xl md:text-4xl font-bold max-w-md leading-snug animate-[fadeInUp_0.8s_ease]">
          Freeport Indonesia Media Highlight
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