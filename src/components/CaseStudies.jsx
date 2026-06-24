import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { caseStudies, training } from "../data";
import { useReveal } from "../lib/useReveal";

// Counts up to a numeric target (handles £ prefix and trailing %/+/etc).
function CountUp({ target, isVisible }) {
  const [display, setDisplay] = useState("—");
  const started = useRef(false);

  useEffect(() => {
    if (!isVisible || started.current) return;
    started.current = true;
    const match = target.match(/^([£]?)([0-9.]+)(.*)$/);
    if (!match) {
      setDisplay(target);
      return;
    }
    const prefix = match[1];
    const num = parseFloat(match[2]);
    const suffix = match[3];
    const steps = 50;
    let step = 0;
    const id = setInterval(() => {
      step++;
      const current = Math.min(num, (num / steps) * step);
      setDisplay(prefix + (Number.isInteger(num) ? Math.round(current) : current.toFixed(1)) + suffix);
      if (step >= steps) clearInterval(id);
    }, 1800 / steps);
    return () => clearInterval(id);
  }, [isVisible, target]);

  return <>{display}</>;
}

// Card with a perspective tilt that follows the cursor.
function TiltCard({ children, onClick, style }) {
  const ref = useRef(null);
  const onMove = (e) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 7}deg) scale(1.015) translateY(-4px)`;
  };
  const onLeave = () => {
    if (ref.current)
      ref.current.style.transform = "perspective(900px) rotateY(0) rotateX(0) scale(1) translateY(0)";
  };
  return (
    <div
      ref={ref}
      onClick={onClick}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="cursor-pointer"
      style={{ ...style, transition: "transform 0.5s cubic-bezier(0.23,1,0.32,1), box-shadow 0.4s ease" }}
    >
      {children}
    </div>
  );
}

export default function CaseStudies() {
  const [ref, visible] = useReveal(0.05);
  const [selected, setSelected] = useState(null);
  const toggle = (i) => setSelected(selected === i ? null : i);
  const active = selected !== null ? caseStudies[selected] : null;

  return (
    <section
      id="case-studies"
      className="relative py-24 md:py-36 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #050F14 0%, #091520 60%, #050F14 100%)" }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 30% 50%, rgba(32,178,170,0.04) 0%, transparent 60%)" }}
      />
      <div ref={ref} className="relative z-10 max-w-6xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-12 md:mb-16"
        >
          <span className="font-body text-xs font-bold tracking-[0.25em] text-teal-400 uppercase">
            CASE STUDIES
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl tracking-tight text-white mt-4 leading-tight">
            The work,
            <br />
            in detail.
          </h2>
          <p className="font-body text-base text-slate-400 mt-4 max-w-xl leading-relaxed">
            Select a case to read the full story — the real problem, what we found, what we did, and
            the numbers that came out.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
          {caseStudies.map((cs, i) => (
            <motion.div
              key={cs.id}
              initial={{ opacity: 0, y: 30 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 * i }}
            >
              <TiltCard
                onClick={() => toggle(i)}
                style={{
                  background:
                    selected === i
                      ? `linear-gradient(135deg, ${cs.accentColor}10, rgba(9,21,32,0.95))`
                      : "rgba(9,21,32,0.85)",
                  border: `1px solid ${selected === i ? cs.accentColor + "50" : "rgba(32,178,170,0.1)"}`,
                  boxShadow:
                    selected === i
                      ? `0 0 40px ${cs.accentColor}15, 0 8px 32px rgba(0,0,0,0.4)`
                      : "0 4px 16px rgba(0,0,0,0.3)",
                  borderRadius: "4px",
                  overflow: "hidden",
                }}
              >
                <div style={{ height: "3px", background: cs.accentColor }} />
                <div className="p-6 md:p-8">
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="font-body text-[10px] font-bold tracking-widest uppercase"
                      style={{ color: cs.accentColor }}
                    >
                      {cs.category}
                    </span>
                    <span className="font-body text-[10px] text-slate-600">{cs.year}</span>
                  </div>
                  <h3 className="font-heading text-2xl md:text-3xl text-white">{cs.brand}</h3>
                  <div
                    className="font-heading text-4xl md:text-5xl mt-3 tabular-nums"
                    style={{ color: cs.accentColor, letterSpacing: "-0.03em" }}
                  >
                    <CountUp target={cs.metrics[0].value} isVisible={visible} />
                  </div>
                  <div className="font-body text-[10px] text-slate-600 uppercase tracking-widest mt-0.5">
                    {cs.metrics[0].label}
                  </div>
                  <p className="font-body text-sm text-slate-400 mt-3 leading-relaxed italic">
                    {cs.tagline}
                  </p>
                  <div className="mt-5 flex items-center gap-2">
                    <div className="w-4 h-px" style={{ background: cs.accentColor }} />
                    <span className="font-body text-[11px] font-semibold" style={{ color: cs.accentColor }}>
                      {selected === i ? "Close story ↑" : "Read the story →"}
                    </span>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {active && (
            <motion.div
              key={selected}
              initial={{ height: 0, opacity: 0, y: -10 }}
              animate={{ height: "auto", opacity: 1, y: 0 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="overflow-hidden"
            >
              <div
                className="mt-5 rounded-2xl overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${active.accentColor}08, rgba(9,21,32,0.98))`,
                  border: `1px solid ${active.accentColor}25`,
                }}
              >
                <div
                  className="h-0.5 w-full"
                  style={{ background: `linear-gradient(90deg, ${active.accentColor}, ${active.accentColor}40, transparent)` }}
                />
                <div className="p-8 md:p-12">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                    <div className="space-y-7">
                      {[
                        { h: "THE CHALLENGE", t: active.challenge },
                        { h: "WHAT WE FOUND", t: active.insight },
                        { h: "WHAT WE DID", t: active.response },
                      ].map((block) => (
                        <div key={block.h}>
                          <h4
                            className="font-body text-[10px] font-bold tracking-[0.22em] uppercase mb-3"
                            style={{ color: active.accentColor }}
                          >
                            {block.h}
                          </h4>
                          <p className="font-body text-sm text-slate-300 leading-relaxed">{block.t}</p>
                        </div>
                      ))}
                    </div>
                    <div className="space-y-6">
                      <div className="grid grid-cols-3 gap-3">
                        {active.metrics.map((m, i) => (
                          <div
                            key={i}
                            className="text-center p-4 rounded-xl"
                            style={{ background: `${active.accentColor}08`, border: `1px solid ${active.accentColor}15` }}
                          >
                            <div
                              className="font-heading text-2xl md:text-3xl tabular-nums"
                              style={{ color: active.accentColor, letterSpacing: "-0.02em" }}
                            >
                              <CountUp target={m.value} isVisible={visible} />
                            </div>
                            <p className="font-body text-[9px] text-slate-500 mt-1 leading-tight">{m.label}</p>
                          </div>
                        ))}
                      </div>
                      <div className="space-y-3 pt-2" style={{ borderTop: `1px solid ${active.accentColor}15` }}>
                        {active.process.map((p, i) => (
                          <div key={i} className="flex gap-3">
                            <div
                              className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 font-body text-[9px] font-bold mt-0.5"
                              style={{
                                background: `${active.accentColor}15`,
                                color: active.accentColor,
                                border: `1px solid ${active.accentColor}30`,
                              }}
                            >
                              0{i + 1}
                            </div>
                            <div>
                              <span className="font-body text-xs font-semibold text-white">{p.phase}</span>
                              <p className="font-body text-xs text-slate-500 mt-0.5 leading-relaxed">{p.text}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-16 md:mt-20"
        >
          <span className="font-body text-[10px] font-bold tracking-[0.25em] text-teal-400 uppercase">
            TRAINING & CAPABILITY
          </span>
          <h3 className="font-heading text-2xl md:text-3xl text-white mt-3 mb-8">
            Organisations we have trained.
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {training.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={visible ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.55 + 0.08 * i }}
                className="p-5 rounded-xl"
                style={{ background: "rgba(9,21,32,0.7)", border: "1px solid rgba(32,178,170,0.08)" }}
              >
                <div className="w-6 h-0.5 mb-3" style={{ background: t.accentColor }} />
                <span
                  className="font-body text-[9px] tracking-widest uppercase font-bold"
                  style={{ color: t.accentColor }}
                >
                  {t.category}
                </span>
                <h4 className="font-heading text-base text-white mt-1 mb-2">{t.brand}</h4>
                <p className="font-body text-xs text-slate-500 leading-relaxed">{t.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
