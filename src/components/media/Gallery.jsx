export default function MediaGallery() {
  return (
    <section className="bg-gradient-to-r from-[#3a4a2e] to-[#5a6e3f] py-16">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        <div className="relative w-56 h-72 rounded shadow-2xl overflow-hidden hover:scale-105 transition-transform duration-300 cursor-pointer">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1584036561584-b2e0e0e0d0b1?q=80&w=600')" }}
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative z-10 h-full flex flex-col justify-end p-4 text-white text-xs">
            <p className="font-semibold">Poster-COVID19</p>
            <p className="text-gray-300">12 Photo</p>
          </div>
        </div>

        <div>
          <p className="text-cyan-200 font-semibold mb-2">Freeport Galery</p>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Storytelling with pictures and sounds
          </h2>
          <p className="text-gray-100 text-sm mb-6 max-w-md">
            We continue to work in a variety of useful activities and programs for environment and society in our work areas and in the surroundings.
          </p>
          <button className="text-cyan-200 font-semibold text-sm hover:text-white transition-colors">
            See All Gallery →
          </button>
        </div>
      </div>
    </section>
  );
}