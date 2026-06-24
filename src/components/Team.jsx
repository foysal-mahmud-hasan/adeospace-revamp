import { useCallback, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";
import { team, teamTabs } from "../data";
import { useReveal } from "../lib/useReveal";

function MemberCard({ member, index, isVisible }) {
  const [tab, setTab] = useState(0);
  const ref = useRef(null);

  const onMove = useCallback((e) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(800px) rotateY(${x * 12}deg) rotateX(${-y * 9}deg) translateY(-8px) scale(1.02)`;
    ref.current.style.boxShadow = `${x * 8}px ${-y * 8}px 40px rgba(32,178,170,0.12), 0 20px 50px rgba(0,0,0,0.5)`;
  }, []);

  const onLeave = useCallback(() => {
    if (!ref.current) return;
    ref.current.style.transform = "perspective(800px) rotateY(0) rotateX(0) translateY(0) scale(1)";
    ref.current.style.boxShadow = "0 4px 16px rgba(0,0,0,0.3)";
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.1 * index }}
    >
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="overflow-hidden"
        style={{
          borderRadius: "4px",
          border: "1px solid rgba(32,178,170,0.1)",
          boxShadow: "0 4px 16px rgba(0,0,0,0.3)",
          transition: "transform 0.55s cubic-bezier(0.23,1,0.32,1), box-shadow 0.4s ease",
          transformStyle: "preserve-3d",
        }}
      >
        <div className="relative overflow-hidden bg-[#0D1F2D]" style={{ aspectRatio: "4/5" }}>
          <img
            src={member.photo}
            alt={member.name}
            className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
            loading="lazy"
          />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(to top, #050F14 0%, rgba(5,15,20,0.3) 55%, transparent 100%)" }}
          />
        </div>
        <div className="p-4 md:p-5" style={{ background: "linear-gradient(180deg, #0D1F2D 0%, #091520 100%)" }}>
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="font-heading text-base md:text-lg text-white leading-tight">{member.name}</h3>
              <p className="font-body text-[10px] text-teal-400 mt-0.5 leading-tight">
                {member.title} — {member.sub}
              </p>
            </div>
            <a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
              style={{ background: "rgba(32,178,170,0.1)", border: "1px solid rgba(32,178,170,0.25)" }}
              onClick={(e) => e.stopPropagation()}
            >
              <Linkedin size={11} className="text-teal-400" />
            </a>
          </div>
          <p className="font-body text-[11px] text-slate-400 mt-2 leading-relaxed line-clamp-2">{member.bio}</p>
          <div className="flex mt-3 border-b" style={{ borderColor: "rgba(32,178,170,0.1)" }}>
            {teamTabs.map((t, i) => (
              <button
                key={t.key}
                onClick={() => setTab(i)}
                className="flex-1 pb-2 font-body text-[9px] tracking-widest uppercase font-semibold transition-all duration-200"
                style={{
                  color: tab === i ? "#2DD4BF" : "#475569",
                  borderBottom: tab === i ? "2px solid #2DD4BF" : "2px solid transparent",
                  marginBottom: "-1px",
                }}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="mt-2 min-h-[52px] flex flex-wrap gap-1">
            {member[teamTabs[tab].key].map((item, i) => (
              <span
                key={i}
                className="font-body text-[9px] text-teal-300/60 px-1.5 py-0.5"
                style={{ border: "1px solid rgba(32,178,170,0.2)", background: "rgba(32,178,170,0.03)" }}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Team() {
  const [ref, visible] = useReveal(0.05);

  return (
    <section
      id="team"
      className="relative py-28 md:py-40 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #050F14 0%, #091520 100%)" }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 55%, rgba(32,178,170,0.05) 0%, transparent 65%)" }}
      />
      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-14 md:mb-20"
        >
          <span className="font-body text-xs font-bold tracking-[0.25em] text-teal-400 uppercase">
            THE CONSULTANTS
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl tracking-tight text-white mt-4 leading-tight max-w-3xl">
            The people who will
            <br />
            actually do the work.
          </h2>
          <p className="font-body text-base text-slate-400 mt-5 max-w-2xl leading-relaxed">
            Every engagement is led by the partner who diagnosed it. No handoffs to a junior team
            after the proposal. You work with us — start to finish.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-5">
          {team.map((member, i) => (
            <MemberCard key={member.name} member={member} index={i} isVisible={visible} />
          ))}
        </div>
      </div>
    </section>
  );
}
