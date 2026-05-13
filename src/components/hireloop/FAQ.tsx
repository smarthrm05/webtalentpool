import React, { useState } from 'react';

const faqs = [
  { q: 'Apa itu Talent Pool di HireLoop?', a: 'Talent Pool adalah database kandidat terverifikasi yang dapat diakses perusahaan untuk menemukan talenta sesuai kebutuhan.' },
  { q: 'Apakah HireLoop hanya untuk perusahaan besar?', a: 'Tidak, HireLoop melayani semua skala bisnis dari startup hingga enterprise dengan paket yang fleksibel.' },
  { q: 'Apakah menggunakan HireLoop gratis?', a: 'Kami menyediakan paket gratis untuk talenta dan paket berbayar dengan trial untuk perusahaan.' },
  { q: 'Bagaimana proses interview dilakukan?', a: 'HireLoop menyediakan integrasi video interview, scheduling otomatis, dan kolaborasi tim dalam satu platform.' },
  { q: 'Bagaimana perusahaan dapat mencari kandidat?', a: 'Gunakan AI matching, filter kustom, dan akses langsung ke Talent Pool untuk menemukan kandidat terbaik.' },
  { q: 'Bagaimana sistem keamanan data di HireLoop?', a: 'Data Anda dilindungi dengan enkripsi end-to-end dan kepatuhan terhadap regulasi perlindungan data.' },
];

const FAQ: React.FC = () => {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="harga" className="bg-[#000926] py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <span className="text-[#00D4FF] text-xs font-semibold tracking-widest uppercase">FAQ</span>
        <h2 className="mt-3 text-4xl lg:text-5xl font-bold text-white mb-10">Pertanyaan yang Sering Diajukan</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {faqs.map((f, i) => (
            <button key={i} onClick={() => setOpen(open === i ? null : i)}
              className="text-left bg-[#001340]/60 border border-white/10 rounded-2xl p-5 hover:border-cyan-400/30 transition">
              <div className="flex items-center justify-between gap-4">
                <span className="text-white font-medium">{f.q}</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00D4FF" strokeWidth="2" className={`transition-transform flex-shrink-0 ${open === i ? 'rotate-180' : ''}`}><path d="M6 9l6 6 6-6" /></svg>
              </div>
              {open === i && <p className="mt-3 text-gray-400 text-sm leading-relaxed">{f.a}</p>}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
