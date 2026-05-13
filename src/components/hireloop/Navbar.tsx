import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { user, signOut, openAuthModal } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'Beranda', href: '#hero' },
    { label: 'Fitur', href: '#fitur' },
    { label: 'Solusi', href: '#solusi' },
    { label: 'Sumber Daya', href: '#sumber' },
    { label: 'Tentang Kami', href: '#tentang' },
    { label: 'Harga', href: '#harga' },
  ];

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#000926]/90 backdrop-blur-lg border-b border-white/10' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 flex items-center justify-between">
        <button onClick={() => scrollTo('#hero')} className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#0A2A88] to-[#00D4FF] flex items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <path d="M4 12a8 8 0 0116 0M20 12a8 8 0 01-16 0" />
              <circle cx="12" cy="12" r="3" fill="white" />
            </svg>
          </div>
          <span className="text-white font-bold text-xl">Hire<span className="text-[#00D4FF]">Loop</span></span>
        </button>

        <div className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <button key={l.label} onClick={() => scrollTo(l.href)} className="text-sm text-gray-300 hover:text-white transition relative group">
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#00D4FF] group-hover:w-full transition-all" />
            </button>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3 relative">
          {user ? (
            <>
              <button onClick={() => setUserMenuOpen(!userMenuOpen)} className="flex items-center gap-2 px-3 py-2 rounded-lg border border-white/10 hover:bg-white/10 transition">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#0A2A88] to-[#00D4FF] flex items-center justify-center text-white text-xs font-bold">
                  {user.fullName.charAt(0).toUpperCase()}
                </div>
                <div className="text-left">
                  <div className="text-xs text-white font-medium leading-tight">{user.fullName}</div>
                  <div className="text-[10px] text-[#00D4FF] capitalize">{user.role}</div>
                </div>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className={`transition ${userMenuOpen ? 'rotate-180' : ''}`}><path d="M6 9l6 6 6-6" /></svg>
              </button>
              {userMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-[#001340] border border-white/10 rounded-xl shadow-2xl overflow-hidden z-50">
                  <div className="px-4 py-3 border-b border-white/10">
                    <div className="text-xs text-gray-400">Masuk sebagai</div>
                    <div className="text-sm text-white font-medium truncate">{user.email}</div>
                  </div>
                  <button onClick={() => { setUserMenuOpen(false); alert('Dashboard'); }} className="w-full text-left px-4 py-2.5 text-sm text-gray-300 hover:bg-white/5 hover:text-white transition flex items-center gap-2">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></svg>
                    Dashboard
                  </button>
                  <button onClick={() => { setUserMenuOpen(false); alert('Profil'); }} className="w-full text-left px-4 py-2.5 text-sm text-gray-300 hover:bg-white/5 hover:text-white transition flex items-center gap-2">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z" /></svg>
                    Profil Saya
                  </button>
                  <button onClick={() => { setUserMenuOpen(false); signOut(); }} className="w-full text-left px-4 py-2.5 text-sm text-red-300 hover:bg-red-500/10 transition flex items-center gap-2 border-t border-white/10">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" /></svg>
                    Keluar
                  </button>
                </div>
              )}
            </>
          ) : (
            <>
              <button onClick={() => openAuthModal('signin')} className="px-5 py-2 text-sm text-white border border-white/20 rounded-lg hover:bg-white/10 transition">Masuk</button>
              <button onClick={() => openAuthModal('signup')} className="px-5 py-2 text-sm font-medium bg-white text-[#000926] rounded-lg hover:bg-[#00D4FF] hover:text-white transition shadow-lg shadow-cyan-500/20">Daftar Gratis</button>
            </>
          )}
        </div>


        <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden text-white">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={mobileOpen ? 'M6 6l12 12M6 18L18 6' : 'M3 6h18M3 12h18M3 18h18'} /></svg>
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#000926] border-t border-white/10 px-6 py-4 space-y-3">
          {links.map((l) => (
            <button key={l.label} onClick={() => scrollTo(l.href)} className="block w-full text-left text-gray-300 hover:text-white py-2">{l.label}</button>
          ))}
          <div className="flex gap-3 pt-2">
            {user ? (
              <button onClick={() => signOut()} className="flex-1 py-2 text-sm text-white border border-white/20 rounded-lg">Keluar ({user.fullName})</button>
            ) : (
              <>
                <button onClick={() => { setMobileOpen(false); openAuthModal('signin'); }} className="flex-1 py-2 text-sm text-white border border-white/20 rounded-lg">Masuk</button>
                <button onClick={() => { setMobileOpen(false); openAuthModal('signup'); }} className="flex-1 py-2 text-sm bg-white text-[#000926] rounded-lg font-medium">Daftar</button>
              </>
            )}
          </div>

        </div>
      )}
    </nav>
  );
};

export default Navbar;
