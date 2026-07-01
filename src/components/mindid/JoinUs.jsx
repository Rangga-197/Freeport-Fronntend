export default function MindIdJoinUs() {
  return (
    <section
      className="relative py-24 bg-cover bg-center text-white"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=2000')" }}
    >
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <h2 className="text-2xl font-bold mb-2">Berkarya Bersama Kami</h2>
        <p className="text-gray-200 text-sm mb-6 max-w-md">
          Bersinergi dengan talenta terbaik putra-putri bangsa untuk kemajuan industri
          pertambangan Indonesia.
        </p>
        <button className="bg-red-600 hover:bg-red-700 px-6 py-3 text-sm font-semibold uppercase tracking-wide">
          Bergabung →
        </button>
      </div>
    </section>
  );
}