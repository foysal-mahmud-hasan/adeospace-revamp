import { motion } from "framer-motion";
import { clientRow1, clientRow2, clientRow3, clientRow4 } from "../data";
import { useReveal } from "../lib/useReveal";

function Marquee({ items, direction = "normal", speed = "45s" }) {
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden py-2">
      <div
        className="inline-flex items-center"
        style={{ animation: `marquee ${speed} linear infinite`, animationDirection: direction }}
      >
        {doubled.map((item, i) => (
          <div
            key={i}
            className="mx-3 shrink-0 flex items-center justify-center group"
            style={{ width: "188px", height: "88px" }}
          >
            <div
              className="flex items-center justify-center w-full h-full px-5 py-3 rounded-xl transition-all duration-300 group-hover:shadow-lg"
              style={{
                background: "rgba(255,255,255,0.94)",
                border: "1px solid rgba(13,148,136,0.12)",
                boxShadow: "0 2px 16px rgba(0,0,0,0.05)",
              }}
            >
              <img
                src={item.url}
                alt={item.name}
                className="max-h-14 max-w-[148px] w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-105"
                style={{ mixBlendMode: "multiply" }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Clients() {
  const [ref, visible] = useReveal(0.1);

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, #E8F7F7 0%, #F2FAFA 50%, #E6F5F5 100%)" }}
      />
      <div
        className="absolute left-0 top-0 bottom-0 w-16 md:w-24 z-10 pointer-events-none"
        style={{ background: "linear-gradient(90deg, #EBF8F8, transparent)" }}
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-16 md:w-24 z-10 pointer-events-none"
        style={{ background: "linear-gradient(-90deg, #EBF8F8, transparent)" }}
      />
      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span
            className="font-body text-xs font-bold tracking-[0.25em] uppercase"
            style={{ color: "#0D9488" }}
          >
            PREVIOUS CLIENTELE
          </span>
          <h2
            className="font-heading text-3xl sm:text-4xl md:text-5xl tracking-tight mt-4"
            style={{ color: "#0F172A" }}
          >
            Trusted by those who
            <br className="hidden sm:block" /> don't tolerate average.
          </h2>
          <p
            className="font-body text-sm md:text-base mt-4 max-w-xl mx-auto leading-relaxed"
            style={{ color: "#64748B" }}
          >
            50+ brands across fashion, fintech, FMCG, media, telecom, and development. Five
            continents. The breadth is deliberate — every sector makes us sharper in the next.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={visible ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <Marquee items={clientRow1} speed="52s" />
          <Marquee items={clientRow2} direction="reverse" speed="47s" />
          <Marquee items={clientRow3} speed="57s" />
          <Marquee items={clientRow4} direction="reverse" speed="50s" />
        </motion.div>
      </div>
    </section>
  );
}
