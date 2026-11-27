export default function Footer({ onNavigate }) {
  return (
    <footer className="bg-white border-t border-slate-200 mt-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
        <p>© 2026 Nusantara Digital. Seluruh hak cipta dilindungi.</p>
        <div className="flex items-center gap-5">
          <button
            onClick={() => onNavigate("home")}
            className="hover:text-slate-800 cursor-pointer"
          >
            Home
          </button>
          <button
            onClick={() => onNavigate("about")}
            className="hover:text-slate-800 cursor-pointer"
          >
            About
          </button>
          <button
            onClick={() => onNavigate("contact")}
            className="hover:text-slate-800 cursor-pointer"
          >
            Contact Us
          </button>
        </div>
      </div>
    </footer>
  );
}
