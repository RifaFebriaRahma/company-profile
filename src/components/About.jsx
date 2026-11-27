export default function About() {
  const values = [
    {
      title: "Ketelitian & Kualitas",
      desc: "Memastikan setiap detail tampilan, alur navigasi, dan data tersaji secara konsisten.",
    },
    {
      title: "Komunikasi Jelas",
      desc: "Menjaga keterbukaan informasi dan dokumentasi agar setiap tahap berjalan selaras.",
    },
    {
      title: "Adaptif & Solutif",
      desc: "Menyesuaikan pendekatan teknis sesuai kebutuhan nyata pengguna dan perkembangan usaha.",
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
      <div className="max-w-3xl mb-12">
        <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-slate-100 text-slate-700 mb-3">
          About Us
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
          Mengenal Nusantara Digital
        </h1>
        <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
          Nusantara Digital adalah tim pengembang solusi berbasis web yang
          berfokus membantu instansi, komunitas, dan pelaku usaha membangun
          kehadiran digital yang rapi, informatif, dan mudah diakses.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <h2 className="text-xl font-semibold text-slate-900 mb-3">Visi</h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            Menjadi mitra pengembangan solusi digital yang terpercaya, modern,
            dan berkelanjutan bagi masyarakat dan dunia usaha.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <h2 className="text-xl font-semibold text-slate-900 mb-3">Misi</h2>
          <ul className="space-y-2 text-sm text-slate-600 list-disc pl-5">
            <li>
              Menghadirkan aplikasi web yang responsif, ringan, dan mudah
              digunakan.
            </li>
            <li>
              Menerapkan praktik pengembangan dan pengelolaan kode yang
              terstruktur.
            </li>
            <li>Memberikan layanan dukungan dan komunikasi yang responsif.</li>
          </ul>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold text-slate-900 mb-5">
          Nilai Utama Kami
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {values.map((val) => (
            <div
              key={val.title}
              className="bg-slate-50 border border-slate-200 rounded-xl p-6"
            >
              <h3 className="font-semibold text-slate-900 mb-2">{val.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {val.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
