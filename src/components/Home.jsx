import { useState } from "react";

export default function Home({ onNavigate }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [sheen, setSheen] = useState({ x: 50, y: 50 });
  const [cardTilts, setCardTilts] = useState({});
  const [activeTab, setActiveTab] = useState("arsitektur");

  const tabDetails = {
    arsitektur: {
      tag: "ARSITEKTUR SISTEM",
      headline: "Struktur Komponen Bersih & Mudah Dikembangkan",
      summary:
        "Setiap modul informasi dan layanan dipisahkan secara terstruktur agar mudah dirawat, diuji, dan diperluas seiring kebutuhan.",
      metricLabel: "Keterbacaan Kode",
      metricValue: "Tinggi",
      badgeColor: "bg-sky-100 text-sky-950 border-sky-300",
    },
    performa: {
      tag: "AKSES & RESPONSIVITAS",
      headline: "Cepat Diakses di Berbagai Ukuran Layar",
      summary:
        "Tata letak adaptif dari desktop hingga ponsel dengan transisi halus yang tetap ringan saat dijalankan.",
      metricLabel: "Kesesuaian Layar",
      metricValue: "100%",
      badgeColor: "bg-teal-100 text-teal-950 border-teal-300",
    },
    kualitas: {
      tag: "STANDAR & DOKUMENTASI",
      headline: "Alur Kerja Tertib & Terdokumentasi Jelas",
      summary:
        "Mengutamakan konsistensi tampilan, kejelasan alur navigasi, serta riwayat perubahan yang rapi.",
      metricLabel: "Alur Rilis",
      metricValue: "Terukur",
      badgeColor: "bg-violet-100 text-violet-950 border-violet-300",
    },
  };

  const highlights = [
    {
      badge: "01 • WEB & APP",
      title: "Pengembangan Web & Aplikasi",
      desc: "Membangun sistem informasi, portal layanan, dan aplikasi web yang cepat, responsif, dan terstruktur.",
      iconBg: "from-sky-500 via-blue-600 to-indigo-600",
      badgeStyle: "bg-sky-100 text-sky-950 border-sky-300",
      cardStyle:
        "from-sky-100/95 via-white/90 to-indigo-100/90 border-sky-300/90",
      topAccent: "from-sky-500 via-blue-500 to-indigo-500",
      iconPath:
        "M4 6a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm4 3h8m-8 4h5",
    },
    {
      badge: "02 • DATA & API",
      title: "Manajemen Data & Sistem",
      desc: "Merancang basis data relasional serta alur pengolahan data yang rapi dan mudah dipelihara.",
      iconBg: "from-teal-500 via-emerald-500 to-cyan-600",
      badgeStyle: "bg-teal-100 text-teal-950 border-teal-300",
      cardStyle:
        "from-teal-100/90 via-white/90 to-cyan-100/90 border-teal-300/90",
      topAccent: "from-teal-500 via-emerald-500 to-cyan-500",
      iconPath:
        "M4 7c0-1.66 3.58-3 8-3s8 1.34 8 3-3.58 3-8 3-8-1.34-8-3zm0 5c0 1.66 3.58 3 8 3s8-1.34 8-3m-16 5c0 1.66 3.58 3 8 3s8-1.34 8-3",
    },
    {
      badge: "03 • SUPPORT",
      title: "Dukungan Operasional & Teknis",
      desc: "Membantu dokumentasi, integrasi sistem, dan pendampingan teknis untuk kelancaran operasional.",
      iconBg: "from-violet-500 via-purple-600 to-fuchsia-600",
      badgeStyle: "bg-violet-100 text-violet-950 border-violet-300",
      cardStyle:
        "from-violet-100/90 via-white/90 to-amber-100/85 border-violet-300/90",
      topAccent: "from-violet-500 via-purple-500 to-amber-400",
      iconPath:
        "M12 3v2m0 14v2m9-9h-2M5 12H3m15.36-6.36l-1.41 1.41M7.05 16.95l-1.41 1.41m12.72 0l-1.41-1.41M7.05 7.05L5.64 5.64M16 12a4 4 0 11-8 0 4 4 0 018 0z",
    },
  ];

  const handleHeroMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({ x: -(py - 0.5) * 14, y: (px - 0.5) * 14 });
    setSheen({ x: Math.round(px * 100), y: Math.round(py * 100) });
  };

  const handleHeroMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setSheen({ x: 50, y: 50 });
  };

  const handleCardMouseMove = (index, e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setCardTilts((prev) => ({
      ...prev,
      [index]: { x: -y * 10, y: x * 10 },
    }));
  };

  const handleCardMouseLeave = (index) => {
    setCardTilts((prev) => ({
      ...prev,
      [index]: { x: 0, y: 0 },
    }));
  };

  const currentTab = tabDetails[activeTab];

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
          <linearGradient id="artBand1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.34" />
            <stop offset="50%" stopColor="#a78bfa" stopOpacity="0.30" />
            <stop offset="100%" stopColor="#fdba74" stopOpacity="0.34" />
          </linearGradient>
          <linearGradient id="artBand2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.30" />
            <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.30" />
          </linearGradient>
          <pattern
            id="artGrid"
            x="0"
            y="0"
            width="30"
            height="30"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1.5" fill="#4338ca" opacity="0.16" />
          </pattern>
        </defs>

        <rect width="1440" height="960" fill="url(#artGrid)" />

        <path
          d="M-80 120 C 240 10, 520 270, 880 130 C 1150 25, 1320 115, 1520 65 L 1520 340 C 1250 400, 980 235, 680 365 C 390 490, 150 345, -80 410 Z"
          fill="url(#artBand1)"
        />
        <path
          d="M-60 650 C 280 520, 610 770, 980 620 C 1200 530, 1340 600, 1500 550 L 1500 880 C 1220 940, 920 775, 580 895 C 290 980, 90 860, -60 910 Z"
          fill="url(#artBand2)"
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
        {/* Bagian Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Kolom Kiri */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 text-xs font-bold rounded-full bg-white/95 text-indigo-950 border border-sky-300 shadow-2xs mb-5">
              <span className="h-5 w-5 rounded-full bg-gradient-to-tr from-sky-500 via-blue-600 to-indigo-600 text-white flex items-center justify-center text-[10px] font-extrabold">
                ND
              </span>
              Nusantara Digital • Portal Informasi & Layanan Web
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.14] mb-5">
              Solusi Digital{" "}
              <span className="bg-gradient-to-r from-sky-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Terstruktur
              </span>{" "}
              untuk Pertumbuhan Bisnis Anda
            </h1>

            <p className="text-slate-700 text-base sm:text-lg leading-relaxed mb-7">
              Nusantara Digital hadir membantu organisasi dan usaha dalam
              merancang produk digital, mengelola data secara akurat, serta
              menghadirkan pengalaman pengguna yang jelas dan andal.
            </p>

            <div className="flex flex-wrap gap-3.5 mb-8">
              <button
                type="button"
                onClick={() => onNavigate("about")}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600 text-white font-semibold text-sm shadow-lg shadow-sky-700/25 hover:brightness-105 hover:-translate-y-0.5 active:scale-[0.98] transition-all cursor-pointer"
              >
                <span className="h-5 w-5 rounded-md bg-amber-300 text-slate-900 flex items-center justify-center text-xs font-extrabold">
                  ↗
                </span>
                Tentang Kami
              </button>
              <button
                type="button"
                onClick={() => onNavigate("contact")}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-white/95 text-slate-900 border border-indigo-300 font-semibold text-sm shadow-xs hover:bg-indigo-50/70 hover:-translate-y-0.5 active:scale-[0.98] transition-all cursor-pointer"
              >
                <span className="h-5 w-5 rounded-md bg-gradient-to-tr from-teal-500 to-emerald-500 text-white flex items-center justify-center text-xs font-bold">
                  ✉
                </span>
                Hubungi Kami
              </button>
            </div>

            {/* 2 Kartu Metrik Berwarna */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3.5 rounded-2xl bg-gradient-to-br from-sky-100/95 to-white border border-sky-300 p-4 shadow-xs">
                <div className="h-11 w-11 shrink-0 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white flex items-center justify-center font-bold text-base shadow-xs">
                  ⚡
                </div>
                <div className="min-w-0">
                  <p className="text-xl font-extrabold text-slate-900 leading-tight">
                    100%
                  </p>
                  <p className="text-xs text-slate-600 leading-snug mt-0.5">
                    Responsif Multi-Perangkat
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 rounded-2xl bg-gradient-to-br from-amber-100/90 to-white border border-amber-300 p-4 shadow-xs">
                <div className="h-11 w-11 shrink-0 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-white flex items-center justify-center font-bold text-base shadow-xs">
                  ✦
                </div>
                <div className="min-w-0">
                  <p className="text-xl font-extrabold text-slate-900 leading-tight">
                    Terukur
                  </p>
                  <p className="text-xs text-slate-600 leading-snug mt-0.5">
                    Kode & Dokumentasi
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Kartu Visual Sistem & Informasi */}
          <div
            className="lg:col-span-6"
            style={{ perspective: "1200px" }}
            onMouseMove={handleHeroMouseMove}
            onMouseLeave={handleHeroMouseLeave}
          >
            <div
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-white via-sky-50/95 to-indigo-100/90 border border-sky-300/90 p-6 sm:p-7 shadow-2xl transition-transform duration-200 ease-out"
              style={{
                transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                transformStyle: "preserve-3d",
              }}
            >
              {/* Spotlight sheen mengikuti kursor */}
              <div
                className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-200"
                style={{
                  background: `radial-gradient(circle at ${sheen.x}% ${sheen.y}%, rgba(255, 255, 255, 0.9), rgba(125, 211, 252, 0.22) 38%, transparent 70%)`,
                }}
              />

              {/* Baris atas dalam kartu */}
              <div
                className="relative flex flex-wrap items-center justify-between gap-2 mb-4"
                style={{ transform: "translateZ(24px)" }}
              >
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100 text-teal-950 border border-teal-300 text-xs font-bold">
                  <span className="h-2 w-2 rounded-full bg-teal-600" />
                  Sistem Informasi Terpadu
                </span>
                <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-950 border border-amber-300 text-xs font-bold">
                  Data & Layanan Web
                </span>
              </div>

              {/* Ilustrasi sistem & alur data */}
              <div
                className="relative rounded-2xl bg-gradient-to-br from-sky-100 via-indigo-50 to-amber-50/90 border border-sky-200 p-3.5 mb-5"
                style={{ transform: "translateZ(32px)" }}
              >
                <svg
                  viewBox="0 0 420 195"
                  className="w-full h-36 sm:h-40"
                  role="img"
                  aria-label="Ilustrasi alur sistem informasi dan modul layanan"
                >
                  <defs>
                    <linearGradient
                      id="finalSkyCube"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#38bdf8" />
                      <stop offset="100%" stopColor="#4f46e5" />
                    </linearGradient>
                    <linearGradient
                      id="finalPeachCube"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#fde68a" />
                      <stop offset="100%" stopColor="#fb7185" />
                    </linearGradient>
                    <radialGradient id="finalOrb" cx="35%" cy="30%" r="65%">
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="48%" stopColor="#67e8f9" />
                      <stop offset="100%" stopColor="#2563eb" />
                    </radialGradient>
                  </defs>

                  <path
                    d="M 20 150 Q 135 78 228 134 T 400 100"
                    fill="none"
                    stroke="#60a5fa"
                    strokeWidth="2.5"
                    strokeDasharray="6 6"
                  />

                  <ellipse
                    cx="128"
                    cy="162"
                    rx="48"
                    ry="8"
                    fill="#1e3a8a"
                    opacity="0.12"
                  />
                  <ellipse
                    cx="272"
                    cy="164"
                    rx="60"
                    ry="9"
                    fill="#1e3a8a"
                    opacity="0.12"
                  />

                  <circle cx="128" cy="100" r="36" fill="url(#finalOrb)" />
                  <ellipse
                    cx="128"
                    cy="100"
                    rx="58"
                    ry="15"
                    fill="none"
                    stroke="#8b5cf6"
                    strokeWidth="2.5"
                    transform="rotate(-20 128 100)"
                  />

                  <polygon
                    points="220,76 278,48 336,76 278,104"
                    fill="#bae6fd"
                  />
                  <polygon
                    points="220,76 278,104 278,154 220,126"
                    fill="url(#finalSkyCube)"
                  />
                  <polygon
                    points="278,104 336,76 336,126 278,154"
                    fill="#3730a3"
                  />

                  <polygon
                    points="300,38 332,24 364,38 332,52"
                    fill="#ffe4e6"
                  />
                  <polygon
                    points="300,38 332,52 332,80 300,66"
                    fill="url(#finalPeachCube)"
                  />
                  <polygon
                    points="332,52 364,38 364,66 332,80"
                    fill="#e11d48"
                  />

                  <circle cx="68" cy="46" r="8" fill="#2dd4bf" />
                  <circle cx="368" cy="140" r="9" fill="#fbbf24" />
                </svg>
              </div>

              {/* Tab interaktif */}
              <div
                className="relative flex flex-wrap gap-2 mb-4"
                style={{ transform: "translateZ(24px)" }}
              >
                {[
                  { id: "arsitektur", label: "Arsitektur" },
                  { id: "performa", label: "Performa" },
                  { id: "kualitas", label: "Kualitas" },
                ].map((tab) => {
                  const selected = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all active:scale-[0.98] cursor-pointer ${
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

              {/* Konten tab aktif */}
              <div
                className="relative"
                style={{ transform: "translateZ(20px)" }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-md border text-[11px] font-bold tracking-wider ${currentTab.badgeColor}`}
                  >
                    {currentTab.tag}
                  </span>
                  <span className="text-xs font-bold text-slate-700">
                    {currentTab.metricLabel}:{" "}
                    <strong className="text-indigo-700">
                      {currentTab.metricValue}
                    </strong>
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-1.5">
                  {currentTab.headline}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {currentTab.summary}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bagian 3 Kartu Layanan */}
        <div className="mt-20 pt-4">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-7">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-white/90 border border-sky-300 text-xs font-bold text-indigo-950 mb-2">
                Layanan & Fokus Utama
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Kapabilitas Inti Kami
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600">
              Dirancang agar responsif, rapi, dan mudah dikembangkan
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {highlights.map((item, index) => {
              const currentTilt = cardTilts[index] || { x: 0, y: 0 };
              return (
                <div
                  key={item.title}
                  style={{ perspective: "1000px" }}
                  onMouseMove={(e) => handleCardMouseMove(index, e)}
                  onMouseLeave={() => handleCardMouseLeave(index)}
                >
                  <div
                    className={`relative overflow-hidden group h-full bg-gradient-to-br ${item.cardStyle} backdrop-blur-md border rounded-2xl shadow-md hover:shadow-xl transition-all duration-200 ease-out`}
                    style={{
                      transform: `rotateX(${currentTilt.x}deg) rotateY(${currentTilt.y}deg)`,
                      transformStyle: "preserve-3d",
                    }}
                  >
                    <div
                      className={`h-1.5 w-full bg-gradient-to-r ${item.topAccent}`}
                    />

                    <div className="p-6">
                      <div
                        className="relative flex items-center justify-between gap-3 mb-4"
                        style={{ transform: "translateZ(18px)" }}
                      >
                        <span
                          className={`inline-block px-3 py-1 rounded-lg border text-[11px] font-bold tracking-wider ${item.badgeStyle}`}
                        >
                          {item.badge}
                        </span>

                        <div
                          className={`h-10 w-10 rounded-xl bg-gradient-to-br ${item.iconBg} text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform`}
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
                            <path d={item.iconPath} />
                          </svg>
                        </div>
                      </div>

                      <h3
                        className="relative text-lg font-extrabold text-slate-900 mb-2"
                        style={{ transform: "translateZ(14px)" }}
                      >
                        {item.title}
                      </h3>
                      <p
                        className="relative text-sm text-slate-700 leading-relaxed"
                        style={{ transform: "translateZ(10px)" }}
                      >
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
