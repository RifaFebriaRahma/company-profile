import { useState } from "react";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [lastSender, setLastSender] = useState("");
  const [cardTilts, setCardTilts] = useState({});
  const [sheens, setSheens] = useState({});

  const contactItems = [
    {
      label: "Alamat Kantor",
      value:
        "Jl. Raya Limau Manis No. 24, Kec. Pauh, Kota Padang, Sumatera Barat",
      iconBg: "from-sky-500 via-blue-600 to-indigo-600",
      cardTint:
        "bg-gradient-to-r from-sky-100/90 to-white/90 border-sky-300/85",
      iconPath:
        "M12 21s-6-5.33-6-10a6 6 0 1112 0c0 4.67-6 10-6 10zm0-7a3 3 0 100-6 3 3 0 000 6z",
    },
    {
      label: "Email",
      value: "halo@nusantaradigital.id",
      iconBg: "from-teal-500 via-emerald-500 to-cyan-600",
      cardTint:
        "bg-gradient-to-r from-teal-100/90 to-white/90 border-teal-300/85",
      iconPath:
        "M4 6h16a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2zm16 2l-8 5-8-5",
    },
    {
      label: "Telepon / WhatsApp",
      value: "+62 812-3456-7890",
      iconBg: "from-amber-400 to-orange-500",
      cardTint:
        "bg-gradient-to-r from-amber-100/90 to-white/90 border-amber-300/85",
      iconPath:
        "M3 5a2 2 0 012-2h3.28a1 1 0 01.95.68l1.5 4.49a1 1 0 01-.5 1.21l-2.26 1.13a11.04 11.04 0 005.52 5.52l1.13-2.26a1 1 0 011.21-.5l4.49 1.5a1 1 0 01.68.95V19a2 2 0 01-2 2h-1C9.72 21 3 14.28 3 6V5z",
    },
    {
      label: "Jam Operasional",
      value: "Senin – Jumat, 08.30 – 16.30 WIB",
      iconBg: "from-violet-500 via-purple-600 to-fuchsia-600",
      cardTint:
        "bg-gradient-to-r from-violet-100/90 to-white/90 border-violet-300/85",
      iconPath: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLastSender(formData.name || "Pengirim");
    setSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleMouseMove = (key, e, intensity = 8) => {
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

  const infoTilt = cardTilts["info"] || { x: 0, y: 0 };
  const infoSheen = sheens["info"] || { x: 50, y: 50 };
  const formTilt = cardTilts["form"] || { x: 0, y: 0 };
  const formSheen = sheens["form"] || { x: 50, y: 50 };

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
          <linearGradient id="contactBand1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.34" />
            <stop offset="50%" stopColor="#a78bfa" stopOpacity="0.30" />
            <stop offset="100%" stopColor="#fdba74" stopOpacity="0.34" />
          </linearGradient>
          <linearGradient id="contactBand2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.30" />
            <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.30" />
          </linearGradient>
          <pattern
            id="contactGrid"
            x="0"
            y="0"
            width="30"
            height="30"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1.5" fill="#4338ca" opacity="0.16" />
          </pattern>
        </defs>

        <rect width="1440" height="960" fill="url(#contactGrid)" />

        <path
          d="M-80 120 C 240 10, 520 270, 880 130 C 1150 25, 1320 115, 1520 65 L 1520 340 C 1250 400, 980 235, 680 365 C 390 490, 150 345, -80 410 Z"
          fill="url(#contactBand1)"
        />
        <path
          d="M-60 650 C 280 520, 610 770, 980 620 C 1200 530, 1340 600, 1500 550 L 1500 880 C 1220 940, 920 775, 580 895 C 290 980, 90 860, -60 910 Z"
          fill="url(#contactBand2)"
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

      <section className="relative max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        {/* Header */}
        <div className="max-w-2xl mb-10">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 text-xs font-bold rounded-full bg-white/95 text-indigo-950 border border-sky-300 shadow-2xs mb-4">
            <span className="h-5 w-5 rounded-full bg-gradient-to-tr from-sky-500 via-blue-600 to-indigo-600 text-white flex items-center justify-center text-[10px] font-extrabold">
              ND
            </span>
            Contact Us • Terhubung Dengan Kami
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15] mb-3">
            Hubungi{" "}
            <span className="bg-gradient-to-r from-sky-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Kami
            </span>
          </h1>

          <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
            Punya pertanyaan seputar layanan atau ingin berdiskusi mengenai
            kebutuhan proyek Anda? Silakan kirim pesan melalui formulir di bawah
            ini.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Kolom Kiri: Kartu Info Kontak */}
          <div
            className="lg:col-span-5"
            style={{ perspective: "1100px" }}
            onMouseMove={(e) => handleMouseMove("info", e, 8)}
            onMouseLeave={() => handleMouseLeave("info")}
          >
            <div
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-white via-sky-50/95 to-indigo-100/90 border border-sky-300/90 shadow-xl transition-transform duration-200 ease-out"
              style={{
                transform: `rotateX(${infoTilt.x}deg) rotateY(${infoTilt.y}deg)`,
                transformStyle: "preserve-3d",
              }}
            >
              <div className="h-1.5 w-full bg-gradient-to-r from-sky-500 via-teal-400 to-indigo-500" />
              <div
                className="pointer-events-none absolute inset-0 opacity-65 transition-opacity duration-200"
                style={{
                  background: `radial-gradient(circle at ${infoSheen.x}% ${infoSheen.y}%, rgba(255, 255, 255, 0.88), rgba(125, 211, 252, 0.2) 40%, transparent 70%)`,
                }}
              />

              <div className="p-6 sm:p-7">
                <div
                  className="relative flex flex-wrap items-center justify-between gap-2 mb-5"
                  style={{ transform: "translateZ(20px)" }}
                >
                  <span className="px-3 py-1 rounded-lg bg-sky-100 text-sky-950 border border-sky-300 text-[11px] font-bold tracking-wider">
                    INFORMASI KONTAK
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-950 border border-teal-300 text-xs font-bold">
                    <span className="h-2 w-2 rounded-full bg-teal-600 animate-pulse" />
                    Siap Membantu
                  </span>
                </div>

                <div
                  className="relative space-y-3.5"
                  style={{ transform: "translateZ(14px)" }}
                >
                  {contactItems.map((item) => (
                    <div
                      key={item.label}
                      className={`flex items-start gap-3.5 rounded-2xl border p-4 ${item.cardTint}`}
                    >
                      <div
                        className={`h-10 w-10 shrink-0 rounded-xl bg-gradient-to-br ${item.iconBg} text-white flex items-center justify-center shadow-xs`}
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
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-0.5">
                          {item.label}
                        </p>
                        <p className="text-sm font-semibold text-slate-800 leading-relaxed">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Formulir Pesan */}
          <div
            className="lg:col-span-7"
            style={{ perspective: "1100px" }}
            onMouseMove={(e) => handleMouseMove("form", e, 6)}
            onMouseLeave={() => handleMouseLeave("form")}
          >
            <div
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-white via-sky-50/90 to-amber-50/80 border border-sky-300/90 shadow-xl transition-transform duration-200 ease-out"
              style={{
                transform: `rotateX(${formTilt.x}deg) rotateY(${formTilt.y}deg)`,
                transformStyle: "preserve-3d",
              }}
            >
              <div className="h-1.5 w-full bg-gradient-to-r from-indigo-500 via-sky-500 to-amber-400" />
              <div
                className="pointer-events-none absolute inset-0 opacity-55 transition-opacity duration-200"
                style={{
                  background: `radial-gradient(circle at ${formSheen.x}% ${formSheen.y}%, rgba(255, 255, 255, 0.85), rgba(167, 139, 250, 0.14) 40%, transparent 70%)`,
                }}
              />

              <div className="p-6 sm:p-8">
                <div className="mb-6">
                  <span className="inline-block px-3 py-1 rounded-lg bg-teal-100 text-teal-950 border border-teal-300 text-[11px] font-bold tracking-wider mb-2">
                    FORMULIR PESAN
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    Kirim Pesan Langsung
                  </h2>
                </div>

                {submitted && (
                  <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-emerald-100/90 to-teal-100/90 border border-emerald-300 text-emerald-950 text-sm flex items-start gap-3">
                    <span className="h-6 w-6 shrink-0 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold mt-0.5">
                      ✓
                    </span>
                    <div>
                      <p className="font-bold">Terima kasih, {lastSender}!</p>
                      <p className="text-emerald-900 mt-0.5">
                        Pesan Anda sudah tercatat. Kami akan segera menghubungi
                        Anda kembali.
                      </p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                        Nama Lengkap
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Masukkan nama Anda"
                        className="w-full px-4 py-3 rounded-xl bg-white/90 border border-sky-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-sky-500 focus:border-sky-400 transition"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                        Alamat Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="nama@email.com"
                        className="w-full px-4 py-3 rounded-xl bg-white/90 border border-sky-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-sky-500 focus:border-sky-400 transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                      Subjek
                    </label>
                    <input
                      type="text"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Topik pesan atau pertanyaan"
                      className="w-full px-4 py-3 rounded-xl bg-white/90 border border-sky-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-sky-500 focus:border-sky-400 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                      Pesan
                    </label>
                    <textarea
                      name="message"
                      rows="4"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tuliskan detail kebutuhan atau pesan Anda..."
                      className="w-full px-4 py-3 rounded-xl bg-white/90 border border-sky-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-sky-500 focus:border-sky-400 transition resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600 text-white font-semibold text-sm shadow-lg shadow-sky-700/25 hover:brightness-105 hover:-translate-y-0.5 active:scale-[0.98] transition-all cursor-pointer"
                  >
                    <span className="h-5 w-5 rounded-md bg-amber-300 text-slate-900 flex items-center justify-center text-xs font-extrabold">
                      ➤
                    </span>
                    Kirim Pesan
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
