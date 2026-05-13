import React, { useEffect, useRef, useState } from 'react';

const filters = [
  'Semua',
  'Full Time',
  'Hybrid',
  'Remote',
  'Produksi',
  'IT & Tech',
  'Fresh Tech',
  'Fresh Graduate',
  'Jakarta',
  'Bekasi',
];

const jobs = [
  {
    company: 'Shopee Indonesia',
    role: 'Data Analyst',
    location: 'Jakarta, Indonesia',
    type: ['Full-time', 'On-site'],
    match: 90,
    time: '2 jam yang lalu',
    color: 'from-orange-500 to-red-500',
    initial: 'S',
  },
  {
    company: 'Tokopedia',
    role: 'UI/UX Designer',
    location: 'Jakarta, Indonesia',
    type: ['Full-time', 'Hybrid'],
    match: 95,
    time: '5 jam yang lalu',
    color: 'from-green-500 to-emerald-600',
    initial: 'T',
    highlight: true,
  },
  {
    company: 'Unilever Indonesia',
    role: 'HR Generalist',
    location: 'Jakarta, Indonesia',
    type: ['Full-time', 'On-site'],
    match: 82,
    time: '1 hari yang lalu',
    color: 'from-blue-600 to-indigo-600',
    initial: 'U',
  },
  {
    company: 'PT Astra International',
    role: 'Production Operator',
    location: 'Cikarang, Jawa Barat',
    type: ['Full-time', 'On-site'],
    match: 88,
    time: '2 hari yang lalu',
    color: 'from-red-600 to-rose-600',
    initial: 'A',
  },
  {
    company: 'J&T Express',
    role: 'Logistics Staff',
    location: 'Logistics, Indonesia',
    type: ['Full-time', 'On-site'],
    match: 76,
    time: '2 hari yang lalu',
    color: 'from-red-500 to-orange-500',
    initial: 'J',
  },
  {
    company: 'Gojek',
    role: 'Backend Engineer',
    location: 'Jakarta, Indonesia',
    type: ['Full-time', 'Remote'],
    match: 93,
    time: '3 jam yang lalu',
    color: 'from-emerald-600 to-teal-600',
    initial: 'G',
  },
  {
    company: 'BCA',
    role: 'Finance Analyst',
    location: 'Jakarta, Indonesia',
    type: ['Full-time', 'On-site'],
    match: 85,
    time: '1 hari yang lalu',
    color: 'from-blue-700 to-blue-900',
    initial: 'B',
  },
  {
    company: 'Indofood',
    role: 'Marketing Manager',
    location: 'Jakarta, Indonesia',
    type: ['Full-time', 'Hybrid'],
    match: 80,
    time: '3 hari yang lalu',
    color: 'from-yellow-500 to-orange-600',
    initial: 'I',
  },
];

