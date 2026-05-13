import React from 'react';

const CTA_IMG = 'https://d64gsuwffb70l.cloudfront.net/6a02acd3d7eb0ab62435b27f_1778560402574_ee8957ee.png';

const FinalCTA: React.FC = () => {
  return (
    <section id="cta" className="bg-[#000926] pt-20 pb-0 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 grid md:grid-cols-2 gap-6 items-center relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#00D4FF]/10 rounded-full blur-3xl" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold text-[#000926] leading-tight">Siap membangun tim terbaik atau menemukan karier impian?</h2>
            <p className="mt-4 text-gray-600">Bergabunglah dengan ribuan perusahaan dan talenta yang sudah percaya pada HireLoop.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button onClick={() => alert('Gabung Talent Pool')} className="px-6 py-3 bg-gradient-to-r from-[#0A2A88] to-[#00D4FF] text-white rounded-xl font-medium hover:shadow-xl transition">Gabung Talent Pool</button>
              <button onClick={() => alert('Mulai Rekrutmen')} className="px-6 py-3 border border-gray-300 text-[#000926] rounded-xl font-medium hover:bg-gray-50 transition">Mulai Rekrutmen</button>
            </div>
          </div>
          <div className="relative">
            <img src={CTA_IMG} alt="Happy professional" className="rounded-2xl w-full h-auto" />
            <div className="absolute top-4 right-4 bg-white rounded-xl p-3 shadow-xl flex items-center gap-3 max-w-[200px]">
              <div className="w-9 h-9 rounded-full bg-[#00D4FF]/20 flex items-center justify-center flex-shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0A2A88" strokeWidth="2"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <div>
                <div className="text-xs font-bold text-[#000926]">Job Offer</div>
                <div className="text-[10px] text-gray-500">Selamat! Anda diterima</div>
                <div className="text-[10px] text-gray-700 font-medium">UI/UX Designer</div>
                <div className="text-[10px] text-gray-500">PT Solusi Digital Indonesia</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
