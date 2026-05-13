import React from "react";
import {
  Search,
  Bell,
  Smartphone,
  ShieldCheck,
  Apple,
  Play,
} from "lucide-react";

/* GANTI DENGAN IMAGE LOCAL */
import PHONE_IMG from "../../assets/mobile-app.png";

const features = [
  {
    title: "Lamar & Lacak",
    desc: "Proses lamaran real-time",
    icon: Search,
  },
  {
    title: "Notifikasi Real-time",
    desc: "Update setiap tahapan proses",
    icon: Bell,
  },
  {
    title: "Interview Terjadwal",
    desc: "Atur jadwal interview lebih mudah",
    icon: Smartphone,
  },
  {
    title: "Dokumen Aman",
    desc: "Data Anda terlindungi",
    icon: ShieldCheck,
  },
];

const MobileApp: React.FC = () => {
  return (
    <section className="overflow-hidden bg-[#F7F9FC] py-16">
      <div className="mx-auto max-w-[1180px] px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_540px]">

          {/* LEFT CONTENT */}
          <div className="max-w-[540px]">

            {/* LABEL */}
            <span className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#1D4ED8]">
              Mobile App
            </span>

            {/* TITLE */}
            <h2 className="mt-4 text-[40px] font-bold leading-[1.08] tracking-[-0.04em] text-[#000B3D] lg:text-[46px]">
              Akses HireLoop
              <br />
              di Mana Saja
            </h2>

            {/* DESCRIPTION */}
            <p className="mt-6 max-w-[520px] text-[16px] leading-[1.9] text-slate-500">
              Kelola proses rekrutmen dan pencarian kerja langsung dari
              aplikasi mobile — kapan saja, di mana saja.
            </p>

            {/* BUTTONS */}
            <div className="mt-8 flex flex-wrap gap-4">

              {/* APP STORE */}
              <button
                className="
                  flex items-center gap-3
                  rounded-full
                  bg-[#000B3D]
                  px-6 py-3.5
                  text-white
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:bg-[#02145E]
                "
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20">
                  <Apple className="h-5 w-5" />
                </div>

                <div className="text-left leading-none">
                  <div className="text-[11px] text-white/70">
                    Download on the
                  </div>

                  <div className="mt-1 text-[16px] font-semibold">
                    App Store
                  </div>
                </div>
              </button>

              {/* GOOGLE PLAY */}
              <button
                className="
                  flex items-center gap-3
                  rounded-full
                  bg-[#000B3D]
                  px-6 py-3.5
                  text-white
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:bg-[#02145E]
                "
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20">
                  <Play className="ml-0.5 h-4 w-4 fill-white" />
                </div>

                <div className="text-left leading-none">
                  <div className="text-[11px] text-white/70">
                    Get it on
                  </div>

                  <div className="mt-1 text-[16px] font-semibold">
                    Google Play
                  </div>
                </div>
              </button>
            </div>

            {/* FEATURES */}
            <div className="mt-12 grid gap-x-10 gap-y-7 sm:grid-cols-2">
              {features.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3"
                  >
                    {/* ICON */}
                    <div
                      className="
                        flex h-[54px] w-[54px]
                        shrink-0 items-center justify-center
                        rounded-full
                        bg-[#EEF2F7]
                      "
                    >
                      <Icon className="h-5 w-5 text-[#1D4ED8]" />
                    </div>

                    {/* TEXT */}
                    <div className="min-w-0">
                      <h4 className="text-[17px] font-semibold leading-none text-[#000B3D]">
                        {item.title}
                      </h4>

                      <p className="mt-2 whitespace-nowrap text-[15px] text-slate-500">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative flex justify-center lg:justify-end">

            {/* FLOATING IMAGE */}
            <div className="animate-float">
              <img
                src={PHONE_IMG}
                alt="HireLoop Mobile App"
                className="
                  w-full
                  max-w-[620px]
                  object-contain
                  drop-shadow-[0_30px_60px_rgba(0,0,0,0.14)]
                "
              />
            </div>
          </div>
        </div>
      </div>

      {/* FLOAT ANIMATION */}
      <style>
        {`
          @keyframes float {
            0% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-14px);
            }
            100% {
              transform: translateY(0px);
            }
          }

          .animate-float {
            animation: float 5s ease-in-out infinite;
          }
        `}
      </style>
    </section>
  );
};

export default MobileApp;