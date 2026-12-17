import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./components/Home";
import About from "./components/About";
import ContactUs from "./components/ContactUs";

export default function App() {
  const [activePage, setActivePage] = useState("home");

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar activePage={activePage} setActivePage={setActivePage} />

      <main className="flex-1">
        {activePage === "home" && <Home onNavigate={setActivePage} />}
        {activePage === "about" && <About />}
        {activePage === "contact" && <ContactUs />}
      </main>

      <Footer onNavigate={setActivePage} />
    </div>
  );
}