const JobListings: React.FC = () => {
  const [active, setActive] = useState('Semua');
  const [page, setPage] = useState(0);

  const scrollRef = useRef<HTMLDivElement>(null);

  const CARD_WIDTH = 304;

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;

    const amount = dir === 'right' ? CARD_WIDTH : -CARD_WIDTH;

    scrollRef.current.scrollBy({
      left: amount,
      behavior: 'smooth',
    });
  };

  /* AUTO CAROUSEL */
  useEffect(() => {
    const container = scrollRef.current;

    if (!container) return;

    const interval = setInterval(() => {
      const maxScroll =
        container.scrollWidth - container.clientWidth;

      if (container.scrollLeft >= maxScroll - 20) {
        container.scrollTo({
          left: 0,
          behavior: 'smooth',
        });

        setPage(0);
      } else {
        container.scrollBy({
          left: CARD_WIDTH,
          behavior: 'smooth',
        });

        setPage((prev) => (prev >= 2 ? 0 : prev + 1));
      }
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="jobs"
      className="bg-[#000926] pt-24 pb-20"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        {/* WRAPPER */}
        <div
          className="
            relative overflow-hidden rounded-[34px]
            border border-white/10
            bg-gradient-to-br from-[#001340] to-[#000926]
            p-7 lg:p-9
          "
        >
          {/* GLOW */}
          <div
            className="
              pointer-events-none absolute left-1/2 top-0
              h-[360px] w-[720px]
              -translate-x-1/2
              rounded-full
              bg-cyan-500/10
              blur-[140px]
            "
          />

          {/* HEADER */}
          <div className="relative flex flex-wrap items-center justify-between gap-4">
            <span
              className="
                text-[11px] font-semibold uppercase
                tracking-[0.28em] text-[#00D4FF]
              "
            >
              Lowongan Terbaru
            </span>

            <button
              onClick={() =>
                alert('Lihat semua lowongan')
              }
              className="
                flex items-center gap-1
                text-sm text-[#00D4FF]
                hover:underline
              "
            >
              Lihat 5400+ Lowongan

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

          {/* FILTERS */}
          <div className="relative mt-6 flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`
                  rounded-full border px-4 py-1.5
                  text-[12px] transition-all
                  ${
                    active === f
                      ? 'border-[#00D4FF] bg-[#00D4FF] text-[#000926]'
                      : 'border-white/10 bg-white/5 text-gray-300 hover:border-white/30'
                  }
                `}
              >
                {f}
              </button>
            ))}
          </div>

          {/* CARDS */}
          <div className="relative mt-12">
            {/* LEFT */}
            <button
              onClick={() => scroll('left')}
              className="
                absolute -left-3 top-1/2 z-20
                flex h-10 w-10 -translate-y-1/2
                items-center justify-center
                rounded-full bg-white
                shadow-xl transition
                hover:scale-110
              "
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#000926"
                strokeWidth="2"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            {/* RIGHT */}
            <button
              onClick={() => scroll('right')}
              className="
                absolute -right-3 top-1/2 z-20
                flex h-10 w-10 -translate-y-1/2
                items-center justify-center
                rounded-full bg-white
                shadow-xl transition
                hover:scale-110
              "
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#000926"
                strokeWidth="2"
              >
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>

            {/* SCROLL */}
            <div
              ref={scrollRef}
              className="
                flex snap-x snap-mandatory gap-4
                overflow-x-auto pb-3
                scrollbar-hide
              "
              style={{
                scrollbarWidth: 'none',
              }}
            >
              {jobs.map((j, i) => (
                <div
                  key={i}
                  className={`
                    min-h-[240px]
                    w-[290px] flex-shrink-0 snap-start
                    rounded-[24px] p-5 transition-all duration-300
                    hover:-translate-y-1
                    ${
                      j.highlight
                        ? 'border border-[#00D4FF]/40 bg-gradient-to-b from-[#0A2A88] to-[#001B5E] text-white'
                        : 'bg-white text-[#000926]'
                    }
                  `}
                >
                  {/* TOP */}
                  <div className="mb-4 flex items-start justify-between">
                    <div
                      className={`
                        flex h-11 w-11 items-center justify-center
                        rounded-xl bg-gradient-to-br ${j.color}
                        text-sm font-bold text-white
                      `}
                    >
                      {j.initial}
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        alert('Disimpan');
                      }}
                      className={`
                        ${
                          j.highlight
                            ? 'text-white'
                            : 'text-gray-400'
                        }
                        hover:text-[#00D4FF]
                      `}
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
                      </svg>
                    </button>
                  </div>

                  {/* COMPANY */}
                  <div
                    className={`text-[12px] ${
                      j.highlight
                        ? 'text-cyan-200'
                        : 'text-gray-500'
                    }`}
                  >
                    {j.company}
                  </div>

                  {/* ROLE */}
                  <h3
                    className={`
                      mt-1 text-[20px] font-bold leading-tight
                      ${
                        j.highlight
                          ? 'text-white'
                          : 'text-[#000926]'
                      }
                    `}
                  >
                    {j.role}
                  </h3>

                  {/* LOCATION */}
                  <p
                    className={`
                      mt-1 text-[13px]
                      ${
                        j.highlight
                          ? 'text-gray-300'
                          : 'text-gray-500'
                      }
                    `}
                  >
                    {j.location}
                  </p>

                  {/* TYPE */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {j.type.map((t) => (
                      <span
                        key={t}
                        className={`
                          rounded-md px-2 py-1 text-[10px]
                          ${
                            j.highlight
                              ? 'bg-white/10 text-white'
                              : 'bg-gray-100 text-gray-700'
                          }
                        `}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* FOOTER */}
                  <div className="mt-5 flex items-center justify-between">
                    <span
                      className={`text-[12px] ${
                        j.highlight
                          ? 'text-gray-300'
                          : 'text-gray-500'
                      }`}
                    >
                      {j.time}
                    </span>

                    <span
                      className={`
                        rounded-md px-2 py-1
                        text-[11px] font-semibold
                        ${
                          j.highlight
                            ? 'bg-[#00D4FF] text-[#000926]'
                            : 'bg-green-100 text-green-700'
                        }
                      `}
                    >
                      {j.match}% Match
                    </span>
                  </div>

                  {/* BUTTON */}
                  {j.highlight && (
                    <button
                      onClick={() =>
                        alert(`Lamar ${j.role}`)
                      }
                      className="
                        mt-5 flex w-full items-center justify-center gap-2
                        rounded-xl bg-[#00D4FF]
                        py-2.5 text-sm font-medium
                        text-[#000926]
                        transition hover:bg-cyan-300
                      "
                    >
                      Cocok dengan profilmu

                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <path d="M5 12h14M13 5l7 7-7 7" />
                      </svg>
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* DOTS */}
            <div className="mt-6 flex justify-center gap-2">
              {[0, 1, 2].map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`
                    h-1.5 rounded-full transition-all
                    ${
                      page === p
                        ? 'w-6 bg-[#00D4FF]'
                        : 'w-1.5 bg-white/30'
                    }
                  `}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JobListings;