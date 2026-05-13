import React from 'react';

const HERO_IMG = 'https://d64gsuwffb70l.cloudfront.net/6a02acd3d7eb0ab62435b27f_1778560341382_c282c810.png';
const AVATAR1 = 'https://d64gsuwffb70l.cloudfront.net/6a02acd3d7eb0ab62435b27f_1778560470366_35acbc9e.png';
const AVATAR2 = 'https://d64gsuwffb70l.cloudfront.net/6a02acd3d7eb0ab62435b27f_1778560464594_7906abf5.png';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative pt-32 pb-24 overflow-hidden bg-gradient-to-b from-[#000926] via-[#001340] to-[#000926]">
      {/* Particle dots */}
      <div className="absolute inset-0 opacity-30">
        {[...Array(40)].map((_, i) => (
          <div key={i} className="absolute w-1 h-1 bg-cyan-400 rounded-full animate-pulse"
            style={{ left: `${Math.random()*100}%`, top: `${Math.random()*100}%`, animationDelay: `${Math.random()*3}s` }} />
        ))}
      </div>
      {/* Glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00D4FF]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#0A2A88]/40 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
            Rekrutmen Modern.<br />
            Talenta Berkualitas.<br />
            <span className="bg-gradient-to-r from-[#00D4FF] to-[#3B82F6] bg-clip-text text-transparent">Masa Depan Perusahaan.</span>
          </h1>
          <p className="mt-6 text-gray-300 text-lg leading-relaxed max-w-xl">
            HireLoop membantu perusahaan menemukan, menyeleksi, dan mengelola talenta terbaik dengan lebih cepat, efisien, dan terukur dalam satu platform.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <button onClick={() => document.querySelector('#cta')?.scrollIntoView({ behavior: 'smooth' })}
              className="group px-7 py-3.5 bg-gradient-to-r from-[#0A2A88] to-[#00D4FF] text-white rounded-xl font-medium hover:shadow-2xl hover:shadow-cyan-500/30 transition-all flex items-center gap-2">
              Gabung Talent Pool
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="group-hover:translate-x-1 transition"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
            </button>
            <button onClick={() => document.querySelector('#jobs')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-7 py-3.5 border border-white/20 text-white rounded-xl font-medium hover:bg-white/10 transition flex items-center gap-2">
              Cari Kandidat
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
            </button>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-3 max-w-xl">
            {[
              { v: '10K+', l: 'Talenta Aktif', icon: 'M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m6-5.13a4 4 0 11-8 0 4 4 0 018 0zm6 0a4 4 0 11-8 0 4 4 0 018 0z' },
              { v: '500+', l: 'Perusahaan', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0H5m14 0h2m-2 0h-3m-7 0H5m0 0H3' },
              { v: '95%', l: 'Tingkat Kepuasan', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
            ].map((s, i) => (
              <div key={i} className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-4 hover:border-cyan-400/30 transition">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-7 h-7 rounded-lg bg-[#0A2A88]/60 flex items-center justify-center">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#00D4FF" strokeWidth="2"><path d={s.icon} /></svg>
                  </div>
                  <span className="text-white text-xl font-bold">{s.v}</span>
                </div>
                <div className="text-xs text-gray-400">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right - Dashboard mockup */}
        <div className="relative">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-cyan-500/20 border border-white/10">
            <img src={HERO_IMG} alt="Dashboard" className="w-full h-auto" />
          </div>
          {/* Floating cards */}
          <div className="absolute -left-4 top-12 bg-[#001340]/95 backdrop-blur border border-white/10 rounded-2xl p-3 shadow-xl flex items-center gap-3 max-w-[200px] animate-float">
            <img src={AVATAR2} alt="" className="w-10 h-10 rounded-full object-cover" />
            <div>
              <div className="text-white text-sm font-medium">Dinda Putri</div>
              <div className="text-gray-400 text-xs">UI/UX Designer</div>
              <div className="text-[#00D4FF] text-xs font-medium mt-0.5">97% Match</div>
            </div>
          </div>
          <div className="absolute -left-2 top-44 bg-[#001340]/95 backdrop-blur border border-white/10 rounded-2xl p-3 shadow-xl flex items-center gap-3 max-w-[200px] animate-float" style={{ animationDelay: '1s' }}>
            <img src={AVATAR1} alt="" className="w-10 h-10 rounded-full object-cover" />
            <div>
              <div className="text-white text-sm font-medium">Ricky Pratama</div>
              <div className="text-gray-400 text-xs">Software Engineer</div>
              <div className="text-[#00D4FF] text-xs font-medium mt-0.5">91% Match</div>
            </div>
          </div>
          <div className="absolute -right-2 -top-4 bg-gradient-to-br from-[#0A2A88] to-[#001B5E] rounded-2xl p-3 shadow-xl flex items-center gap-2 animate-float" style={{ animationDelay: '0.5s' }}>
            <div className="w-8 h-8 rounded-full bg-[#00D4FF]/20 flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00D4FF" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg>
            </div>
            <div>
              <div className="text-white text-xs font-medium">Interview Terjadwal</div>
              <div className="text-gray-400 text-[10px]">Hari ini, 13.00 WIB</div>
            </div>
          </div>
          <div className="absolute -right-2 bottom-6 bg-gradient-to-br from-[#0A2A88] to-[#001B5E] rounded-2xl p-3 shadow-xl flex items-center gap-2 animate-float" style={{ animationDelay: '1.5s' }}>
            <div className="w-8 h-8 rounded-full bg-[#00D4FF]/20 flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00D4FF" strokeWidth="2"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <div>
              <div className="text-white text-xs font-medium">Match Found</div>
              <div className="text-gray-400 text-[10px]">95% compatibility</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
