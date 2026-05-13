import React from 'react';

const TEAM_IMG = 'https://d64gsuwffb70l.cloudfront.net/6a02acd3d7eb0ab62435b27f_1778560359447_d93e0e6d.jpg';

const features = [
  'Teknologi AI untuk Matching Akurat',
  'Proses Rekrutmen Lebih Cepat',
  'Data & Analitik yang Kuat',
  'Mendukung Berbagai Industri',
];

const WhoWeAre: React.FC = () => {
  return (
    <section id="tentang" className="bg-[#000926] py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#0A2A88]/30 rounded-full blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-[#00D4FF] text-xs font-semibold tracking-widest uppercase">Who We Are</span>
          <h2 className="mt-3 text-4xl lg:text-5xl font-bold text-white leading-tight">Who We Are</h2>
          <p className="mt-5 text-gray-300 leading-relaxed">
            HireLoop adalah platform rekrutmen all-in-one yang menghubungkan perusahaan dengan talenta terbaik. Kami memanfaatkan teknologi untuk menyederhanakan seluruh proses rekrutmen—dari mencari kandidat hingga mengelola kinerja setelah bergabung.
          </p>
          <ul className="mt-8 space-y-4">
            {features.map((f) => (
              <li key={f} className="flex items-center gap-3 text-white">
                <div className="w-6 h-6 rounded-full bg-[#00D4FF] flex items-center justify-center flex-shrink-0">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#000926" strokeWidth="3"><path d="M5 13l4 4L19 7" /></svg>
                </div>
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="rounded-3xl overflow-hidden shadow-2xl border border-white/10">
            <img src={TEAM_IMG} alt="Team" className="w-full h-auto" />
          </div>
          <div className="absolute -top-4 -left-4 bg-white rounded-2xl p-4 shadow-2xl">
            <div className="text-xs text-gray-500">Kandidat Terverifikasi</div>
            <div className="text-2xl font-bold text-[#000926]">10,248+</div>
          </div>
          <div className="absolute top-1/2 -right-4 bg-white rounded-2xl p-4 shadow-2xl">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-[#00D4FF]/20 flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0A2A88" strokeWidth="2"><path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
              </div>
              <div>
                <div className="text-xs text-gray-500">Hiring Faster</div>
                <div className="text-lg font-bold text-[#000926]">60% <span className="text-xs font-normal text-gray-500">Lebih Cepat</span></div>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-4 left-8 bg-white rounded-2xl p-4 shadow-2xl flex items-center gap-3">
            <div>
              <div className="text-xs text-gray-500">Talent Pool Growth</div>
              <div className="text-xl font-bold text-[#000926]">+23%</div>
            </div>
            <svg width="60" height="30" viewBox="0 0 60 30" fill="none">
              <path d="M2 25 L15 18 L25 22 L35 10 L45 14 L58 4" stroke="#00D4FF" strokeWidth="2" fill="none" />
            </svg>
          </div>
          <div className="absolute -bottom-4 right-8 bg-white rounded-2xl p-4 shadow-2xl">
            <div className="text-xs text-gray-500">Hired This Month</div>
            <div className="text-2xl font-bold text-[#000926]">128</div>
            <div className="text-xs text-green-500">+10% vs last month</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
