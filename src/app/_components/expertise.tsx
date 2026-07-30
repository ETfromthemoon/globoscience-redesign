"use client";

import { useEffect, useRef, useState } from "react";

const EXPERTISE = [
  {
    code: "01",
    title: "Cell & Gene",
    eyebrow: "Living medicines",
    description: "CAR-T, TCR, NK, AAV, lentiviral, and CRISPR programs built for regulatory scrutiny from first-in-human through approval.",
    signals: ["CAR-T / TCR / NK", "AAV & lentiviral", "CRISPR strategy"],
  },
  {
    code: "02",
    title: "Rare Disease",
    eyebrow: "Accelerated pathways",
    description: "Orphan designation and evidence strategies designed around small populations, urgent need, and complex benefit-risk decisions.",
    signals: ["Orphan designation", "Natural history", "Accelerated approval"],
  },
  {
    code: "03",
    title: "Biologics",
    eyebrow: "Complex modalities",
    description: "Integrated development for monoclonal antibodies, fusion proteins, biosimilars, immunotherapies, and advanced tissue products.",
    signals: ["Monoclonal antibodies", "Immunotherapy", "Advanced tissue"],
  },
  {
    code: "04",
    title: "Devices & Combinations",
    eyebrow: "Convergent systems",
    description: "Cross-center strategy for devices and drug-device or biologic-device combinations, from classification through market authorization.",
    signals: ["510(k) / De Novo", "PMA strategy", "Combination products"],
  },
];

export default function Expertise() {
  const [active, setActive] = useState(0);
  const revealRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = revealRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && entry.target.classList.add("is-visible"),
      { threshold: 0.08 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const selected = EXPERTISE[active];

  return (
    <section id="expertise" className="grain relative overflow-hidden bg-ink py-[var(--space-section)] text-white">
      <div className="hairline-grid absolute inset-0 opacity-45" />
      <div className="pointer-events-none absolute -right-40 top-1/3 h-[600px] w-[600px] rounded-full bg-brand/[0.07] blur-[100px]" />

      <div className="shell relative z-10">
        <header className="mb-16 grid items-end gap-10 border-b border-white/10 pb-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <span className="eyebrow mb-7">Fields of intelligence</span>
            <h2 className="display-serif max-w-[11ch] text-[clamp(3.7rem,7vw,7.4rem)] leading-[0.84] text-[#f1efe7]">
              From molecule to market.
            </h2>
          </div>
          <p className="m-0 max-w-[470px] text-base leading-[1.8] text-white/48 lg:justify-self-end">
            Deep scientific expertise meets regulatory foresight across the
            technologies reshaping modern medicine.
          </p>
        </header>

        <div ref={revealRef} className="scroll-reveal grid gap-12 lg:grid-cols-[0.72fr_1.28fr]">
          <div role="tablist" aria-label="Areas of expertise" className="border-t border-white/10">
            {EXPERTISE.map((item, index) => (
              <button
                key={item.code}
                type="button"
                role="tab"
                aria-selected={active === index}
                aria-controls="expertise-panel"
                onClick={() => setActive(index)}
                className={`group grid w-full grid-cols-[42px_1fr_auto] items-center gap-3 border-b border-white/10 py-6 text-left transition-colors ${
                  active === index ? "text-white" : "text-white/32 hover:text-white/70"
                }`}
              >
                <span className={`text-[0.56rem] font-bold tracking-[0.18em] ${active === index ? "text-brand" : ""}`}>
                  {item.code}
                </span>
                <span className="display-serif text-[clamp(1.65rem,2.7vw,2.7rem)] leading-none">{item.title}</span>
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full border transition-all ${
                    active === index ? "rotate-45 border-brand bg-brand text-white" : "border-white/12"
                  }`}
                  aria-hidden="true"
                >
                  ↗
                </span>
              </button>
            ))}
          </div>

          <div
            id="expertise-panel"
            role="tabpanel"
            className="relative min-h-[500px] overflow-hidden border border-white/10 bg-white/[0.035] p-7 sm:p-12"
          >
            <div className="absolute right-0 top-0 display-serif text-[14rem] leading-[0.7] text-white/[0.025]">
              {selected.code}
            </div>
            <div key={selected.code} className="location-slide-enter relative flex h-full flex-col">
              <div className="mb-auto">
                <p className="mb-8 text-[0.6rem] font-bold uppercase tracking-[0.2em] text-mineral">{selected.eyebrow}</p>
                <h3 className="display-serif mb-8 max-w-[9ch] text-[clamp(3.3rem,6vw,6.4rem)] leading-[0.85] text-white">
                  {selected.title}
                </h3>
                <p className="max-w-[620px] text-[clamp(1rem,1.35vw,1.2rem)] leading-[1.8] text-white/52">
                  {selected.description}
                </p>
              </div>

              <div className="mt-12 grid gap-px bg-white/10 sm:grid-cols-3">
                {selected.signals.map((signal) => (
                  <div key={signal} className="bg-ink-soft px-5 py-5">
                    <span className="mb-3 block h-1.5 w-1.5 rounded-full bg-brand" />
                    <span className="text-[0.6rem] font-bold uppercase leading-relaxed tracking-[0.14em] text-white/56">
                      {signal}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-7">
          <p className="m-0 text-[0.6rem] font-bold uppercase tracking-[0.18em] text-white/28">
            Integrated across the full product lifecycle
          </p>
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-[0.58rem] font-bold uppercase tracking-[0.15em] text-white/52">
            <span>Discovery</span><span>Clinical</span><span>Submission</span><span>Approval</span>
          </div>
        </div>
      </div>
    </section>
  );
}
