import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { impactStats } from "../data";
import { useReveal } from "../lib/useReveal";

function StatNumber({ value, suffix, delay, isVisible }) {
  const [progress, setProgress] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (!isVisible || started.current) return;
    started.current = true;
    const duration = 2000;
    const timer = setTimeout(() => {
      const start = performance.now();
      const step = (now) => {
        const t = Math.min((now - start) / duration, 1);
        setProgress(1 - Math.pow(1 - t, 4));
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, delay * 1000);
    return () => clearTimeout(timer);
  }, [isVisible, delay]);

  return (
    <>
      {Math.round(value * progress)}
      {suffix}
    </>
  );
}

export default function Stats() {
  const [ref, visible] = useReveal(0.08);

  return (
    <section
      className="relative py-28 md:py-40 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #091520 0%, #050F14 100%)" }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(32,178,170,0.25), transparent)" }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 70% 50%, rgba(32,178,170,0.04) 0%, transparent 60%)" }}
      />
      <div ref={ref} className="relative z-10 max-w-6xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-20"
        >
          <span className="font-body text-xs font-bold tracking-[0.25em] text-teal-400 uppercase">
            MEASURED IMPACT
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl tracking-tight text-white mt-4 leading-tight">
            Not projections.
            <br />
            <em className="not-italic" style={{ color: "rgba(45,212,191,0.85)" }}>
              Proof.
            </em>
          </h2>
          <p className="font-body text-base text-slate-400 mt-5 max-w-xl leading-relaxed">
            Every number below is drawn from a real engagement, a real client, and a real market. No
            averages. No estimates. No slide decks.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {impactStats.map((stat, i) => (
            <motion.div
              key={i}
              className="group relative overflow-hidden p-8 md:p-10"
              initial={{ opacity: 0, y: 28 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.08 * i }}
              style={{
                background: "linear-gradient(135deg, rgba(9,21,32,0.85) 0%, rgba(5,15,20,0.95) 100%)",
                border: "1px solid rgba(32,178,170,0.1)",
                borderRadius: "4px",
              }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                style={{ background: "radial-gradient(ellipse at top left, rgba(32,178,170,0.08) 0%, transparent 65%)" }}
              />
              <div
                className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: "linear-gradient(90deg, transparent, rgba(32,178,170,0.7), transparent)" }}
              />
              <div className="relative">
                <div
                  className="font-heading text-5xl md:text-6xl lg:text-7xl text-white leading-none tabular-nums"
                  style={{ letterSpacing: "-0.03em" }}
                >
                  <StatNumber value={stat.value} suffix={stat.suffix} delay={0.12 * i} isVisible={visible} />
                </div>
                <div
                  className="font-body text-[10px] font-bold tracking-[0.22em] uppercase mt-4 mb-3"
                  style={{ color: "rgba(45,212,191,0.8)" }}
                >
                  {stat.label}
                </div>
                <div className="w-8 h-px mb-4" style={{ background: "rgba(32,178,170,0.3)" }} />
                <p className="font-body text-sm text-slate-400 leading-relaxed">{stat.context}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
