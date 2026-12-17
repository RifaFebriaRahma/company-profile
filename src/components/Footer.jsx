export default function Footer({ activePage, onNavigate }) {
  const links = [
    {
      id: "home",
      label: "Home",
      dotColor: "bg-sky-500",
      activeClass: "bg-sky-100 text-sky-950 border-sky-300 font-bold",
    },
    {
      id: "about",
      label: "About",
      dotColor: "bg-teal-500",
      activeClass: "bg-teal-100 text-teal-950 border-teal-300 font-bold",
    },
    {
      id: "contact",
      label: "Contact Us",
      dotColor: "bg-indigo-500",
      activeClass: "bg-indigo-100 text-indigo-950 border-indigo-300 font-bold",
    },
  ];

  return (
    <footer className="relative overflow-hidden bg-gradient-to-r from-sky-100/90 via-[#eef7ff] to-indigo-100/90 border-t border-sky-200/90 text-slate-700">
      {/* Garis aksen pastel tipis di bagian paling atas footer */}
      <div className="h-1 w-full bg-gradient-to-r from-sky-400 via-teal-400 to-indigo-400 opacity-80" />

      {/* Aksen cahaya lembut di latar footer */}
      <div className="pointer-events-none absolute -bottom-16 -left-16 h-44 w-44 rounded-full bg-sky-300/35 blur-2xl" />
      <div className="pointer-events-none absolute -top-16 right-10 h-44 w-44 rounded-full bg-violet-200/40 blur-2xl" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-7 flex flex-col sm:flex-row items-center justify-between gap-5">
        {/* Identitas & Hak Cipta */}
        <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-sky-500 via-blue-600 to-indigo-600 text-white flex items-center justify-center text-xs font-extrabold shadow-xs">
            ND
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900">
              Nusantara Digital
            </p>
            <p className="text-xs text-slate-600">
              © 2026 Nusantara Digital. Seluruh hak cipta dilindungi.
            </p>
          </div>
        </div>

        {/* Navigasi Cepat */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {links.map((item) => {
            const isCurrent = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm border transition-all active:scale-[0.98] cursor-pointer ${
                  isCurrent
                    ? item.activeClass
                    : "bg-white/85 text-slate-700 border-sky-200/80 hover:bg-white hover:text-slate-950"
                }`}
              >
                <span className={`h-2 w-2 rounded-full ${item.dotColor}`} />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
