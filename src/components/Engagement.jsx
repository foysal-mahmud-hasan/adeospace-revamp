import { motion } from "framer-motion";
import { engagement } from "../data";
import { useReveal } from "../lib/useReveal";

export default function Engagement() {
  const [ref, visible] = useReveal(0.1);

  return (
    <section id="engagement" className="relative py-32 md:py-40 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, #E8F7F7 0%, #F0FAFA 50%, #E6F5F5 100%)" }}
      />
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(13,148,136,0.18), transparent)" }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(13,148,136,0.15), transparent)" }}
      />
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(13,148,136,1) 1px, transparent 1px), linear-gradient(90deg, rgba(13,148,136,1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div ref={ref} className="relative z-10 max-w-6xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="font-body text-xs font-bold tracking-[0.25em] uppercase" style={{ color: "#0D9488" }}>
            HOW TO WORK WITH US
          </span>
          <h2
            className="font-heading text-4xl sm:text-5xl md:text-6xl tracking-tight mt-4 leading-tight"
            style={{ color: "#0F172A" }}
          >
            Engagement models
            <br />
            built around your need.
          </h2>
          <p className="font-body text-base mt-4 max-w-2xl leading-relaxed" style={{ color: "#475569" }}>
            Not every problem needs a six-month engagement. We size the work to what you actually need.
          </p>
        </motion.div>

        <div className="mt-20 space-y-0">
          {engagement.map((model, i) => (
            <motion.div
              key={i}
              className="group border-t py-10 md:py-12 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-center"
              style={{ borderColor: "rgba(13,148,136,0.15)" }}
              initial={{ opacity: 0, x: -20 }}
              animate={visible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * i }}
            >
              <div className="md:col-span-5 flex items-center gap-5">
                <span
                  className="font-heading text-5xl shrink-0 leading-none transition-colors duration-300"
                  style={{ color: "rgba(13,148,136,0.15)" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-heading text-2xl md:text-3xl transition-colors duration-300" style={{ color: "#0F172A" }}>
                  {model.title}
                </h3>
              </div>
              <div className="md:col-span-5">
                <p className="font-body text-sm leading-relaxed" style={{ color: "#64748B" }}>
                  {model.desc}
                </p>
              </div>
              <div className="md:col-span-2 md:text-right">
                <span
                  className="inline-block font-body text-xs px-3 py-1.5 tracking-wide"
                  style={{
                    color: "#0D9488",
                    border: "1px solid rgba(13,148,136,0.3)",
                    background: "rgba(13,148,136,0.06)",
                  }}
                >
                  {model.duration}
                </span>
              </div>
            </motion.div>
          ))}
          <div className="border-t" style={{ borderColor: "rgba(13,148,136,0.15)" }} />
        </div>
      </div>
    </section>
  );
}
