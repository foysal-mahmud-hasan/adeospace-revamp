import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import { navLinks } from "../data";
import { scrollToSection } from "../lib/useReveal";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollToSection(href);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "backdrop-blur-xl" : "bg-transparent"
      }`}
      style={
        scrolled
          ? {
              background: "rgba(5,15,20,0.92)",
              borderBottom: "1px solid rgba(32,178,170,0.1)",
              boxShadow: "0 4px 30px rgba(0,0,0,0.4)",
            }
          : {}
      }
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between h-20">
        <a href="#hero" onClick={(e) => go(e, "#hero")}>
          <Logo height={28} />
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => go(e, l.href)}
              className="font-body text-sm tracking-wide text-slate-400 hover:text-teal-400 transition-colors duration-300 min-h-[44px] flex items-center"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => go(e, "#contact")}
            className="ml-2 px-6 py-2.5 font-body text-sm font-semibold tracking-wide text-[#030B10] min-h-[44px] flex items-center btn-3d rounded-sm"
            style={{ background: "linear-gradient(135deg, #2DD4BF 0%, #06B6D4 100%)" }}
          >
            Start a Conversation
          </a>
        </div>

        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-300"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} strokeWidth={1.5} />}
        </button>
      </div>

      {menuOpen && (
        <div
          className="lg:hidden backdrop-blur-xl"
          style={{
            background: "rgba(5,15,20,0.97)",
            borderTop: "1px solid rgba(32,178,170,0.1)",
          }}
        >
          <div className="px-6 py-8 flex flex-col gap-6">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => go(e, l.href)}
                className="font-body text-lg text-slate-400 hover:text-teal-400 transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => go(e, "#contact")}
              className="mt-4 px-6 py-3 font-body text-sm font-semibold tracking-wide text-center text-[#030B10] rounded-sm"
              style={{ background: "linear-gradient(135deg, #2DD4BF 0%, #06B6D4 100%)" }}
            >
              Start a Conversation
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
