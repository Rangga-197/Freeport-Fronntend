const news = [
  { date: '06/24/26', title: 'Freeport Declares Quarterly Cash Dividends on Common Stock' },
  { date: '04/23/26', title: 'Freeport Reports First-Quarter 2026 Results' },
];

const presentation = { date: '04/23/26', title: 'FCX 1Q 2026 Conference Call', type: 'Presentation' };

const documents = [
  '2025 Form 10-K',
  'Q1 2026 Form 10-Q',
  '2025 Annual Report',
  '2026 Proxy Statement',
  '2025 Annual Report on Sustainability',
];

export default function FcxNewsDocuments() {
  return (
    <section className="bg-gray-100 py-16">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-12">
        <div className="md:col-span-2">
          <h3 className="text-[#00aeef] font-bold text-sm mb-4">LATEST NEWS RELEASES</h3>
          {news.map((n) => (
            <div key={n.title} className="flex items-start gap-4 mb-6">
              <div className="border border-[#00aeef] text-[#00aeef] text-xs font-semibold px-2 py-1 whitespace-nowrap">
                {n.date}
              </div>
              <p className="text-slate-800 text-sm font-medium">{n.title}</p>
            </div>
          ))}

          <h3 className="text-[#00aeef] font-bold text-sm mb-4 mt-8">LATEST PRESENTATION</h3>
          <div className="flex items-start gap-4">
            <div className="border border-[#00aeef] text-[#00aeef] text-xs font-semibold px-2 py-1 whitespace-nowrap">
              {presentation.date}
            </div>
            <div>
              <p className="text-slate-800 text-sm font-medium">{presentation.title}</p>
              <span className="text-xs text-gray-500">📄 {presentation.type}</span>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-slate-800 font-bold text-sm mb-4">KEY DOCUMENTS</h3>
          <ul className="space-y-4">
            {documents.map((d) => (
              <li key={d} className="flex items-center gap-3 text-sm text-slate-700">
                <span className="w-6 h-8 bg-[#00aeef]/20 flex items-center justify-center text-xs">📄</span>
                {d}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}