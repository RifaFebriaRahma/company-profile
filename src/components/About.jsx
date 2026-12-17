import { useState } from "react";

export default function About({ onNavigate }) {
  const [cardTilts, setCardTilts] = useState({});
  const [sheens, setSheens] = useState({});
  const [activePillar, setActivePillar] = useState("ketelitian");

  const pillars = {
    ketelitian: {
      tag: "STANDAR KUALITAS",
      title: "Ketelitian pada Detail & Alur Pengguna",
      desc: "Setiap antarmuka dan alur navigasi dirancang agar konsisten, mudah dipahami, dan nyaman digunakan di berbagai perangkat.",
      statLabel: "Fokus Layanan",
      statValue: "Konsisten & Jelas",
      badgeStyle: "bg-sky-100 text-sky-950 border-sky-300",
    },
    struktur: {
      tag: "ARSITEKTUR & DATA",
      title: "Struktur Kode & Pengelolaan Data Rapi",
      desc: "Memisahkan komponen secara modular serta menyusun alur data dan dokumentasi yang jelas agar mudah dikembangkan.",
      statLabel: "Pemeliharaan",
      statValue: "Terstruktur",
      badgeStyle: "bg-teal-100 text-teal-950 border-teal-300",
    },
    kolaborasi: {
      tag: "PENDAMPINGAN",
      title: "Komunikasi Terbuka & Solutif",
      desc: "Menyesuaikan solusi dengan kebutuhan nyata tim atau usaha melalui komunikasi yang jelas di setiap tahap.",
      statLabel: "Pendekatan",
      statValue: "Adaptif",
      badgeStyle: "bg-violet-100 text-violet-950 border-violet-300",
    },
  };

  const values = [
    {
      badge: "01 • KETELITIAN",
      title: "Ketelitian & Kualitas",
      desc: "Memastikan setiap detail tampilan, alur navigasi, dan data tersaji secara konsisten.",
      iconBg: "from-sky-500 via-blue-600 to-indigo-600",
      badgeStyle: "bg-sky-100 text-sky-950 border-sky-300",
      cardStyle:
        "from-sky-100/95 via-white/90 to-indigo-100/90 border-sky-300/90",
      topAccent: "from-sky-500 via-blue-500 to-indigo-500",
      iconPath: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
    },
    {
      badge: "02 • KOMUNIKASI",
      title: "Komunikasi Jelas",
      desc: "Menjaga keterbukaan informasi dan dokumentasi agar setiap tahap berjalan selaras.",
      iconBg: "from-teal-500 via-emerald-500 to-cyan-600",
      badgeStyle: "bg-teal-100 text-teal-950 border-teal-300",
      cardStyle:
        "from-teal-100/90 via-white/90 to-cyan-100/90 border-teal-300/90",
      topAccent: "from-teal-500 via-emerald-500 to-cyan-500",
      iconPath: "M8 10h8m-8 4h5m7-2a9 9 0 11-18 0 9 9 0 0118 0z",
    },
    {
      badge: "03 • ADAPTIF",
      title: "Adaptif & Solutif",
      desc: "Menyesuaikan pendekatan teknis sesuai kebutuhan nyata pengguna dan perkembangan usaha.",
      iconBg: "from-violet-500 via-purple-600 to-fuchsia-600",
      badgeStyle: "bg-violet-100 text-violet-950 border-violet-300",
      cardStyle:
        "from-violet-100/90 via-white/90 to-amber-100/85 border-violet-300/90",
      topAccent: "from-violet-500 via-purple-500 to-amber-400",
      iconPath: "M13 10V3L4 14h7v7l9-11h-7z",
    },
  ];

  const missions = [
    "Menghadirkan aplikasi web yang responsif, ringan, dan mudah digunakan.",
    "Menerapkan praktik pengembangan dan pengelolaan kode yang terstruktur.",
    "Memberikan layanan dukungan dan komunikasi yang responsif.",
  ];

  const handleMouseMove = (key, e, intensity = 10) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setCardTilts((prev) => ({
      ...prev,
      [key]: { x: -(py - 0.5) * intensity, y: (px - 0.5) * intensity },
    }));
    setSheens((prev) => ({
      ...prev,
      [key]: { x: Math.round(px * 100), y: Math.round(py * 100) },
    }));
  };

  const handleMouseLeave = (key) => {
    setCardTilts((prev) => ({
      ...prev,
      [key]: { x: 0, y: 0 },
    }));
    setSheens((prev) => ({
      ...prev,
      [key]: { x: 50, y: 50 },
    }));
  };

  const visiTilt = cardTilts["visi"] || { x: 0, y: 0 };
  const visiSheen = sheens["visi"] || { x: 50, y: 50 };
  const misiTilt = cardTilts["misi"] || { x: 0, y: 0 };
  const misiSheen = sheens["misi"] || { x: 50, y: 50 };
  const currentPillar = pillars[activePillar];

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-sky-200/90 via-[#dfefff] to-indigo-200/85 text-slate-900">
      {/* Lapisan desain artistik latar belakang */}
      <svg
        viewBox="0 0 1440 960"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="aboutBand1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.34" />
            <stop offset="50%" stopColor="#a78bfa" stopOpacity="0.30" />
            <stop offset="100%" stopColor="#fdba74" stopOpacity="0.34" />
          </linearGradient>
          <linearGradient id="aboutBand2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.30" />
            <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.30" />
          </linearGradient>
          <pattern
            id="aboutGrid"
            x="0"
            y="0"
            width="30"
            height="30"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1.5" fill="#4338ca" opacity="0.16" />
          </pattern>
        </defs>

        <rect width="1440" height="960" fill="url(#aboutGrid)" />

        <path
          d="M-80 120 C 240 10, 520 270, 880 130 C 1150 25, 1320 115, 1520 65 L 1520 340 C 1250 400, 980 235, 680 365 C 390 490, 150 345, -80 410 Z"
          fill="url(#aboutBand1)"
        />
        <path
          d="M-60 650 C 280 520, 610 770, 980 620 C 1200 530, 1340 600, 1500 550 L 1500 880 C 1220 940, 920 775, 580 895 C 290 980, 90 860, -60 910 Z"
          fill="url(#aboutBand2)"
        />

        <circle
          cx="1210"
          cy="145"
          r="82"
          fill="none"
          stroke="#3b82f6"
          strokeWidth="2"
          opacity="0.35"
        />
        <circle cx="1210" cy="145" r="28" fill="#fde68a" opacity="0.65" />
        <circle cx="110" cy="510" r="54" fill="#f9a8d4" opacity="0.38" />
        <circle
          cx="110"
          cy="510"
          r="76"
          fill="none"
          stroke="#6366f1"
          strokeWidth="1.5"
          strokeDasharray="6 6"
          opacity="0.4"
        />
      </svg>

      {/* Soft ambient color glows */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-sky-400/35 blur-3xl" />
      <div className="pointer-events-none absolute top-24 right-0 h-[26rem] w-[26rem] rounded-full bg-violet-400/30 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 left-1/3 h-80 w-80 rounded-full bg-amber-300/35 blur-3xl" />

      <section className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-16 sm:pt-16 sm:pb-20">
        {/* Header & Kartu Pilar Interaktif */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 text-xs font-bold rounded-full bg-white/95 text-indigo-950 border border-sky-300 shadow-2xs mb-4">
              <span className="h-5 w-5 rounded-full bg-gradient-to-tr from-sky-500 via-blue-600 to-indigo-600 text-white flex items-center justify-center text-[10px] font-extrabold">
                ND
              </span>
              About Us • Profil & Pendekatan Layanan
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15] mb-4">
              Mengenal{" "}
              <span className="bg-gradient-to-r from-sky-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Nusantara Digital
              </span>
            </h1>

            <p className="text-slate-700 text-base sm:text-lg leading-relaxed max-w-2xl">
              Nusantara Digital adalah tim pengembang solusi berbasis web yang
              berfokus membantu instansi, komunitas, dan pelaku usaha membangun
              kehadiran digital yang rapi, informatif, dan mudah diakses.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-gradient-to-br from-white via-sky-50/95 to-amber-50/90 border border-sky-300/90 p-5 sm:p-6 shadow-xl">
              <div className="flex flex-wrap gap-2 mb-4">
                {[
                  { id: "ketelitian", label: "Kualitas" },
                  { id: "struktur", label: "Struktur" },
                  { id: "kolaborasi", label: "Kolaborasi" },
                ].map((tab) => {
                  const selected = activePillar === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActivePillar(tab.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all active:scale-[0.98] cursor-pointer ${
                        selected
                          ? "bg-gradient-to-r from-sky-600 to-indigo-600 text-white shadow-xs"
                          : "bg-white/90 text-slate-700 hover:bg-white border border-sky-200"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span
                  className={`px-2.5 py-0.5 rounded-md border text-[11px] font-bold tracking-wider ${currentPillar.badgeStyle}`}
                >
                  {currentPillar.tag}
                </span>
                <span className="text-xs font-bold text-slate-700">
                  {currentPillar.statLabel}:{" "}
                  <strong className="text-indigo-700">
                    {currentPillar.statValue}
                  </strong>
                </span>
              </div>

              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-1.5">
                {currentPillar.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {currentPillar.desc}
              </p>
            </div>
          </div>
        </div>

        {/* Kartu 3D Visi & Misi */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mb-14">
          {/* Visi */}
          <div
            style={{ perspective: "1100px" }}
            onMouseMove={(e) => handleMouseMove("visi", e, 10)}
            onMouseLeave={() => handleMouseLeave("visi")}
          >
            <div
              className="relative overflow-hidden h-full rounded-3xl bg-gradient-to-br from-sky-100/95 via-white/95 to-indigo-100/90 border border-sky-300/90 shadow-xl transition-transform duration-200 ease-out"
              style={{
                transform: `rotateX(${visiTilt.x}deg) rotateY(${visiTilt.y}deg)`,
                transformStyle: "preserve-3d",
              }}
            >
              <div className="h-1.5 w-full bg-gradient-to-r from-sky-500 via-blue-500 to-indigo-500" />
              <div
                className="pointer-events-none absolute inset-0 opacity-65 transition-opacity duration-200"
                style={{
                  background: `radial-gradient(circle at ${visiSheen.x}% ${visiSheen.y}%, rgba(255, 255, 255, 0.88), rgba(125, 211, 252, 0.2) 40%, transparent 70%)`,
                }}
              />

              <div className="p-6 sm:p-7">
                <div
                  className="relative flex items-center justify-between gap-3 mb-4"
                  style={{ transform: "translateZ(20px)" }}
                >
                  <span className="px-3 py-1 rounded-lg bg-sky-100 text-sky-950 border border-sky-300 text-[11px] font-bold tracking-wider">
                    ARAH JANGKA PANJANG
                  </span>
                  <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white flex items-center justify-center shadow-sm">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-5 h-5"
                      aria-hidden="true"
                    >
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </div>
                </div>

                <h2
                  className="relative text-2xl font-extrabold text-slate-900 mb-3"
                  style={{ transform: "translateZ(16px)" }}
                >
                  Visi
                </h2>
                <p
                  className="relative text-sm sm:text-base text-slate-700 leading-relaxed"
                  style={{ transform: "translateZ(12px)" }}
                >
                  Menjadi mitra pengembangan solusi digital yang terpercaya,
                  modern, dan berkelanjutan bagi masyarakat dan dunia usaha.
                </p>
              </div>
            </div>
          </div>

          {/* Misi */}
          <div
            style={{ perspective: "1100px" }}
            onMouseMove={(e) => handleMouseMove("misi", e, 10)}
            onMouseLeave={() => handleMouseLeave("misi")}
          >
            <div
              className="relative overflow-hidden h-full rounded-3xl bg-gradient-to-br from-teal-100/95 via-white/95 to-amber-100/85 border border-teal-300/90 shadow-xl transition-transform duration-200 ease-out"
              style={{
                transform: `rotateX(${misiTilt.x}deg) rotateY(${misiTilt.y}deg)`,
                transformStyle: "preserve-3d",
              }}
            >
              <div className="h-1.5 w-full bg-gradient-to-r from-teal-500 via-emerald-500 to-amber-400" />
              <div
                className="pointer-events-none absolute inset-0 opacity-65 transition-opacity duration-200"
                style={{
                  background: `radial-gradient(circle at ${misiSheen.x}% ${misiSheen.y}%, rgba(255, 255, 255, 0.88), rgba(153, 246, 228, 0.22) 40%, transparent 70%)`,
                }}
              />

              <div className="p-6 sm:p-7">
                <div
                  className="relative flex items-center justify-between gap-3 mb-4"
                  style={{ transform: "translateZ(20px)" }}
                >
                  <span className="px-3 py-1 rounded-lg bg-teal-100 text-teal-950 border border-teal-300 text-[11px] font-bold tracking-wider">
                    LANGKAH NYATA
                  </span>
                  <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 text-white flex items-center justify-center shadow-sm">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-5 h-5"
                      aria-hidden="true"
                    >
                      <path d="M9 11l3 3L22 4" />
                      <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
                    </svg>
                  </div>
                </div>

                <h2
                  className="relative text-2xl font-extrabold text-slate-900 mb-3"
                  style={{ transform: "translateZ(16px)" }}
                >
                  Misi
                </h2>
                <ul
                  className="relative space-y-2.5 text-sm text-slate-700"
                  style={{ transform: "translateZ(12px)" }}
                >
                  {missions.map((point, idx) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-0.5 h-5 w-5 shrink-0 rounded-full bg-gradient-to-tr from-teal-500 to-sky-500 text-white text-[11px] font-bold flex items-center justify-center">
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Nilai Utama Kami */}
        <div className="mb-12">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-white/90 border border-indigo-300 text-xs font-bold text-indigo-950 mb-2">
                Prinsip Kerja
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Nilai Utama Kami
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600">
              Arahkan kursor pada kartu untuk efek interaktif
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((val, index) => {
              const key = `val-${index}`;
              const currentTilt = cardTilts[key] || { x: 0, y: 0 };
              return (
                <div
                  key={val.title}
                  style={{ perspective: "1000px" }}
                  onMouseMove={(e) => handleMouseMove(key, e, 10)}
                  onMouseLeave={() => handleMouseLeave(key)}
                >
                  <div
                    className={`relative overflow-hidden group h-full bg-gradient-to-br ${val.cardStyle} backdrop-blur-md border rounded-2xl shadow-md hover:shadow-xl transition-all duration-200 ease-out`}
                    style={{
                      transform: `rotateX(${currentTilt.x}deg) rotateY(${currentTilt.y}deg)`,
                      transformStyle: "preserve-3d",
                    }}
                  >
                    <div
                      className={`h-1.5 w-full bg-gradient-to-r ${val.topAccent}`}
                    />

                    <div className="p-6">
                      <div
                        className="relative flex items-center justify-between gap-3 mb-4"
                        style={{ transform: "translateZ(18px)" }}
                      >
                        <span
                          className={`inline-block px-3 py-1 rounded-lg border text-[11px] font-bold tracking-wider ${val.badgeStyle}`}
                        >
                          {val.badge}
                        </span>

                        <div
                          className={`h-10 w-10 rounded-xl bg-gradient-to-br ${val.iconBg} text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform`}
                        >
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="w-5 h-5"
                            aria-hidden="true"
                          >
                            <path d={val.iconPath} />
                          </svg>
                        </div>
                      </div>

                      <h3
                        className="relative text-lg font-extrabold text-slate-900 mb-2"
                        style={{ transform: "translateZ(14px)" }}
                      >
                        {val.title}
                      </h3>
                      <p
                        className="relative text-sm text-slate-700 leading-relaxed"
                        style={{ transform: "translateZ(10px)" }}
                      >
                        {val.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Ajakan Lanjut */}
        {onNavigate && (
          <div className="rounded-3xl bg-gradient-to-r from-white/95 via-sky-50/95 to-indigo-100/90 border border-sky-300/90 p-6 sm:p-8 shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-md bg-amber-100 text-amber-950 border border-amber-300 text-[11px] font-bold tracking-wider mb-2">
                DISKUSI KEBUTUHAN
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                Ingin Berdiskusi Lebih Lanjut?
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Kunjungi halaman kontak untuk mengirimkan pertanyaan atau
                rencana kebutuhan digital Anda.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate("contact")}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600 text-white font-semibold text-sm shadow-md shadow-sky-700/20 hover:brightness-105 hover:-translate-y-0.5 active:scale-[0.98] transition-all cursor-pointer"
              >
                <span className="h-5 w-5 rounded-md bg-amber-300 text-slate-900 flex items-center justify-center text-xs font-extrabold">
                  ✉
                </span>
                Contact Us
              </button>
              <button
                type="button"
                onClick={() => onNavigate("home")}
                className="px-5 py-3 rounded-xl bg-white text-slate-800 border border-sky-200 font-semibold text-sm hover:bg-sky-50 transition-all cursor-pointer"
              >
                Kembali ke Home
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
