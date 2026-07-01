export default function FcxFooter() {
  return (
    <footer className="bg-[#1a1a1a] text-gray-300">
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-10 text-center">
        <p className="text-4xl mb-4">🚚</p>
        <h3 className="text-white text-2xl font-semibold tracking-wide mb-6">SUPPLIERS</h3>
        <div className="flex flex-wrap justify-center gap-8 text-xs font-semibold uppercase tracking-wide">
          <span>Overview</span>
          <span>Contact GSC</span>
          <span>Tools for Suppliers</span>
          <span>Business Partner Code of Conduct</span>
        </div>
      </div>

      <div className="border-t border-gray-700 max-w-6xl mx-auto" />

      <div className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-2 gap-8 text-center">
        <div>
          <p className="text-[#00aeef] text-xs font-bold mb-4 tracking-wide">SOCIAL</p>
          <div className="flex justify-center gap-4 text-lg">
            <span>in</span><span>f</span><span>◎</span><span>▶</span><span>𝕏</span>
          </div>
        </div>
        <div>
          <p className="text-[#00aeef] text-xs font-bold mb-4 tracking-wide">RECOGNITION</p>
          <div className="flex justify-center gap-4 text-xs">
            <span className="border border-gray-600 px-3 py-2">Forbes Best Large Employers</span>
            <span className="border border-gray-600 px-3 py-2">America's Just Companies</span>
            <span className="border border-gray-600 px-3 py-2">Best Companies to Work For</span>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 py-6">
        <div className="max-w-6xl mx-auto px-6 flex flex-wrap justify-center gap-6 text-xs uppercase font-medium">
          <span>Sitemap</span><span>Contact</span><span>Suppliers</span><span>Terms of Use</span><span>Privacy Policy</span>
        </div>
        <div className="max-w-6xl mx-auto px-6 flex justify-center mt-3 text-xs uppercase">
          <span>Cautionary Statement</span>
        </div>
      </div>

      <div className="text-center py-6 text-xs text-gray-500">
        FREEPORT-McMoRan<br />
        © 2026 Freeport-McMoRan
      </div>
    </footer>
  );
}