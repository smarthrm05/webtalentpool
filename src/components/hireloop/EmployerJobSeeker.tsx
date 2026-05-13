import React from 'react';

const JOBSEEKER_IMG =
  'https://d64gsuwffb70l.cloudfront.net/6a02acd3d7eb0ab62435b27f_1778560438931_98be8a48.jpg';

const EmployerJobSeeker: React.FC = () => {
  return (
    <section className="bg-[#000926] py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-6">
        
        {/* Talent Pool banner */}
        <div className="bg-gradient-to-r from-[#001340] to-[#0A2A88] border border-white/10 rounded-3xl p-8 flex flex-col md:flex-row items-center gap-6">
          <div className="flex -space-x-3">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="w-12 h-12 rounded-full border-2 border-[#001340] bg-gradient-to-br from-cyan-400 to-blue-600"
              />
            ))}
          </div>

          <div className="flex-1 text-center md:text-left">
            <h3 className="text-white text-xl md:text-2xl font-bold">
              Belum menemukan pekerjaan yang cocok?
            </h3>

            <p className="text-[#00D4FF] font-medium mt-1">
              Gabung Talent Pool sekarang!
            </p>

            <p className="text-gray-300 text-sm mt-2">
              Lengkapi profil Anda dan biarkan perusahaan menemukan Anda.
              Kami akan merekomendasikan peluang terbaik sesuai keahlian Anda.
            </p>
          </div>

          <button
            onClick={() => alert('Gabung Talent Pool')}
            className="px-6 py-3 bg-white text-[#000926] rounded-xl font-medium hover:bg-[#00D4FF] transition flex items-center gap-2 whitespace-nowrap"
          >
            Gabung Talent Pool Sekarang

            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Dual cards */}
        <div className="grid lg:grid-cols-2 gap-6">

          {/* Employer */}
          <div className="bg-gradient-to-br from-[#001340] to-[#000926] border border-white/10 rounded-3xl p-7 lg:p-8 relative overflow-hidden">
            
            <span className="text-[#00D4FF] text-xs font-semibold tracking-widest uppercase">
              Untuk Perusahaan
            </span>

            <h3 className="mt-3 text-[34px] leading-[1.15] font-bold text-white">
              Rekrut Lebih Cepat,
              <br />
              Temukan Talenta Terbaik
            </h3>

            <p className="mt-4 text-gray-300 text-[15px] leading-relaxed max-w-[560px]">
              Kelola seluruh proses rekrutmen dalam satu platform. Dari
              sourcing kandidat hingga onboarding.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                'Talent Pool Berkualitas & Terverifikasi',
                'AI Matching & Screening Otomatis',
                'Recruitment Pipeline Terstruktur',
                'Laporan & Analitik Real-time',
              ].map((f) => (
                <li
                  key={f}
                  className="flex items-center gap-3 text-white text-[15px]"
                >
                  <div className="w-6 h-6 rounded-full bg-[#00D4FF] flex items-center justify-center flex-shrink-0">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#000926"
                      strokeWidth="3"
                    >
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  </div>

                  {f}
                </li>
              ))}
            </ul>

            {/* Mini dashboard */}
            <div className="mt-7 bg-[#000926]/60 border border-white/10 rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-sm text-gray-400">
                    Talent Kandidat
                  </div>

                  <div className="text-[42px] font-bold text-white leading-none mt-1">
                    1,248{' '}
                    <span className="text-sm text-green-400 align-middle">
                      +23%
                    </span>
                  </div>
                </div>

                <div className="relative w-24 h-24">
                  <svg
                    viewBox="0 0 36 36"
                    className="w-full h-full -rotate-90"
                  >
                    <circle
                      cx="18"
                      cy="18"
                      r="14"
                      fill="none"
                      stroke="#1a3578"
                      strokeWidth="4"
                    />

                    <circle
                      cx="18"
                      cy="18"
                      r="14"
                      fill="none"
                      stroke="#00D4FF"
                      strokeWidth="4"
                      strokeDasharray="60 88"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>

              <div className="flex items-center gap-3 text-sm text-gray-400">
                <div className="w-8 h-8 rounded-full bg-[#00D4FF]/20 flex items-center justify-center">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#00D4FF"
                    strokeWidth="2"
                  >
                    <path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>

                Hiring Faster

                <span className="text-[#00D4FF] font-bold">
                  60% Lebih Cepat
                </span>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                onClick={() => alert('Mulai Rekrutmen')}
                className="px-6 py-3 bg-[#00D4FF] text-[#000926] rounded-xl text-sm font-medium hover:bg-cyan-300 transition"
              >
                Mulai Rekrutmen
              </button>

              <button
                onClick={() => alert('Jadwalkan Demo')}
                className="px-6 py-3 border border-white/20 text-white rounded-xl text-sm hover:bg-white/10 transition flex items-center gap-2"
              >
                Jadwalkan Demo

                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Job Seeker */}
          <div className="bg-gradient-to-br from-[#001340] to-[#000926] border border-white/10 rounded-3xl relative overflow-hidden min-h-[720px]">

            {/* CONTENT */}
            <div className="relative z-10 p-7 lg:p-8 max-w-[58%]">
              
              <span className="text-[#00D4FF] text-xs font-semibold tracking-widest uppercase">
                Untuk Talenta
              </span>

              {/* FIX TITLE AGAR 2 BARIS */}
              <h3 className="mt-3 text-[32px] leading-[1.15] font-bold text-white">
                Temukan Pekerjaan
                <br />
                Impian, Bangun Karier Anda
              </h3>

              <p className="mt-4 text-gray-300 text-[15px] leading-relaxed">
                Temukan peluang terbaik sesuai keahlian Anda. Lamar mudah dan
                pantau proses secara real-time.
              </p>

              <ul className="mt-6 space-y-3">
                {[
                  'Ribuan lowongan dari berbagai industri',
                  'Proses lamaran mudah & cepat',
                  'Tracking lamaran real-time',
                  'Bangun profil profesional Anda',
                ].map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-3 text-white text-[15px]"
                  >
                    <div className="w-6 h-6 rounded-full bg-[#00D4FF] flex items-center justify-center flex-shrink-0">
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#000926"
                        strokeWidth="3"
                      >
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                    </div>

                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  onClick={() => alert('Cari Lowongan')}
                  className="px-6 py-3 bg-[#00D4FF] text-[#000926] rounded-xl text-sm font-medium hover:bg-cyan-300 transition"
                >
                  Cari Lowongan
                </button>

                <button
                  onClick={() => alert('Gabung Talent Pool')}
                  className="px-6 py-3 border border-white/20 text-white rounded-xl text-sm hover:bg-white/10 transition"
                >
                  Gabung Talent Pool
                </button>
              </div>
            </div>

            {/* IMAGE FIX */}
            <div className="absolute top-0 right-0 h-full w-[42%] hidden md:block">
              <img
                src={JOBSEEKER_IMG}
                alt="Job seeker"
                className="h-full w-full object-cover object-center"
              />
            </div>

            {/* FLOATING CARD */}
            <div className="absolute bottom-6 right-6 bg-white rounded-2xl p-4 shadow-2xl z-20 hidden md:block">
              <div className="text-[11px] text-gray-500">
                Application Progress
              </div>

              <div className="text-[16px] font-bold text-[#000926] mt-1">
                Interview
              </div>

              <div className="flex items-center gap-1 mt-3">
                {[1, 1, 1, 0].map((v, i) => (
                  <div
                    key={i}
                    className={`h-1.5 w-8 rounded-full ${
                      v ? 'bg-[#00D4FF]' : 'bg-gray-200'
                    }`}
                  />
                ))}

                <span className="text-sm font-bold text-[#00D4FF] ml-2">
                  75%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EmployerJobSeeker;