import React from "react";
import {
  Factory,
  Cpu,
  ShoppingBag,
  Truck,
  HeartPulse,
  Landmark,
  UtensilsCrossed,
  Megaphone,
} from "lucide-react";

const industries = [
  {
    name: "Manufacturing",
    desc: "Operator, supervisor, teknisi",
    color: "from-sky-400 to-cyan-500",
    icon: Factory,
  },
  {
    name: "IT & Technology",
    desc: "Engineer, designer, data",
    color: "from-violet-500 to-indigo-500",
    icon: Cpu,
  },
  {
    name: "Retail & E-Commerce",
    desc: "Sales, merchandiser, store",
    color: "from-pink-500 to-rose-500",
    icon: ShoppingBag,
  },
  {
    name: "Logistics & Supply",
    desc: "Driver, warehouse, planner",
    color: "from-orange-400 to-amber-500",
    icon: Truck,
  },
  {
    name: "Healthcare & Pharma",
    desc: "Perawat, apoteker, medis",
    color: "from-rose-500 to-pink-500",
    icon: HeartPulse,
  },
  {
    name: "Finance & Banking",
    desc: "Analyst, teller, auditor",
    color: "from-emerald-400 to-teal-500",
    icon: Landmark,
  },
  {
    name: "Hospitality & F&B",
    desc: "Chef, FOH, manager",
    color: "from-amber-400 to-orange-500",
    icon: UtensilsCrossed,
  },
  {
    name: "Marketing & Creative",
    desc: "Designer, content, brand",
    color: "from-fuchsia-500 to-purple-500",
    icon: Megaphone,
  },
];

const stats = [
  { value: "12+", label: "Industri" },
  { value: "500+", label: "Perusahaan" },
  { value: "10K+", label: "Talenta" },
];

const Industries: React.FC = () => {
  return (
    <section
      id="solusi"
      className="overflow-hidden bg-[#F7F9FC] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1180px] px-5 lg:px-8">

        {/* MAIN GRID */}
        <div className="grid items-start gap-10 lg:grid-cols-[430px_1fr]">

          {/* LEFT CONTENT */}
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.30em] text-[#1D4ED8]">
              Solusi Industri
            </span>

            <h2 className="mt-4 text-[34px] font-bold leading-[1.08] tracking-[-0.04em] text-[#000B3D] sm:text-[40px] lg:text-[42px]">
              Recruitment Solutions
              <br />
              for Every Industry
            </h2>

            <p className="mt-5 max-w-[340px] text-[15px] leading-[1.8] text-slate-500">
              Solusi rekrutmen fleksibel yang dapat disesuaikan
              dengan kebutuhan setiap sektor industri.
            </p>

            {/* STATS */}
            <div className="mt-8 flex flex-wrap gap-3">
              {stats.map((item) => (
                <div
                  key={item.label}
                  className="
                    min-w-[115px]
                    rounded-[22px]
                    border border-[#DCE3EE]
                    bg-[#EEF2F7]
                    px-5 py-4
                  "
                >
                  <div className="text-[24px] font-bold leading-none text-[#000B3D]">
                    {item.value}
                  </div>

                  <div className="mt-2 text-[13px] text-slate-500">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT GRID */}
          <div className="grid gap-4 md:grid-cols-2">
            {industries.map((ind) => {
              const Icon = ind.icon;

              return (
                <button
                  key={ind.name}
                  className="
                    group
                    flex items-center gap-4
                    rounded-[26px]
                    border border-[#DCE3EE]
                    bg-white
                    px-5 py-5
                    text-left
                    transition-all duration-300
                    hover:-translate-y-1
                    hover:border-cyan-200
                    hover:shadow-[0_10px_25px_rgba(15,23,42,0.05)]
                  "
                >
                  {/* ICON */}
                  <div
                    className={`
                      flex h-[58px] w-[58px]
                      shrink-0 items-center justify-center
                      rounded-full
                      bg-gradient-to-br ${ind.color}
                      shadow-[0_8px_18px_rgba(0,0,0,0.08)]
                    `}
                  >
                    <Icon className="h-5 w-5 text-white" />
                  </div>

                  {/* TEXT */}
                  <div className="flex-1 min-w-0">
                    <h3
                      className="
                        whitespace-nowrap
                        text-[15px]
                        font-semibold
                        text-[#000B3D]
                        lg:text-[16px]
                      "
                    >
                      {ind.name}
                    </h3>

                    <p
                      className="
                        mt-1
                        whitespace-nowrap
                        text-[13px]
                        text-slate-500
                        lg:text-[14px]
                      "
                    >
                      {ind.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Industries;