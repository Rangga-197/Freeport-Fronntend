export default function MediaPublication() {
  return (
    <section className="bg-gradient-to-r from-[#0e4a5c] to-[#166a80] py-16">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-cyan-300 font-semibold mb-2">Publication</p>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Download our latest publications
          </h2>
          <p className="text-gray-200 text-sm mb-6 max-w-md">
            We share our information in the form of articles, facts, and our annual report to the public.
          </p>
          <button className="text-cyan-300 font-semibold text-sm hover:text-white transition-colors">
            See All Publication →
          </button>
        </div>

        <div className="flex flex-col items-start">
          <div className="w-56 h-72 bg-gradient-to-b from-orange-700 to-slate-800 rounded shadow-2xl hover:scale-105 transition-transform duration-300 cursor-pointer overflow-hidden">
            <div
              className="w-full h-full bg-cover bg-center opacity-80"
              style={{ backgroundImage: "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=600')" }}
            />
          </div>
          <div className="mt-3">
            <p className="text-white font-semibold text-sm">PTFI</p>
            <p className="text-gray-200 text-sm">Annual Report</p>
          </div>
          <span className="text-cyan-300 text-xs mt-2 flex items-center gap-2">📄 Sustainability Report</span>
        </div>
      </div>
    </section>
  );
}