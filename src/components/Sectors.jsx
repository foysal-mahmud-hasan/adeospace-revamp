import { motion } from "framer-motion";
import { sectors } from "../data";
import { useReveal } from "../lib/useReveal";

export default function Sectors() {
  const [ref, visible] = useReveal(0.1);

  return (
    <section id="sectors" className="relative py-32 md:py-40 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, #F0FAFA 0%, #E8F7F7 50%, #E4F5F5 100%)" }}
      />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(13,148,136,1) 1px, transparent 1px), linear-gradient(90deg, rgba(13,148,136,1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(13,148,136,0.2), transparent)" }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(13,148,136,0.15), transparent)" }}
      />
      <div ref={ref} className="relative z-10 max-w-6xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="font-body text-xs font-bold tracking-[0.25em] uppercase" style={{ color: "#0D9488" }}>
            WHERE WE OPERATE
          </span>
          <h2
            className="font-heading text-4xl sm:text-5xl md:text-6xl tracking-tight mt-4 leading-tight"
            style={{ color: "#0F172A" }}
          >
            Six sectors.
            <br />
            Real depth in each.
          </h2>
          <p className="font-body text-base mt-4 max-w-2xl leading-relaxed" style={{ color: "#475569" }}>
            We do not generalise. Every sector comes with track record, not just appetite.
          </p>
        </motion.div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {sectors.map((sector, i) => (
            <motion.div
              key={i}
              className="group relative overflow-hidden rounded-xl transition-all duration-500 hover:-translate-y-1"
              initial={{ opacity: 0, y: 20 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.08 * i }}
              style={{
                background: "rgba(255,255,255,0.8)",
                border: "1px solid rgba(13,148,136,0.15)",
                backdropFilter: "blur(12px)",
                boxShadow: "0 4px 24px rgba(13,148,136,0.06), 0 1px 4px rgba(0,0,0,0.03)",
              }}
            >
              <div
                className="absolute top-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
                style={{ background: "linear-gradient(90deg, #0D9488, #06B6D4)" }}
              />
              <div className="p-8">
                <div
                  className="w-10 h-10 flex items-center justify-center mb-6 rounded-lg"
                  style={{ background: "rgba(13,148,136,0.08)", border: "1px solid rgba(13,148,136,0.2)" }}
                >
                  <div className="w-3 h-3 rounded-full" style={{ background: "#0D9488" }} />
                </div>
                <h3 className="font-heading text-xl transition-colors duration-300" style={{ color: "#0F172A" }}>
                  {sector.title}
                </h3>
                <p className="font-body text-sm mt-3 leading-relaxed" style={{ color: "#64748B" }}>
                  {sector.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
