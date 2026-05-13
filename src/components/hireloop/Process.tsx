import React from "react";
import {
  UserPlus,
  Search,
  CalendarDays,
  House,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    n: 1,
    title: "Daftar & Lengkapi Profil",
    desc: "Buat akun dan lengkapi profil atau informasi perusahaan Anda.",
    icon: UserPlus,
  },
  {
    n: 2,
    title: "Temukan Kandidat / Lowongan",
    desc: "Cari kandidat terbaik atau jelajahi lowongan yang sesuai untuk Anda.",
    icon: Search,
  },
  {
    n: 3,
    title: "Seleksi & Interview",
    desc: "Jalankan proses seleksi dan interview dengan mudah di platform.",
    icon: CalendarDays,
  },
  {
    n: 4,
    title: "Hiring & Onboarding",
    desc: "Kelola penawaran kerja, kontrak, hingga onboarding karyawan baru.",
    icon: House,
  },
];

const Process: React.FC = () => {
  return (
    <section
      id="fitur"
      className="relative overflow-hidden bg-[#000B44] pt-20 pb-40"
    >
      {/* GRID BG */}
      <div
        className="
          absolute inset-0 opacity-[0.05]
          [background-image:linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
          [background-size:56px_56px]
        "
      />

      {/* MAIN CENTER GLOW */}
      <div className="absolute left-1/2 top-1/2 h-[700px] w-[1200px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[180px]" />

      {/* TOP GLOW */}
      <div className="absolute left-1/2 top-0 h-[300px] w-[900px] -translate-x-1/2 rounded-full bg-blue-500/20 blur-[140px]" />

      {/* EXTRA SIDE GLOW */}
      <div className="absolute right-[-100px] top-1/2 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-cyan-400/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1600px] px-8 lg:px-16">
        {/* HEADER */}
        <div className="mb-20 text-center">
          <span className="text-[9px] font-semibold uppercase tracking-[0.35em] text-cyan-400">
            Cara Kerja
          </span>

          <h2 className="mx-auto mt-3 max-w-5xl text-2xl font-bold leading-tight text-white md:text-[42px]">
            Proses Mudah dalam{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              4 Langkah
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-400 md:text-base">
            Empat langkah elegan dari pendaftaran hingga onboarding.
          </p>
        </div>

        {/* PROCESS */}
        <div className="relative">
         {/* FULL CONNECTOR LINE */}
<div className="absolute left-0 right-0 top-8 hidden md:block">
  <div className="relative mx-auto h-[2px] w-[82%] bg-cyan-400/35">

    {/* PANAH 1 */}
    <div className="absolute left-[16.6%] top-1/2 -translate-x-1/2 -translate-y-1/2">
      <ArrowRight className="h-4 w-4 text-cyan-300" />
    </div>

    {/* PANAH 2 */}
    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
      <ArrowRight className="h-4 w-4 text-cyan-300" />
    </div>

    {/* PANAH 3 */}
    <div className="absolute left-[83.3%] top-1/2 -translate-x-1/2 -translate-y-1/2">
      <ArrowRight className="h-4 w-4 text-cyan-300" />
    </div>
  </div>
</div>
          {/* STEPS */}
          <div className="relative grid gap-12 md:grid-cols-4">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div key={step.n} className="relative text-center">
                  {/* ICON */}
                  <div
                    className="
                      relative mx-auto
                      flex h-16 w-16
                      items-center justify-center
                      rounded-2xl
                      border border-cyan-400/25
                      bg-gradient-to-b
                      from-[#0A2A88]
                      to-[#03144F]
                      shadow-[0_0_40px_rgba(0,212,255,0.18)]
                    "
                  >
                    {/* INNER GLOW */}
                    <div className="absolute inset-0 rounded-2xl bg-cyan-400/10 blur-xl" />

                    <Icon className="relative z-10 h-6 w-6 text-cyan-300" />

                    {/* NUMBER */}
                    <div
                      className="
                        absolute -right-1 -top-1
                        flex h-7 w-7 items-center justify-center
                        rounded-full
                        bg-cyan-300
                        text-[10px] font-bold
                        text-[#00113D]
                        shadow-[0_0_20px_rgba(34,211,238,0.8)]
                      "
                    >
                      {step.n}
                    </div>
                  </div>

                  {/* TEXT AREA */}
                  <div className="mx-auto mt-6 max-w-[280px]">
                    <h3 className="text-sm font-semibold leading-tight text-white">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-[12px] leading-relaxed text-slate-400">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;