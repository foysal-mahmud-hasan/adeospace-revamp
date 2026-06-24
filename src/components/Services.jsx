import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { services } from "../data";
import { useReveal } from "../lib/useReveal";

function ServiceRow({ svc, index, isVisible }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const onMove = (e) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(1200px) rotateX(${-y * 4}deg) rotateY(${x * 6}deg)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "perspective(1200px) rotateX(0) rotateY(0)";
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={() => setOpen((v) => !v)}
      className="border-t py-10 md:py-12 cursor-pointer group"
      style={{
        borderColor: "rgba(13,148,136,0.15)",
        transition: "transform 0.45s cubic-bezier(0.23,1,0.32,1)",
      }}
      initial={{ opacity: 0, y: 30 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: 0.12 * index }}
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-10 items-start">
        <span
          className="font-heading text-5xl md:text-7xl leading-none md:col-span-2 transition-colors duration-300"
          style={{ color: open ? "rgba(13,148,136,0.45)" : "rgba(13,148,136,0.14)" }}
        >
          {svc.num}
        </span>
        <div className="md:col-span-4">
          <h3
            className="font-heading text-2xl md:text-3xl transition-colors duration-300"
            style={{ color: open ? "#0D9488" : "#0F172A" }}
          >
            {svc.title}
          </h3>
          <p className="font-body text-sm mt-2 italic" style={{ color: "#64748B" }}>
            {svc.short}
          </p>
        </div>
        <div className="md:col-span-6">
          <p className="font-body text-sm md:text-base leading-relaxed" style={{ color: "#475569" }}>
            {svc.desc}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {svc.tags.map((tag, i) => (
              <span
                key={i}
                className="font-body text-[10px] px-2.5 py-1"
                style={{
                  color: "#0D9488",
                  border: "1px solid rgba(13,148,136,0.3)",
                  background: "rgba(13,148,136,0.06)",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const [ref, visible] = useReveal(0.08);

  return (
    <section id="services" className="relative py-28 md:py-40 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, #F0FAFA 0%, #E8F7F7 55%, #E4F5F5 100%)" }}
      />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(13,148,136,1) 1px, transparent 1px), linear-gradient(90deg, rgba(13,148,136,1) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      <div ref={ref} className="relative z-10 max-w-6xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span
            className="font-body text-xs font-bold tracking-[0.25em] uppercase"
            style={{ color: "#0D9488" }}
          >
            WHAT WE DO
          </span>
          <h2
            className="font-heading text-4xl sm:text-5xl md:text-6xl tracking-tight mt-4 leading-tight"
            style={{ color: "#0F172A" }}
          >
            Four practices.
            <br />
            One delivery team.
          </h2>
          <p className="font-body text-base mt-4 max-w-2xl leading-relaxed" style={{ color: "#64748B" }}>
            Strategy alone solves nothing. We pair every practice with execution — the same people
            who diagnose it, deliver it.
          </p>
        </motion.div>

        <div className="mt-16 md:mt-20">
          {services.map((svc, i) => (
            <ServiceRow key={svc.num} svc={svc} index={i} isVisible={visible} />
          ))}
          <div className="border-t" style={{ borderColor: "rgba(13,148,136,0.15)" }} />
        </div>
      </div>
    </section>
  );
}
