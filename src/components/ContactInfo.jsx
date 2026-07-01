export default function ContactInfo() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <div className="grid md:grid-cols-2 gap-10 items-start">
        {/* Kolom kiri: info kontak */}
        <div>
          <h2 className="text-2xl font-bold text-slate-800 mb-6">PT Freeport Indonesia</h2>

          <p className="font-bold text-slate-800 mb-2">Corporate Communications</p>
          <div className="text-gray-600 text-sm leading-relaxed space-y-1 mb-4">
            <p>PT Freeport Indonesia</p>
            <p>Pacific Century Place, Lt. 29,</p>
            <p>SCBD Lot 10</p>
            <p>Jl. Jenderal Sudirman Kav. 52-53</p>
            <p>Jakarta 12190 Indonesia</p>
          </div>

          <div className="text-sm space-y-1">
            <p><span className="font-bold text-slate-800">+62-21-2591818</span></p>
            <p><span className="font-bold text-slate-800">+62-21-2591945</span> (Fax)</p>
            <p><span className="font-bold text-slate-800">Email:</span> ptfi_communications@fmi.com</p>
          </div>
        </div>

        {/* Kolom kanan: peta */}
        <div className="rounded overflow-hidden border border-gray-200">
          <iframe
            title="Lokasi PT Freeport Indonesia"
            src="https://www.google.com/maps?q=Pacific+Century+Place+SCBD+Jakarta&output=embed"
            width="100%"
            height="380"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}