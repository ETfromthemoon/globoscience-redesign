"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

export default function Contact() {
  const revealRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const element = revealRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && entry.target.classList.add("is-visible"),
      { threshold: 0.1 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-[#dedbd1]">
      <div className="paper-grid absolute inset-0 opacity-70" />
      <div ref={revealRef} className="scroll-reveal shell relative z-10 grid border-x border-ink/10 lg:grid-cols-[0.78fr_1.22fr]">
        <div className="flex flex-col justify-between border-b border-ink/10 px-6 py-16 lg:min-h-[820px] lg:border-b-0 lg:border-r lg:px-12 lg:py-24">
          <div>
            <span className="eyebrow mb-10">Strategic inquiry</span>
            <h2 className="display-serif mb-8 max-w-[8ch] text-[clamp(4rem,6.5vw,7rem)] leading-[0.82] text-text-primary">
              Let’s make complexity move.
            </h2>
            <p className="max-w-[420px] text-base leading-[1.8] text-text-body">
              Share the inflection point your program is facing. Our team will
              review your inquiry and identify the right strategic leaders to engage.
            </p>
          </div>

          <div className="mt-16 border-t border-ink/12 pt-8">
            <p className="mb-2 text-[0.58rem] font-bold uppercase tracking-[0.18em] text-brand">Direct line</p>
            <a href="mailto:innovate@globoscience.com" className="display-serif text-2xl text-text-primary transition-colors hover:text-brand">
              innovate@globoscience.com
            </a>
            <p className="mb-0 mt-8 text-xs uppercase tracking-[0.12em] text-text-muted">
              Boston · London · Amsterdam · Lyon · Toronto · Santiago · Rawalpindi
            </p>
          </div>
        </div>

        <div className="bg-bg-primary/70 px-6 py-16 backdrop-blur-sm lg:px-16 lg:py-24">
          {submitted ? (
            <div className="flex min-h-[560px] flex-col items-start justify-center">
              <span className="mb-8 flex h-14 w-14 items-center justify-center rounded-full bg-brand text-xl text-white">✓</span>
              <p className="display-serif mb-5 text-5xl text-text-primary">Briefing received.</p>
              <p className="max-w-[440px] text-base leading-relaxed text-text-body">
                Thank you. A member of our senior team will review your inquiry
                and contact you to arrange the right strategic conversation.
              </p>
              <button type="button" onClick={() => setSubmitted(false)} className="btn-ghost mt-8">
                Submit another inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="mb-12 flex items-center justify-between border-b border-ink/12 pb-5">
                <p className="m-0 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-text-primary">Private briefing form</p>
                <span className="text-[0.58rem] uppercase tracking-[0.15em] text-text-muted">01 / 01</span>
              </div>

              <label className="mb-9 block">
                <span className="mb-3 block text-[0.58rem] font-bold uppercase tracking-[0.17em] text-text-muted">Area of interest</span>
                <select required defaultValue="" className="w-full border-0 border-b border-ink/20 bg-transparent py-4 text-base text-text-primary outline-none">
                  <option value="" disabled>Select a strategic area</option>
                  <option>Regulatory Strategy</option>
                  <option>Product Development Consulting</option>
                  <option>Clinical Development Optimization</option>
                  <option>FDA / EMA Meeting Preparation</option>
                  <option>General Inquiry</option>
                </select>
              </label>

              <div className="grid gap-x-8 sm:grid-cols-2">
                {[
                  { label: "Full name", type: "text", name: "name" },
                  { label: "Business email", type: "email", name: "email" },
                  { label: "Company", type: "text", name: "company" },
                  { label: "Phone", type: "tel", name: "phone" },
                ].map((field) => (
                  <label key={field.name} className="mb-9 block">
                    <span className="mb-3 block text-[0.58rem] font-bold uppercase tracking-[0.17em] text-text-muted">{field.label}</span>
                    <input
                      required={field.name === "name" || field.name === "email"}
                      type={field.type}
                      name={field.name}
                      className="w-full border-0 border-b border-ink/20 bg-transparent py-3 text-base text-text-primary outline-none transition-colors focus:border-brand"
                    />
                  </label>
                ))}
              </div>

              <label className="mb-10 block">
                <span className="mb-3 block text-[0.58rem] font-bold uppercase tracking-[0.17em] text-text-muted">What decision are you facing?</span>
                <textarea
                  required
                  name="message"
                  rows={4}
                  className="w-full resize-none border-0 border-b border-ink/20 bg-transparent py-3 text-base text-text-primary outline-none transition-colors focus:border-brand"
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-6">
                <p className="m-0 max-w-[310px] text-xs leading-relaxed text-text-muted">
                  Your inquiry is treated as confidential and reviewed by our senior team.
                </p>
                <button type="submit" className="btn-primary">
                  Send briefing
                  <span aria-hidden="true">↗</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
