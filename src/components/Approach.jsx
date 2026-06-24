import { motion } from "framer-motion";
import { approach } from "../data";
import { useReveal } from "../lib/useReveal";

export default function Approach() {
  const [ref, visible] = useReveal(0.1);

  return (
    <section
      id="approach"
      className="relative py-28 md:py-40 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #091520 0%, #050F14 100%)" }}
    >
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(13,148,136,0.2), transparent)" }}
      />
      <div ref={ref} className="relative z-10 max-w-6xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="font-body text-xs font-bold tracking-[0.25em] text-teal-400 uppercase">
            HOW WE WORK
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl tracking-tight text-white mt-4 leading-tight">
            A four-phase method.
            <br />
            The same team, every step.
          </h2>
          <p className="font-body text-base md:text-lg text-slate-400 mt-6 max-w-2xl leading-relaxed">
            Most firms diagnose well. Very few execute. Almost none stay to see the results. We built
            our method around one principle: the strategy and the delivery belong in the same hands.
          </p>
        </motion.div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-6">
          {approach.map((phase, i) => (
            <motion.div
              key={phase.num}
              className="relative overflow-hidden group"
              initial={{ opacity: 0, y: 30 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.15 * i }}
              style={{
                background:
                  "linear-gradient(135deg, rgba(9,21,32,0.9) 0%, rgba(5,15,20,0.95) 100%)",
                border: "1px solid rgba(32,178,170,0.1)",
                borderRadius: "4px",
              }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                style={{
                  background:
                    "radial-gradient(ellipse at top left, rgba(32,178,170,0.06) 0%, transparent 60%)",
                }}
              />
              <div
                className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(32,178,170,0.6), transparent)",
                }}
              />
              <div className="relative p-8 md:p-10">
                <div className="flex items-start justify-between">
                  <span className="font-heading text-7xl text-teal-900/60 leading-none group-hover:text-teal-800/80 transition-colors duration-500">
                    {phase.num}
                  </span>
                  <span
                    className="font-body text-xs tracking-wider text-teal-400 uppercase px-3 py-1.5"
                    style={{
                      border: "1px solid rgba(32,178,170,0.25)",
                      background: "rgba(32,178,170,0.05)",
                    }}
                  >
                    {phase.duration}
                  </span>
                </div>
                <h3 className="font-heading text-3xl text-white mt-4 group-hover:text-teal-100 transition-colors duration-300">
                  {phase.title}
                </h3>
                <p className="font-body text-base text-slate-400 mt-4 leading-relaxed">
                  {phase.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
