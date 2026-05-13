import React, { useState } from 'react';

const cols = [
  { title: 'Platform', links: ['Fitur', 'Talent Pool', 'Lowongan Kerja', 'Harga'] },
  { title: 'Solusi', links: ['Untuk Perusahaan', 'Untuk Kandidat', 'Industri'] },
  { title: 'Sumber Daya', links: ['Blog', 'Panduan', 'FAQ', 'Bantuan'] },
  { title: 'Perusahaan', links: ['Tentang Kami', 'Karier', 'Kontak'] },
  { title: 'Legal', links: ['Privasi', 'Syarat & Ketentuan', 'Kebijakan Cookies'] },
];

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  return (
    <footer className="bg-gradient-to-b from-[#000926] to-[#000310] pt-16 pb-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-8 pb-10 border-b border-white/10">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#0A2A88] to-[#00D4FF] flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M4 12a8 8 0 0116 0M20 12a8 8 0 01-16 0" /><circle cx="12" cy="12" r="3" fill="white" /></svg>
              </div>
              <span className="text-white font-bold text-lg">Hire<span className="text-[#00D4FF]">Loop</span></span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">Platform rekrutmen modern untuk perusahaan dan talenta di Indonesia. Rekrut lebih cepat, kelola lebih mudah, hasil lebih terukur.</p>
            <div className="flex gap-3 mt-5">
              {['facebook', 'instagram', 'linkedin', 'youtube'].map((s) => (
                <button key={s} onClick={() => alert(s)} className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#00D4FF] hover:border-[#00D4FF]/40 transition">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    {s === 'facebook' && <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />}
                    {s === 'instagram' && <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4c0 3.2-2.6 5.8-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8C2 4.6 4.6 2 7.8 2zm-.2 2A3.6 3.6 0 004 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 003.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 110 2.5 1.25 1.25 0 010-2.5zM12 7a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6z" />}
                    {s === 'linkedin' && <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14zM8.34 17V10.36H6.17V17h2.17zM7.25 9.35a1.27 1.27 0 100-2.53 1.27 1.27 0 000 2.53zM17 17v-3.74c0-2.07-1.12-3.03-2.61-3.03-1.21 0-1.74.66-2.05 1.13v-.97H10.2c.03.62 0 6.61 0 6.61h2.14v-3.7c0-.19.01-.38.07-.52.16-.39.51-.78 1.11-.78.78 0 1.1.59 1.1 1.46V17H17z" />}
                    {s === 'youtube' && <path d="M21.58 7.19c-.23-.86-.91-1.54-1.77-1.77C18.25 5 12 5 12 5s-6.25 0-7.81.42c-.86.23-1.54.91-1.77 1.77C2 8.75 2 12 2 12s0 3.25.42 4.81c.23.86.91 1.54 1.77 1.77C5.75 19 12 19 12 19s6.25 0 7.81-.42c.86-.23 1.54-.91 1.77-1.77C22 15.25 22 12 22 12s0-3.25-.42-4.81zM10 15V9l5.2 3-5.2 3z" />}
                  </svg>
                </button>
              ))}
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="text-white font-semibold text-sm mb-4">{c.title}</h4>
              <ul className="space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}><button onClick={() => alert(l)} className="text-sm text-gray-400 hover:text-white transition">{l}</button></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 text-sm text-gray-500">
          <div>© 2026 HireLoop. All rights reserved.</div>
          <form onSubmit={(e) => { e.preventDefault(); alert('Subscribed: ' + email); setEmail(''); }} className="flex gap-2">
            <input type="email" required placeholder="Email Anda" value={email} onChange={(e) => setEmail(e.target.value)} className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-[#00D4FF] w-64" />
            <button className="px-4 py-2 bg-[#00D4FF] text-[#000926] rounded-lg text-sm font-medium hover:bg-cyan-300 transition">Subscribe</button>
          </form>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
