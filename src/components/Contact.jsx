import { useState } from "react";
import { motion } from "framer-motion";
import { contactSectors, contactDetails } from "../data";
import { useReveal } from "../lib/useReveal";
import { submitContact } from "../lib/submitContact";

const inputClass =
  "peer w-full bg-transparent px-0 py-4 font-body text-base text-white focus:outline-none transition-colors placeholder-transparent";
const labelClass =
  "absolute left-0 top-4 font-body text-sm text-slate-500 transition-all duration-300 peer-focus:top-0 peer-focus:text-xs peer-focus:text-teal-400 peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs pointer-events-none";

export default function Contact() {
  const [ref, visible] = useReveal(0.1);
  const [form, setForm] = useState({
    name: "",
    organisation: "",
    email: "",
    sector: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await submitContact(form);
      setSent(true);
    } catch {
      setError("Something went wrong. Please try again.");
    }
    setLoading(false);
  };

  const textFields = [
    { name: "name", type: "text", label: "Your name *", required: true },
    { name: "organisation", type: "text", label: "Organisation", required: false },
    { name: "email", type: "email", label: "Email *", required: true },
  ];

  return (
    <section
      id="contact"
      className="relative py-32 md:py-40 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #091520 0%, #030B10 100%)" }}
    >
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(32,178,170,0.06) 0%, transparent 70%)" }}
      />
      <div ref={ref} className="relative z-10 max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="font-body text-xs font-bold tracking-[0.25em] text-teal-400 uppercase">
              LET'S TALK
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl tracking-tight text-white mt-4 leading-tight">
              Tell us what
              <br />
              is broken.
            </h2>
            <p className="font-body text-base text-slate-400 mt-6 leading-relaxed max-w-md">
              We do not take every brief. We take the ones we know we can win. If you have a real
              problem, describe it plainly — and we will tell you honestly if we are the right firm to
              fix it.
            </p>
            <div className="mt-12 space-y-5">
              {[contactDetails.email, contactDetails.phone, contactDetails.location].map((line, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: "rgba(32,178,170,0.7)" }} />
                  <span className="font-body text-sm text-slate-400">{line}</span>
                </div>
              ))}
            </div>
            <div
              className="mt-16 p-6 relative"
              style={{ borderLeft: "2px solid rgba(32,178,170,0.3)", background: "rgba(32,178,170,0.03)" }}
            >
              <p className="font-heading text-lg text-slate-300 italic leading-relaxed">
                "We close the distance between a strategy slide and a running system."
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {sent ? (
              <div
                className="h-full flex flex-col items-center justify-center text-center py-20"
                style={{ border: "1px solid rgba(32,178,170,0.25)", background: "rgba(32,178,170,0.03)" }}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                  style={{ background: "rgba(32,178,170,0.1)", border: "1px solid rgba(32,178,170,0.3)" }}
                >
                  <span className="text-2xl text-teal-400">✓</span>
                </div>
                <span className="font-heading text-3xl text-teal-400">Received.</span>
                <p className="font-body text-sm text-slate-400 mt-4 max-w-sm">
                  We will review your message and respond within 48 hours if there is a fit.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-8">
                {textFields.map((field) => (
                  <div
                    key={field.name}
                    className="relative"
                    style={{ borderBottom: "1px solid rgba(32,178,170,0.15)" }}
                  >
                    <input
                      type={field.type}
                      name={field.name}
                      value={form[field.name]}
                      onChange={onChange}
                      required={field.required}
                      placeholder=" "
                      className={inputClass}
                      style={{ caretColor: "rgba(32,178,170,0.8)" }}
                    />
                    <label className={labelClass}>{field.label}</label>
                    <div
                      className="absolute bottom-0 left-0 right-0 h-px scale-x-0 peer-focus:scale-x-100 transition-transform duration-300 origin-left"
                      style={{ background: "rgba(32,178,170,0.7)" }}
                    />
                  </div>
                ))}

                <div className="relative" style={{ borderBottom: "1px solid rgba(32,178,170,0.15)" }}>
                  <select
                    name="sector"
                    value={form.sector}
                    onChange={onChange}
                    className="w-full bg-transparent px-0 py-4 font-body text-base text-white focus:outline-none appearance-none cursor-pointer"
                    style={{ color: form.sector ? "white" : "rgba(100,116,139,0.7)" }}
                  >
                    <option value="" style={{ background: "#091520", color: "#64748b" }}>
                      Sector
                    </option>
                    {contactSectors.map((s) => (
                      <option key={s} value={s} style={{ background: "#091520", color: "white" }}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none">
                    <svg width="12" height="8" viewBox="0 0 12 8" fill="none" stroke="rgba(32,178,170,0.5)" strokeWidth="1.5">
                      <path d="M1 1.5L6 6.5L11 1.5" />
                    </svg>
                  </div>
                </div>

                <div className="relative" style={{ borderBottom: "1px solid rgba(32,178,170,0.15)" }}>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={onChange}
                    required
                    rows={4}
                    placeholder=" "
                    className={inputClass + " resize-none"}
                    style={{ caretColor: "rgba(32,178,170,0.8)" }}
                  />
                  <label className={labelClass}>Tell us what is broken *</label>
                  <div
                    className="absolute bottom-0 left-0 right-0 h-px scale-x-0 peer-focus:scale-x-100 transition-transform duration-300 origin-left"
                    style={{ background: "rgba(32,178,170,0.7)" }}
                  />
                </div>

                {error && <p className="font-body text-sm text-red-400">{error}</p>}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 font-body text-sm font-semibold tracking-wide text-[#030B10] transition-all duration-300 disabled:opacity-50 rounded-sm"
                  style={{
                    background: loading
                      ? "rgba(32,178,170,0.6)"
                      : "linear-gradient(135deg, #2DD4BF 0%, #06B6D4 100%)",
                    boxShadow: loading ? "none" : "0 0 30px rgba(32,178,170,0.3)",
                  }}
                >
                  {loading ? "Sending…" : "Send Message"}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
