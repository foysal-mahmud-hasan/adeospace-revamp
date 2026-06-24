import { ArrowUpRight } from "lucide-react";
import Logo from "./Logo";
import { navLinks, ventureLinks, contactDetails } from "../data";
import { scrollToSection } from "../lib/useReveal";

export default function Footer() {
  const go = (e, href) => {
    e.preventDefault();
    scrollToSection(href);
  };

  return (
    <footer className="relative" style={{ background: "#030B10", borderTop: "1px solid rgba(32,178,170,0.1)" }}>
      <div
        className="w-full h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(32,178,170,0.4), transparent)" }}
      />
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <a href="#hero" onClick={(e) => go(e, "#hero")}>
              <Logo height={36} />
            </a>
            <p className="font-body text-sm text-slate-500 mt-4 leading-relaxed max-w-sm">
              Strategy-and-execution consultancy for commercial enterprises and development
              institutions. We diagnose, design, deploy, and drive.
            </p>
            <p className="font-body text-sm text-slate-500 mt-4">
              Part of the <span className="text-teal-400">Velondra Group</span>.
            </p>
            <div className="mt-6 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
              <span className="font-body text-xs text-slate-500">{contactDetails.location}</span>
            </div>
          </div>

          <div>
            <span className="font-body text-xs font-semibold tracking-[0.2em] text-slate-600 uppercase">
              Navigate
            </span>
            <div className="mt-6 flex flex-col gap-3">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={(e) => go(e, l.href)}
                  className="font-body text-sm text-slate-500 hover:text-teal-400 transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <span className="font-body text-xs font-semibold tracking-[0.2em] text-slate-600 uppercase">
              Ecosystem
            </span>
            <div className="mt-6 flex flex-col gap-3">
              {ventureLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-sm text-slate-500 hover:text-teal-400 transition-colors inline-flex items-center gap-1.5 group"
                >
                  {l.label}
                  <ArrowUpRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              ))}
            </div>
            <div className="mt-8">
              <span className="font-body text-xs font-semibold tracking-[0.2em] text-slate-600 uppercase">
                Get in touch
              </span>
              <p className="font-body text-sm text-slate-500 mt-3">{contactDetails.email}</p>
              <p className="font-body text-sm text-slate-500 mt-1">{contactDetails.phone}</p>
            </div>
          </div>
        </div>

        <div
          className="mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(32,178,170,0.08)" }}
        >
          <span className="font-body text-xs text-slate-600">
            © 2026 AdeoSpace. Part of the Velondra Group. All rights reserved.
          </span>
          <span className="font-body text-xs text-slate-700">Dhaka · London · Melbourne</span>
        </div>
      </div>
    </footer>
  );
}
