"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const REASONS = [
  {
    title: "We Solve Problems",
    discipline: "Pathway design",
    desc: "We create regulatory strategies and pathways that result in first-cycle approvals - no re-submissions, no delays.",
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
    desc: "From rescuing programs with devastating clinical trial results to optimizing development - we save time, money, and patient quality of life.",
  },
  {
    title: "Breakthrough Regulatory Strategies",
    discipline: "Novel strategy",
    desc: "Our expertise in forging new regulatory pathways is unparalleled and our major differentiator in the industry.",
  },
  {
    title: "Accomplishments Drive Us",
    discipline: "Scientific translation",
    desc: "Collaborating with clients at the forefront of clinical science - transforming available data into regulatory success stories.",
  },
  {
    title: "A Unique Perspective",
    discipline: "Collective intelligence",
    desc: "A mix of prescribers, former sponsors, and former reviewers from all regions - uniquely positioned to accelerate your path.",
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
            <article
              key={reason.title}
              className="grid gap-5 border-b border-ink/12 py-10 md:grid-cols-[100px_1fr_1fr]"
            >
              <span className="text-sm font-semibold text-brand">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="display-serif m-0 text-4xl leading-none text-text-primary">
                {reason.title}
              </h3>
              <p className="m-0 max-w-[520px] leading-relaxed text-text-body">
                {reason.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function WhyUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLElement | null)[]>([]);
  const numbersRef = useRef<(HTMLDivElement | null)[]>([]);
  const progressRef = useRef<HTMLSpanElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const cards = cardsRef.current.filter((card): card is HTMLElement => Boolean(card));
    const numbers = numbersRef.current.filter((number): number is HTMLDivElement => Boolean(number));
    if (cards.length !== TOTAL || numbers.length !== TOTAL) return;

    const context = gsap.context(() => {
      const compactMotion = window.innerWidth < 768;
      const enteringBlur = compactMotion ? "blur(1.5px)" : "blur(6px)";
      const exitingBlur = compactMotion ? "blur(1px)" : "blur(5px)";

      gsap.set(cards, {
        autoAlpha: 0,
        yPercent: 72,
        scale: 0.965,
        filter: enteringBlur,
      });
      gsap.set(cards[0], {
        autoAlpha: 1,
        yPercent: 0,
        scale: 1,
        filter: "blur(0px)",
      });
      gsap.set(numbers, {
        autoAlpha: 0,
        xPercent: 12,
        yPercent: 10,
      });
      gsap.set(numbers[0], {
        autoAlpha: 1,
        xPercent: 0,
        yPercent: 0,
      });
      gsap.set(progressRef.current, {
        scaleX: 0,
        transformOrigin: "left center",
      });

      const reel = gsap.timeline({ paused: true });

      for (let index = 0; index < TOTAL - 1; index += 1) {
        reel
          .to(
            cards[index],
            {
              autoAlpha: 0,
              yPercent: -68,
              scale: 0.985,
              filter: exitingBlur,
              duration: 1,
              ease: "none",
            },
            index,
          )
          .fromTo(
            cards[index + 1],
            {
              autoAlpha: 0,
              yPercent: 72,
              scale: 0.965,
              filter: enteringBlur,
            },
            {
              autoAlpha: 1,
              yPercent: 0,
              scale: 1,
              filter: "blur(0px)",
              duration: 1,
              ease: "none",
              immediateRender: false,
            },
            index,
          )
          .to(
            numbers[index],
            {
              autoAlpha: 0,
              xPercent: -8,
              yPercent: -12,
              duration: 0.72,
              ease: "none",
            },
            index,
          )
          .fromTo(
            numbers[index + 1],
            {
              autoAlpha: 0,
              xPercent: 12,
              yPercent: 10,
            },
            {
              autoAlpha: 1,
              xPercent: 0,
              yPercent: 0,
              duration: 0.72,
              ease: "none",
              immediateRender: false,
            },
            index + 0.28,
          )
          .to(
            section,
            {
              backgroundColor: TONES[index + 1],
              duration: 1,
              ease: "none",
            },
            index,
          );
      }

      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => (window.innerWidth < 768 ? "+=760%" : "+=900%"),
        animation: reel,
        pin: true,
        scrub: 0.12,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const nextIndex = Math.min(
            TOTAL - 1,
            Math.floor(self.progress * (TOTAL - 1) + 0.5),
          );
          setActiveIndex((current) => (current === nextIndex ? current : nextIndex));
          gsap.set(progressRef.current, { scaleX: self.progress });
        },
      });
    }, section);

    return () => context.revert();
  }, [reducedMotion]);

  if (reducedMotion) return <ReducedMotionReasons />;

  const number = String(activeIndex + 1).padStart(2, "0");

  return (
    <section
      id="why"
      ref={sectionRef}
      className="relative flex h-[100svh] min-h-[680px] items-center overflow-hidden text-text-primary"
      style={{ backgroundColor: TONES[0] }}
    >
      <div className="pointer-events-none absolute inset-0">
        {REASONS.map((reason, index) => (
          <div
            key={`number-${reason.title}`}
            ref={(element) => {
              numbersRef.current[index] = element;
            }}
            className="absolute bottom-[-10%] right-[-1%] select-none font-heading text-[clamp(18rem,43vw,42rem)] font-semibold leading-[0.7] tracking-[-0.09em] text-ink/[0.035] will-change-transform"
            style={{ opacity: index === 0 ? 1 : 0 }}
            aria-hidden="true"
          >
            {String(index + 1).padStart(2, "0")}
          </div>
        ))}
        <div className="absolute inset-y-0 left-[7%] w-px bg-ink/[0.07]" />
        <div className="absolute inset-x-0 top-[27%] h-px bg-ink/[0.06]" />
      </div>

      <div className="shell relative z-10 flex h-full flex-col pb-7 pt-24 sm:pb-9 sm:pt-28">
        <header className="flex items-center justify-between border-b border-ink/12 pb-5">
          <span className="eyebrow">Why choose us</span>
          <div className="flex items-center gap-4 text-[0.66rem] font-medium tracking-[0.04em] text-text-muted">
            <span>Evidence sequence</span>
            <span className="text-brand">
              {number} / {TOTAL}
            </span>
          </div>
        </header>

        <div className="grid min-h-0 flex-1 gap-8 lg:grid-cols-[0.28fr_1.72fr] lg:gap-16">
          <div className="hidden self-stretch border-r border-ink/12 py-8 lg:flex lg:flex-col lg:justify-between">
            <span className="text-[0.66rem] font-semibold tracking-[0.05em] text-brand">
              {number}
            </span>
            <p className="m-0 origin-bottom-left -rotate-90 whitespace-nowrap text-[0.62rem] tracking-[0.08em] text-text-muted">
              First-cycle regulatory intelligence
            </p>
          </div>

          <div className="relative min-h-0 overflow-hidden">
            {REASONS.map((reason, index) => {
              const reasonNumber = String(index + 1).padStart(2, "0");

              return (
                <article
                  key={reason.title}
                  ref={(element) => {
                    cardsRef.current[index] = element;
                  }}
                  aria-hidden={index !== activeIndex}
                  className="absolute inset-0 grid content-center items-end gap-8 py-7 will-change-[transform,opacity,filter] lg:grid-cols-[1.15fr_0.85fr] lg:py-10"
                  style={{ opacity: index === 0 ? 1 : 0 }}
                >
                  <div>
                    <div className="mb-7 flex items-center gap-4 lg:mb-12">
                      <span className="h-px w-10 bg-brand" />
                      <span className="text-[0.7rem] font-semibold tracking-[0.05em] text-brand">
                        {reason.discipline}
                      </span>
                    </div>
                    <h2 className="display-serif m-0 max-w-[10ch] text-[clamp(3.45rem,7.8vw,9rem)] leading-[0.78] text-text-primary">
                      {reason.title}
                    </h2>
                  </div>

                  <div className="border-t border-ink/15 pt-5 lg:mb-2 lg:border-l lg:border-t-0 lg:pb-4 lg:pl-10 lg:pt-0">
                    <span className="mb-5 block text-[0.66rem] font-semibold tracking-[0.05em] text-brand lg:mb-7">
                      Strategic advantage {reasonNumber}
                    </span>
                    <p className="m-0 max-w-[560px] text-[clamp(0.96rem,1.35vw,1.2rem)] leading-[1.72] text-text-body lg:leading-[1.8]">
                      {reason.desc}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <footer className="border-t border-ink/12 pt-5">
          <div
            className="relative mb-4 h-px bg-ink/15"
            aria-label={`Reason ${activeIndex + 1} of ${TOTAL}`}
          >
            <span ref={progressRef} className="absolute inset-0 bg-brand" />
            <div className="absolute inset-0 grid grid-cols-10">
              {REASONS.map((item, index) => (
                <span
                  key={item.title}
                  className={index > 0 ? "border-l border-[#ebe8df]/80" : ""}
                />
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between text-[0.62rem] tracking-[0.04em] text-text-muted">
            <span>Continuous evidence reel</span>
            <span>
              {activeIndex === TOTAL - 1
                ? "Sequence complete"
                : "Scroll to move the narrative"}
            </span>
          </div>
        </footer>
      </div>
    </section>
  );
}
