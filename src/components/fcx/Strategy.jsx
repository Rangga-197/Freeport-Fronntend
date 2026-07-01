const strategies = [
  {
    title: 'Our strategy is focused on copper.',
    desc: 'We have a portfolio of geographically diverse, long-lived copper assets with a long history of successful operating performance.',
    link: '> OPERATIONS',
  },
  {
    title: 'Our sustainability strategy is supported by ESG commitments.',
    desc: 'We seek to enhance responsible production practices at all our global sites.',
    link: '> SUSTAINABILITY',
  },
  {
    title: 'Our people are the key to our success.',
    desc: 'We are results-oriented and value-driven while maintaining a culture of comradery and teamwork.',
    link: '> FM Jobs',
  },
];

export default function FcxStrategy() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-16">
      {strategies.map((s) => (
        <div key={s.title} className="border-t border-gray-200 py-6 first:border-t-0">
          <h3 className="font-bold text-slate-800 mb-2">{s.title}</h3>
          <p className="text-gray-500 text-sm mb-2">{s.desc}</p>
          <span className="text-[#00aeef] text-xs font-semibold">{s.link}</span>
        </div>
      ))}
    </section>
  );
}