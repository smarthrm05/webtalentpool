import React from 'react';

const TEST1 =
  'https://d64gsuwffb70l.cloudfront.net/6a02acd3d7eb0ab62435b27f_1778560379562_07de6587.png';

const TEST2 =
  'https://d64gsuwffb70l.cloudfront.net/6a02acd3d7eb0ab62435b27f_1778560380542_94e6a01d.png';

const TEST3 =
  'https://d64gsuwffb70l.cloudfront.net/6a02acd3d7eb0ab62435b27f_1778560379141_ee4a6c04.jpg';

const items = [
  {
    quote:
      'Proses rekrutmen jadi jauh lebih cepat dan terstruktur. Kandidat yang kami dapatkan lebih sesuai dengan kebutuhan.',
    name: 'Dewi Lestari',
    role: 'HR Manager, Astra International',
    img: TEST1,
  },
  {
    quote:
      'Fitur talent pool dan AI matching dari HireLoop membuat proses rekrutmen jauh lebih mudah dan terukur.',
    name: 'Ricky Pratama',
    role: 'Talent Acquisition, Shopee Indonesia',
    img: TEST2,
  },
  {
    quote:
      'Sebagai pencari kerja, saya bisa melamar ke banyak posisi dan selalu update di setiap tahap prosesnya.',
    name: 'Siti Aisyah',
    role: 'UI/UX Designer',
    img: TEST3,
  },
];

const Testimonials: React.FC = () => {
  return (
    <section className="bg-white py-24">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        
        {/* HEADER */}
        <div className="text-center mb-20">
          <span className="text-[#2146D0] text-[12px] font-semibold tracking-[0.38em] uppercase">
            TESTIMONI
          </span>
          
          <h2 className="mt-4 text-5xl lg:text-[64px] font-bold text-[#0A0F29] leading-tight">
            Apa Kata Mereka?
          </h2>
        </div>

        {/* TESTIMONI CARDS */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {items.map((t, index) => (
            <div
              key={index}
              className="bg-white rounded-[32px] p-10 lg:p-12 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              {/* QUOTE ICON */}
              <svg
                width="48"
                height="48"
                viewBox="0 0 48 48"
                fill="none"
                className="mb-8"
              >
                <path
                  d="M20.5 14C15.8056 14 12 17.8056 12 22.5V28.5C12 33.1944 15.8056 37 20.5 37H24.5V33H20.5C18.0147 33 16 30.9853 16 28.5V22.5C16 20.0147 18.0147 18 20.5 18H24.5V14H20.5ZM31.5 14C26.8056 14 23 17.8056 23 22.5V28.5C23 33.1944 26.8056 37 31.5 37H35.5V33H31.5C29.0147 33 27 30.9853 27 28.5V22.5C27 20.0147 29.0147 18 31.5 18H35.5V14H31.5Z"
                  fill="#B8C3E4"
                />
              </svg>

              {/* QUOTE TEXT */}
              <p className="text-[#1E293B] text-lg lg:text-xl leading-relaxed mb-10 min-h-[120px]">
                {t.quote}
              </p>

              {/* PROFILE */}
              <div className="flex items-center gap-4">
                <img
                  src={t.img}
                  alt={t.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                
                <div>
                  <h3 className="text-[#0A0F29] text-lg font-semibold leading-tight">
                    {t.name}
                  </h3>
                  <p className="text-[#64748B] text-sm mt-1 leading-tight">
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;