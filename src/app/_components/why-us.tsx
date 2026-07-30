"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const REASONS = [
  {
    title: "We Solve Problems",
    discipline: "Pathway design",
    desc: "We create regulatory strategies and pathways that result in first-cycle approvals — no re-submissions, no delays.",
  },
  {
    title: "We Help You Avoid Pitfalls",
    discipline: "Risk foresight",
    desc: "We shepherd discoveries from the research bench through the myriad of challenges, avoiding common regulatory traps.",
  },
  {
    title: "We Are Transformative",
    discipline: "Program transformation",
    desc: "Transforming nonclinical and clinical results into optimized pathways means faster reviews and patients receiving treatment sooner.",
  },
  {
    title: "You Gain Critical Insights",
    discipline: "Regulatory intelligence",
    desc: "We deliver sage insights into regulators' thinking at every step of the product development cycle.",
  },
  {
    title: "Unmatched Strategic Expertise",
    discipline: "Global execution",
    desc: "Our team brings global experience across geographic regions, development types, pathways, and routes of administration.",
  },
  {
    title: "We Deliver Wins for Clients",
    discipline: "First-cycle outcomes",
    desc: "From rescuing programs with devastating clinical trial results to optimizing development — we save time, money, and patient quality of life.",
  },
  {
    title: "Breakthrough Regulatory Strategies",
    discipline: "Novel strategy",
    desc: "Our expertise in forging new regulatory pathways is unparalleled and our major differentiator in the industry.",
  },
  {
    title: "Accomplishments Drive Us",
    discipline: "Scientific translation",
    desc: "Collaborating with clients at the forefront of clinical science — transforming available data into regulatory success stories.",
  },
  {
    title: "A Unique Perspective",
    discipline: "Collective intelligence",
    desc: "A mix of prescribers, former sponsors, and former reviewers from all regions — uniquely positioned to accelerate your path.",
  },
  {
    title: "We Help Fuel Your Growth",
    discipline: "Enterprise growth",
    desc: "We've helped startups launch their first products and globally recognized brands advance their pipelines.",
  },
];

const TONES = [
  "#ebe8df",
  "#e5e2d8",
  "#dedfd6",
  "#e8e4da",
  "#e1ddd2",
  "#e7e5dc",
  "#dfe2da",
  "#e9e6dd",
  "#e1ded5",
  "#ebe8df",
];

const TOTAL = REASONS.length;

function ReducedMotionReasons() {
  return (
    <section id="why" className="bg-bg-alt py-[var(--space-section)]">
      <div className="shell">
        <span className="eyebrow mb-8">Why choose us</span>
        <h2 className="heading-2 mb-16">Ten reasons programs move forward.</h2>
        <div className="border-t border-ink/12">
          {REASONS.map((reason, index) => (
            <article key={reason.title} className="grid gap-5 border-b border-ink/12 py-10 md:grid-cols-[100px_1fr_1fr]">
              <span className="text-sm font-semibold text-brand">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="display-serif m-0 text-4xl leading-none text-text-primary">{reason.title}</h3>
              <p className="m-0 max-w-[520px] leading-relaxed text-text-body">{reason.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function WhyUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: () => window.innerWidth < 768 ? "+=520%" : "+=700%",
      pin: true,
      scrub: 0.55,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const nextIndex = Math.min(TOTAL - 1, Math.round(self.progress * (TOTAL - 1)));
        setActiveIndex((current) => current === nextIndex ? current : nextIndex);
      },
    });

    return () => trigger.kill();
  }, [reducedMotion]);

  if (reducedMotion) return <ReducedMotionReasons />;

  const reason = REASONS[activeIndex];
  const number = String(activeIndex + 1).padStart(2, "0");

  return (
    <motion.section
      id="why"
      ref={sectionRef}
      className="relative flex h-[100svh] min-h-[680px] items-center overflow-hidden text-text-primary"
      animate={{ backgroundColor: TONES[activeIndex] }}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute bottom-[-10%] right-[-1%] select-none font-heading text-[clamp(18rem,43vw,42rem)] font-semibold leading-[0.7] tracking-[-0.09em] text-ink/[0.035]"
          key={`number-${number}`}
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden="true"
        >
          {number}
        </motion.div>
        <div className="absolute inset-y-0 left-[7%] w-px bg-ink/[0.07]" />
        <div className="absolute inset-x-0 top-[27%] h-px bg-ink/[0.06]" />
      </div>

      <div className="shell relative z-10 flex h-full flex-col pb-7 pt-24 sm:pb-9 sm:pt-28">
        <header className="flex items-center justify-between border-b border-ink/12 pb-5">
          <span className="eyebrow">Why choose us</span>
          <div className="flex items-center gap-4 text-[0.66rem] font-medium tracking-[0.04em] text-text-muted">
            <span>Evidence sequence</span>
            <span className="text-brand">{number} / {TOTAL}</span>
          </div>
        </header>

        <div className="grid flex-1 items-center gap-8 py-8 lg:grid-cols-[0.28fr_1.72fr] lg:gap-16">
          <div className="hidden self-stretch border-r border-ink/12 py-8 lg:flex lg:flex-col lg:justify-between">
            <span className="text-[0.66rem] font-semibold tracking-[0.05em] text-brand">{number}</span>
            <p className="m-0 origin-bottom-left -rotate-90 whitespace-nowrap text-[0.62rem] tracking-[0.08em] text-text-muted">
              First-cycle regulatory intelligence
            </p>
          </div>

          <AnimatePresence mode="wait">
            <motion.article
              key={reason.title}
              initial={{ opacity: 0, y: 64, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -48, filter: "blur(8px)" }}
              transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
              className="grid items-end gap-8 lg:grid-cols-[1.15fr_0.85fr]"
            >
              <div>
                <div className="mb-8 flex items-center gap-4 lg:mb-12">
                  <span className="h-px w-10 bg-brand" />
                  <span className="text-[0.7rem] font-semibold tracking-[0.05em] text-brand">{reason.discipline}</span>
                </div>
                <h2 className="display-serif m-0 max-w-[10ch] text-[clamp(3.7rem,7.8vw,9rem)] leading-[0.78] text-text-primary">
                  {reason.title}
                </h2>
              </div>

              <div className="border-t border-ink/15 pt-6 lg:mb-2 lg:border-l lg:border-t-0 lg:pb-4 lg:pl-10 lg:pt-0">
                <span className="mb-7 block text-[0.66rem] font-semibold tracking-[0.05em] text-brand">
                  Strategic advantage {number}
                </span>
                <p className="m-0 max-w-[560px] text-[clamp(1rem,1.35vw,1.2rem)] leading-[1.8] text-text-body">
                  {reason.desc}
                </p>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        <footer className="border-t border-ink/12 pt-5">
          <div className="mb-4 grid grid-cols-10 gap-1.5" aria-label={`Reason ${activeIndex + 1} of ${TOTAL}`}>
            {REASONS.map((item, index) => (
              <span
                key={item.title}
                className={`h-px transition-colors duration-500 ${
                  index <= activeIndex ? "bg-brand" : "bg-ink/15"
                }`}
              />
            ))}
          </div>
          <div className="flex items-center justify-between text-[0.62rem] tracking-[0.04em] text-text-muted">
            <span>Scroll to advance the evidence</span>
            <span>{activeIndex === TOTAL - 1 ? "Sequence complete" : "Continue ↓"}</span>
          </div>
        </footer>
      </div>
    </motion.section>
  );
}
