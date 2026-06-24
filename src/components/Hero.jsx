import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { heroWords, heroStats } from "../data";
import { scrollToSection } from "../lib/useReveal";

// A single animated counter in the hero stat bar.
function StatCounter({ value, suffix = "", prefix = "", label, delay, isVisible }) {
  const [progress, setProgress] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (!isVisible || started.current) return;
    started.current = true;
    const duration = 2800;
    const timer = setTimeout(() => {
      const start = performance.now();
      const step = (now) => {
        const t = Math.min((now - start) / duration, 1);
        setProgress(t === 1 ? 1 : 1 - Math.pow(2, -10 * t));
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, delay * 1000);
    return () => clearTimeout(timer);
  }, [isVisible, delay]);

  return (
    <motion.div
      className="flex flex-col items-center justify-center px-2 py-4"
      initial={{ opacity: 0, y: 28, filter: "blur(12px)" }}
      animate={isVisible ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{ type: "spring", stiffness: 120, damping: 16, delay }}
    >
      <div
        className="font-heading text-2xl sm:text-3xl text-white tabular-nums"
        style={{ letterSpacing: "-0.02em" }}
      >
        {prefix}
        {Math.round(value * progress)}
        {suffix}
      </div>
      <div className="font-body text-[9px] sm:text-[10px] text-slate-500 mt-1 uppercase tracking-widest text-center">
        {label}
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const [visible, setVisible] = useState(false);
  const statsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  const go = (selector) => scrollToSection(selector);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{
        background: "linear-gradient(160deg, #030B10 0%, #050F14 55%, #091520 100%)",
      }}
    >
      <div
        className="absolute top-1/4 right-1/3 w-72 h-72 md:w-[700px] md:h-[700px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(32,178,170,0.08) 0%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-1/4 left-1/4 w-64 h-64 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(6,182,212,0.04) 0%, transparent 70%)" }}
      />
      <div
        className="absolute inset-0 opacity-[0.018] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(32,178,170,1) 1px, transparent 1px), linear-gradient(90deg, rgba(32,178,170,1) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-10 flex-1 flex flex-col justify-center pt-32 md:pt-28 pb-12 md:pb-16">
        <motion.div
          className="flex items-center gap-3 mb-10 flex-wrap"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
        >
          {heroWords.map((word, i) => (
            <motion.span
              key={word}
              className="font-body text-xs md:text-sm font-semibold tracking-[0.18em]"
              style={{
                color:
                  i === 2 ? "#2DD4BF" : i === 0 ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.3)",
              }}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.08 + i * 0.1, duration: 0.5 }}
            >
              {word}
            </motion.span>
          ))}
        </motion.div>

        <div className="overflow-hidden">
          <motion.h1
            className="font-heading tracking-tight text-white leading-[1.06]"
            style={{ fontSize: "clamp(2.2rem, 6.5vw, 5.5rem)" }}
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            Most consultancies
            <br className="hidden sm:block" /> deliver a strategy.
          </motion.h1>
        </div>

        <div className="overflow-hidden mt-2">
          <motion.h1
            className="font-heading tracking-tight leading-[1.06]"
            style={{ fontSize: "clamp(2.2rem, 6.5vw, 5.5rem)", color: "rgba(45,212,191,0.92)" }}
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
          >
            We deliver the result.
          </motion.h1>
        </div>

        <motion.p
          className="font-body text-base md:text-lg text-slate-400 mt-8 max-w-xl leading-relaxed"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          AdeoSpace diagnoses what is actually broken, designs the right response, and builds it —
          same team from brief to result. No handoffs. No excuses.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 mt-10"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.75 }}
        >
          <button
            onClick={() => go("#contact")}
            className="px-8 py-4 font-body text-sm font-semibold text-[#030B10] btn-3d rounded-sm"
            style={{ background: "linear-gradient(135deg, #2DD4BF 0%, #06B6D4 100%)" }}
          >
            Tell Us What Is Broken
          </button>
          <button
            onClick={() => go("#case-studies")}
            className="px-8 py-4 font-body text-sm font-semibold text-slate-300 transition-all duration-300 hover:text-white rounded-sm"
            style={{ border: "1px solid rgba(255,255,255,0.09)", background: "rgba(255,255,255,0.025)" }}
          >
            See the Work →
          </button>
        </motion.div>

        <motion.button
          onClick={() => go("#approach")}
          className="mt-16 self-start flex items-center gap-2 text-slate-600 hover:text-teal-400 transition-colors duration-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
        >
          <span className="font-body text-xs tracking-widest uppercase">Scroll</span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          >
            ↓
          </motion.span>
        </motion.button>
      </div>

      <div
        ref={statsRef}
        className="relative z-10 w-full"
        style={{
          borderTop: "1px solid rgba(32,178,170,0.1)",
          background: "rgba(3,11,16,0.75)",
          backdropFilter: "blur(24px)",
        }}
      >
        <div className="max-w-6xl mx-auto px-4 md:px-10 py-1">
          <div className="grid grid-cols-3 md:grid-cols-6 divide-x divide-white/[0.04]">
            {heroStats.map((stat, i) => (
              <StatCounter key={i} {...stat} isVisible={visible} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
