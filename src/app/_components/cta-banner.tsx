"use client";

import { useEffect, useRef } from "react";
import CTAMolecularField from "./cta-molecular-field";

export default function CTABanner() {
  const revealRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = revealRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && entry.target.classList.add("is-visible"),
      { threshold: 0.2 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="grain relative overflow-hidden bg-ink py-[clamp(7rem,12vw,13rem)] text-white">
      <div className="hairline-grid absolute inset-0 opacity-40" />
      <CTAMolecularField />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(240,68,76,0.14),transparent_66%)]" />

      <div ref={revealRef} className="scroll-reveal shell relative z-10 text-center">
        <span className="eyebrow mb-10">The mission</span>
        <p className="display-serif mx-auto mb-10 max-w-[12ch] text-[clamp(4rem,8vw,9rem)] leading-[0.82] text-[#f1efe7]">
          One step ahead <em className="font-normal text-brand">of disease.</em>
        </p>
        <p className="mx-auto mb-12 max-w-[570px] text-base leading-[1.8] text-white/48">
          Regulatory science can be more than a requirement. In the right hands,
          it becomes a strategic advantage for patients, programs, and markets.
        </p>
        <a href="#contact" className="btn-primary magnetic-btn">
          Schedule a consultation
          <span aria-hidden="true">↗</span>
        </a>
      </div>

      <p className="absolute bottom-7 left-1/2 z-10 m-0 -translate-x-1/2 whitespace-nowrap text-[0.54rem] font-bold uppercase tracking-[0.24em] text-white/20">
        Precision · Foresight · Impact
      </p>
    </section>
  );
}
