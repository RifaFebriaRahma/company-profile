export default function Home({ onNavigate }) {
  const highlights = [
    {
      title: "Pengembangan Web & Aplikasi",
      desc: "Membangun sistem informasi, portal layanan, dan aplikasi web yang cepat, responsif, dan terstruktur.",
    },
    {
      title: "Manajemen Data & Sistem",
      desc: "Merancang basis data relasional serta alur pengolahan data yang rapi dan mudah dipelihara.",
    },
    {
      title: "Dukungan Operasional & Teknis",
      desc: "Membantu dokumentasi, integrasi sistem, dan pendampingan teknis untuk kelancaran operasional.",
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div>
          <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-blue-50 text-blue-700 border border-blue-200 mb-4">
            Company Profile
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold text-slate-900 leading-tight mb-5">
            Solusi Digital Terstruktur untuk Pertumbuhan Bisnis Anda
          </h1>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-8">
            Nusantara Digital hadir membantu organisasi dan usaha dalam
            merancang produk digital, mengelola data secara akurat, serta
            menghadirkan pengalaman pengguna yang jelas dan andal.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => onNavigate("about")}
              className="px-5 py-3 rounded-lg bg-blue-600 text-white font-medium text-sm hover:bg-blue-700 transition cursor-pointer"
            >
              Tentang Kami
            </button>
            <button
              onClick={() => onNavigate("contact")}
              className="px-5 py-3 rounded-lg bg-white text-slate-800 border border-slate-300 font-medium text-sm hover:bg-slate-50 transition cursor-pointer"
            >
              Hubungi Kami
            </button>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-2xl p-8 shadow-lg">
          <p className="text-xs uppercase tracking-wider text-blue-100 mb-2">
            Ringkasan Utama
          </p>
          <h2 className="text-2xl font-semibold mb-4">
            Fokus pada Kualitas & Keandalan
          </h2>
          <p className="text-blue-100 text-sm leading-relaxed mb-6">
            Setiap proyek dikerjakan dengan pendekatan bertahap, dokumentasi
            yang tertib, serta perhatian pada detail antarmuka maupun performa.
          </p>
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/20">
            <div>
              <p className="text-2xl font-bold">100%</p>
              <p className="text-xs text-blue-100">Responsif Multi-Perangkat</p>
            </div>
            <div>
              <p className="text-2xl font-bold">Terukur</p>
              <p className="text-xs text-blue-100">
                Struktur Kode & Dokumentasi
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
        {highlights.map((item) => (
          <div
            key={item.title}
            className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs hover:shadow-sm transition"
          >
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              {item.title}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
