import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ecosystem } from "../data";
import { useReveal } from "../lib/useReveal";

export default function Ecosystem() {
  const [ref, visible] = useReveal(0.1);
  const mother = ecosystem[0];
  const sisters = [ecosystem[1], ecosystem[2]];

  return (
    <section className="relative py-32 md:py-40 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, #F0FAFA 0%, #E0F5F5 50%, #F0FAFA 100%)" }}
      />
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(13,148,136,0.2), transparent)" }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(13,148,136,0.2), transparent)" }}
      />
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(13,148,136,1) 1px, transparent 1px), linear-gradient(90deg, rgba(13,148,136,1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div ref={ref} className="relative z-10 max-w-6xl mx-auto px-6 md:px-10">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 40 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="font-body text-xs font-bold tracking-[0.25em] uppercase" style={{ color: "#0D9488" }}>
            INSTITUTIONAL LINEAGE
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl tracking-tight mt-4" style={{ color: "#0F172A" }}>
            Part of a larger ecosystem.
          </h2>
          <p className="font-body text-base mt-4 max-w-2xl mx-auto leading-relaxed" style={{ color: "#475569" }}>
            AdeoSpace is the strategy-and-execution arm of the Velondra Group — operating alongside
            specialised ventures in creative production, agentic AI, and revenue intelligence.
          </p>
        </motion.div>

        <motion.div
          className="mt-20 relative overflow-hidden rounded-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{
            background: "rgba(255,255,255,0.85)",
            border: "1px solid rgba(13,148,136,0.2)",
            backdropFilter: "blur(20px)",
            boxShadow: "0 20px 60px rgba(13,148,136,0.12), 0 4px 16px rgba(0,0,0,0.06)",
          }}
        >
          <div
            className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
            style={{ background: "linear-gradient(90deg, #2DD4BF, #06B6D4, #0EA5E9)" }}
          />
          <div className="p-10 md:p-14 md:flex items-center gap-16">
            <div className="md:w-1/3 flex items-center justify-center mb-8 md:mb-0">
              <div
                className="p-6 rounded-xl"
                style={{ background: "rgba(255,255,255,0.9)", border: "1px solid rgba(13,148,136,0.15)" }}
              >
                <img src={mother.logo} alt="Velondra Studio" className="w-44 h-auto object-contain" />
              </div>
            </div>
            <div className="md:w-2/3">
              <span className="font-body text-xs tracking-[0.2em] uppercase font-bold" style={{ color: "#0D9488" }}>
                {mother.tag}
              </span>
              <h3 className="font-heading text-3xl md:text-4xl mt-3" style={{ color: "#0F172A" }}>
                {mother.name}
              </h3>
              <p className="font-body text-base mt-4 leading-relaxed max-w-xl" style={{ color: "#475569" }}>
                {mother.desc}
              </p>
              <a
                href={mother.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-6 font-body text-sm font-semibold transition-colors group"
                style={{ color: "#0D9488" }}
              >
                {mother.display}
                <ArrowUpRight
                  size={13}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </a>
            </div>
          </div>
        </motion.div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {sisters.map((venture, i) => (
            <motion.div
              key={venture.name}
              className="relative overflow-hidden rounded-2xl transition-all duration-500 hover:-translate-y-1"
              initial={{ opacity: 0, y: 30 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.35 + 0.15 * i }}
              style={{
                background: "rgba(255,255,255,0.82)",
                border: "1px solid rgba(13,148,136,0.18)",
                backdropFilter: "blur(20px)",
                boxShadow: "0 8px 40px rgba(13,148,136,0.1), 0 2px 8px rgba(0,0,0,0.04)",
              }}
            >
              <div
                className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
                style={{ background: "linear-gradient(90deg, #2DD4BF, #06B6D4)" }}
              />
              <div className="p-8 md:p-10">
                <span className="font-body text-xs tracking-[0.15em] uppercase font-semibold" style={{ color: "#64748B" }}>
                  {venture.tag}
                </span>
                <div className="mt-5 h-10 flex items-center">
                  <img
                    src={venture.logo}
                    alt={venture.name}
                    className="max-h-9 max-w-[200px] w-auto object-contain"
                    style={{ mixBlendMode: "multiply" }}
                  />
                </div>
                <p className="font-body text-sm mt-4 leading-relaxed" style={{ color: "#475569" }}>
                  {venture.desc}
                </p>
                <a
                  href={venture.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-5 font-body text-sm font-semibold transition-colors group"
                  style={{ color: "#0D9488" }}
                >
                  {venture.display}
                  <ArrowUpRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
