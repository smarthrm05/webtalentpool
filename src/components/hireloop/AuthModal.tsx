import React, { useState, useEffect } from 'react';
import { useAuth, UserRole } from '@/contexts/AuthContext';

const AuthModal: React.FC = () => {
  const { authModalOpen, closeAuthModal, openAuthModal, signIn, signUp, loading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState<UserRole>('talent');
  const [error, setError] = useState<string | null>(null);
  const [showPwd, setShowPwd] = useState(false);

  const isSignup = authModalOpen === 'signup';
  const isOpen = authModalOpen !== null;

  useEffect(() => {
    if (isOpen) {
      setError(null);
    } else {
      // reset on close
      setEmail(''); setPassword(''); setConfirmPassword(''); setFullName(''); setRole('talent'); setShowPwd(false);
    }
  }, [isOpen, authModalOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeAuthModal(); };
    if (isOpen) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, closeAuthModal]);

  if (!isOpen) return null;

  const validateEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!validateEmail(email)) { setError('Format email tidak valid'); return; }
    if (password.length < 6) { setError('Password minimal 6 karakter'); return; }

    if (isSignup) {
      if (!fullName.trim()) { setError('Nama lengkap wajib diisi'); return; }
      if (password !== confirmPassword) { setError('Konfirmasi password tidak cocok'); return; }
      const res = await signUp({ email, password, fullName: fullName.trim(), role });
      if (!res.ok) setError(res.error || 'Gagal mendaftar');
      else closeAuthModal();
    } else {
      const res = await signIn({ email, password });
      if (!res.ok) setError(res.error || 'Gagal masuk');
      else closeAuthModal();
    }
  };


  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={closeAuthModal}>
      <div className="relative w-full max-w-md bg-gradient-to-b from-[#001340] to-[#000926] border border-white/10 rounded-3xl p-7 shadow-2xl shadow-cyan-500/10" onClick={(e) => e.stopPropagation()}>
        <button onClick={closeAuthModal} className="absolute top-4 right-4 text-gray-400 hover:text-white transition" aria-label="Close">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 6l12 12M6 18L18 6" /></svg>
        </button>

        <div className="flex items-center gap-2 mb-1">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#0A2A88] to-[#00D4FF] flex items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M4 12a8 8 0 0116 0M20 12a8 8 0 01-16 0" /><circle cx="12" cy="12" r="3" fill="white" /></svg>
          </div>
          <span className="text-white font-bold text-lg">Hire<span className="text-[#00D4FF]">Loop</span></span>
        </div>

        <h2 className="mt-3 text-2xl font-bold text-white">{isSignup ? 'Daftar Gratis' : 'Selamat Datang Kembali'}</h2>
        <p className="text-sm text-gray-400 mt-1">{isSignup ? 'Buat akun untuk memulai perjalanan Anda' : 'Masuk untuk melanjutkan ke dashboard'}</p>

        {error && (
          <div className="mt-4 px-3 py-2 bg-red-500/10 border border-red-500/30 rounded-lg text-red-300 text-sm flex items-start gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mt-0.5 flex-shrink-0"><circle cx="12" cy="12" r="10" /><path d="M12 8v4M12 16h.01" /></svg>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {isSignup && (
            <>
              <div>
                <label className="text-xs font-medium text-gray-300 mb-1.5 block">Saya adalah</label>
                <div className="grid grid-cols-2 gap-2">
                  {(['talent', 'perusahaan'] as UserRole[]).map((r) => (
                    <button type="button" key={r} onClick={() => setRole(r)}
                      className={`px-3 py-2.5 rounded-xl border text-sm font-medium transition ${role === r ? 'bg-[#00D4FF]/15 border-[#00D4FF] text-white' : 'bg-white/5 border-white/10 text-gray-300 hover:border-white/30'}`}>
                      <div className="flex items-center justify-center gap-2">
                        {r === 'talent' ? (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8z" /></svg>
                        ) : (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0H5m14 0h2M5 21H3m4-14h2m-2 4h2m-2 4h2m4-8h2m-2 4h2m-2 4h2" /></svg>
                        )}
                        {r === 'talent' ? 'Talenta' : 'Perusahaan'}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-gray-300 mb-1.5 block">Nama Lengkap</label>
                <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} required
                  placeholder={role === 'talent' ? 'Budi Santoso' : 'PT Contoh Indonesia'}
                  className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-[#00D4FF] focus:bg-white/10 transition" />
              </div>
            </>
          )}

          <div>
            <label className="text-xs font-medium text-gray-300 mb-1.5 block">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
              placeholder="email@perusahaan.com"
              className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-[#00D4FF] focus:bg-white/10 transition" />
          </div>

          <div>
            <label className="text-xs font-medium text-gray-300 mb-1.5 block">Password</label>
            <div className="relative">
              <input type={showPwd ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6}
                placeholder="Min. 6 karakter"
                className="w-full px-4 py-2.5 pr-10 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-[#00D4FF] focus:bg-white/10 transition" />
              <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  {showPwd ? <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24M1 1l22 22" /> : <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></>}
                </svg>
              </button>
            </div>
          </div>

          {isSignup && (
            <div>
              <label className="text-xs font-medium text-gray-300 mb-1.5 block">Konfirmasi Password</label>
              <input type={showPwd ? 'text' : 'password'} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required
                placeholder="Ulangi password"
                className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-[#00D4FF] focus:bg-white/10 transition" />
            </div>
          )}

          <button type="submit" disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-[#0A2A88] to-[#00D4FF] text-white rounded-xl font-medium hover:shadow-xl hover:shadow-cyan-500/30 transition disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2">
            {loading ? (
              <>
                <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12a9 9 0 11-6.219-8.56" /></svg>
                Memproses...
              </>
            ) : (
              <>{isSignup ? 'Daftar Sekarang' : 'Masuk'}</>
            )}
          </button>
        </form>

        <div className="mt-5 text-center text-sm text-gray-400">
          {isSignup ? (
            <>Sudah punya akun?{' '}
              <button onClick={() => openAuthModal('signin')} className="text-[#00D4FF] hover:underline font-medium">Masuk</button>
            </>
          ) : (
            <>Belum punya akun?{' '}
              <button onClick={() => openAuthModal('signup')} className="text-[#00D4FF] hover:underline font-medium">Daftar Gratis</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
