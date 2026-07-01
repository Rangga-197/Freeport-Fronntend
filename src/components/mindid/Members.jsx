const members = ['Antam', 'Bukit Asam', 'PT Freeport Indonesia', 'Inalum', 'Timah'];

export default function MindIdMembers() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Anggota Kami</h2>
        <p className="text-gray-500 text-sm max-w-xl mx-auto mb-10">
          MIND ID adalah wajah Indonesia yang kaya akan sumber daya dan kaya akan talenta dari
          putra-putri Indonesia yang siap berkarya dan bersinergi memberikan yang terbaik bagi
          negeri.
        </p>
        <div className="flex flex-wrap justify-center gap-6">
          {members.map((m) => (
            <div key={m} className="w-32 h-32 rounded-full bg-white shadow flex items-center justify-center text-xs font-semibold text-slate-700 px-4 text-center">
              {m}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}