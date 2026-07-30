"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const PRINCIPLES = [
  { number: "01", title: "See the whole system", copy: "Scientific, clinical, commercial, and regulatory realities considered as one." },
  { number: "02", title: "Create the pathway", copy: "Strategies designed for complex products when precedent does not exist." },
  { number: "03", title: "Move with precision", copy: "Decisions aligned across teams, agencies, and markets from the beginning." },
];

export default function About() {
  const revealRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = revealRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && entry.target.classList.add("is-visible"),
      { threshold: 0.12 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="paper-grid relative overflow-hidden bg-bg-primary">
      <div className="shell grid border-x border-ink/[0.07] lg:grid-cols-[0.72fr_1.28fr]">
        <aside className="relative border-b border-ink/[0.07] px-6 py-16 lg:border-b-0 lg:border-r lg:px-10 lg:py-28">
          <div className="lg:sticky lg:top-32">
            <span className="eyebrow mb-8">Our perspective</span>
            <p className="display-serif max-w-[10ch] text-[clamp(2.6rem,4.4vw,4.7rem)] leading-[0.94] text-text-primary">
              Complex therapies need more than a roadmap.
            </p>
            <p className="mt-8 max-w-[300px] text-sm leading-relaxed text-text-body">
              They need experienced judgment at the precise moment it matters.
            </p>
          </div>
        </aside>

        <div className="px-6 py-16 lg:px-16 lg:py-28">
          <div ref={revealRef} className="scroll-reveal">
            <p className="mb-14 max-w-[850px] text-[clamp(1.65rem,3.15vw,3rem)] font-medium leading-[1.3] tracking-[-0.04em] text-text-primary">
              GloboScience brings former regulators, prescribers, sponsors, and
              scientific leaders to one table, transforming uncertainty into{" "}
              <span className="text-brand">a defensible path forward.</span>
            </p>

            <div className="relative mb-16 overflow-hidden border border-ink/10 bg-ink">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(240,68,76,0.2),transparent_32%)]" />
              <div className="grid min-h-[430px] lg:grid-cols-[0.9fr_1.1fr]">
                <div className="relative z-10 flex flex-col justify-between p-8 lg:p-10">
                  <span className="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-mineral">
                    Collective intelligence
                  </span>
                  <blockquote className="m-0">
                    <p className="display-serif mb-6 text-[clamp(2rem,3.2vw,3.5rem)] leading-[0.98] text-[#f1efe7]">
                      “We create clarity where no precedent or guidance exists.”
                    </p>
                    <footer className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-white/38">
                      Lorna L. Langdon · Chairwoman
                    </footer>
                  </blockquote>
                </div>
                <div className="relative min-h-[310px] overflow-hidden">
                  <div className="absolute inset-x-0 bottom-0 z-10 h-1/2 bg-gradient-to-t from-ink to-transparent lg:hidden" />
                  <Image
                    src="/assets/Scientist-PNG.png"
                    alt="Scientists collaborating in a laboratory"
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-contain object-bottom opacity-90 grayscale-[0.18]"
                  />
                </div>
              </div>
            </div>

            <div className="grid border-t border-ink/12 md:grid-cols-3">
              {PRINCIPLES.map((principle, index) => (
                <article
                  key={principle.number}
                  className={`py-8 md:px-7 ${index > 0 ? "border-t border-ink/12 md:border-l md:border-t-0" : ""}`}
                >
                  <span className="mb-12 block text-[0.58rem] font-bold tracking-[0.18em] text-brand">
                    {principle.number}
                  </span>
                  <h3 className="mb-3 text-base font-bold tracking-[-0.02em] text-text-primary">
                    {principle.title}
                  </h3>
                  <p className="m-0 text-sm leading-relaxed text-text-body">{principle.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
