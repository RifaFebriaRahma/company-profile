export default function Navbar({ activePage, setActivePage }) {
  const navItems = [
    {
      id: "home",
      label: "Home",
      dotColor: "bg-amber-300",
      activeStyle:
        "bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600 text-white shadow-sm shadow-sky-700/20",
    },
    {
      id: "about",
      label: "About",
      dotColor: "bg-teal-300",
      activeStyle:
        "bg-gradient-to-r from-teal-600 via-emerald-600 to-sky-600 text-white shadow-sm shadow-teal-700/20",
    },
    {
      id: "contact",
      label: "Contact Us",
      dotColor: "bg-amber-200",
      activeStyle:
        "bg-gradient-to-r from-indigo-600 via-blue-600 to-sky-600 text-white shadow-sm shadow-indigo-700/20",
    },
  ];

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-sky-100/95 via-[#eef7ff]/95 to-indigo-100/95 backdrop-blur-md border-b border-sky-200/90 shadow-2xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Brand / Logo */}
        <button
          type="button"
          onClick={() => setActivePage("home")}
          className="inline-flex items-center gap-2.5 text-left group cursor-pointer active:scale-[0.98] transition"
        >
          <span className="h-9 w-9 rounded-xl bg-gradient-to-tr from-sky-500 via-blue-600 to-indigo-600 text-white flex items-center justify-center text-xs font-extrabold shadow-xs group-hover:scale-105 transition-transform">
            ND
          </span>
          <span className="text-base sm:text-lg font-extrabold tracking-tight text-slate-900">
            Nusantara
            <span className="bg-gradient-to-r from-sky-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Digital
            </span>
          </span>
        </button>

        {/* Menu Navigasi */}
        <nav
          className="flex items-center gap-1.5 sm:gap-2.5"
          aria-label="Navigasi Utama"
        >
          {navItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActivePage(item.id)}
                className={`inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all active:scale-[0.98] cursor-pointer ${
                  isActive
                    ? item.activeStyle
                    : "bg-white/75 text-slate-700 border border-sky-200/80 hover:bg-white hover:text-slate-950"
                }`}
              >
                {isActive && (
                  <span className={`h-2 w-2 rounded-full ${item.dotColor}`} />
                )}
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Garis aksen pastel tipis di bagian bawah navbar */}
      <div className="h-0.5 w-full bg-gradient-to-r from-sky-400 via-teal-400 to-indigo-400 opacity-75" />
    </header>
  );
}
