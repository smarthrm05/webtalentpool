import React from 'react';

const companies = ['ASTRA', 'BCA', 'Shopee', 'tokopedia', 'Indofood', 'MAYORA', 'Telkom', 'Unilever', 'gojek', 'DANONE', 'BRI', 'Mandiri'];

const TrustedCompanies: React.FC = () => {
  return (
    <section className="bg-white py-12 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <p className="text-center text-sm text-gray-500 mb-8">Dipercaya oleh 500+ perusahaan terkemuka</p>
        <div className="relative overflow-hidden">
          <div className="flex gap-12 animate-marquee whitespace-nowrap items-center">
            {[...companies, ...companies].map((c, i) => (
              <div key={i} className="text-2xl font-bold text-gray-400 hover:text-[#0A2A88] transition tracking-tight" style={{ fontStyle: i % 3 === 0 ? 'italic' : 'normal' }}>
                {c}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedCompanies;
