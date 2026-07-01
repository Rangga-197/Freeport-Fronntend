const releases = [
  {
    date: '01 July 2026',
    title: 'Closing of Environmental Day 2026, Freeport Strengthens Collaboration Through Beach Clean-up to Mang...',
  },
  {
    date: '19 June 2026',
    title: '40 Kamoro Women Participate in Local Ingredient Food Processing Training',
  },
];

export default function MediaPressRelease() {
  return (
    <section className="bg-[#0d1b2a] py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-8">
          <h2 className="text-2xl font-bold text-white">Press Release</h2>
          <span className="text-cyan-400 text-sm font-semibold cursor-pointer hover:underline">See All</span>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {releases.map((r) => (
            <div
              key={r.title}
              className="bg-white rounded p-6 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 cursor-pointer"
            >
              <span className="inline-block bg-teal-100 text-teal-700 text-xs font-semibold px-3 py-1 rounded mb-4">
                {r.date}
              </span>
              <p className="text-slate-800 font-medium leading-relaxed mb-6">{r.title}</p>
              <span className="flex items-center gap-2 text-cyan-600 text-sm font-semibold">
                📄 Detail
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}