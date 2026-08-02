"use client";

import {
  FormEvent,
  KeyboardEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const STEPS = [
  {
    name: "interest",
    label: "Area of interest",
    prompt: "Where can our expertise create momentum?",
    required: true,
  },
  {
    name: "name",
    label: "Full name",
    prompt: "Who should lead this conversation with us?",
    required: true,
  },
  {
    name: "email",
    label: "Business email",
    prompt: "Where can our senior team reach you?",
    required: true,
  },
  {
    name: "company",
    label: "Company",
    prompt: "Which organization are we partnering with?",
    required: false,
  },
  {
    name: "phone",
    label: "Phone",
    prompt: "Would you like us to have a direct line?",
    required: false,
  },
  {
    name: "message",
    label: "Strategic inflection point",
    prompt: "What decision is your program facing?",
    required: true,
  },
] as const;

type StepName = (typeof STEPS)[number]["name"];
type FormValues = Record<StepName, string>;

const INITIAL_VALUES: FormValues = {
  interest: "",
  name: "",
  email: "",
  company: "",
  phone: "",
  message: "",
};

export default function Contact({ asPage = false }: { asPage?: boolean }) {
  const reduceMotion = useReducedMotion();
  const revealRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [formVisible, setFormVisible] = useState(false);
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);

  const currentStep = STEPS[step];
  const progress = ((step + 1) / STEPS.length) * 100;

  useEffect(() => {
    const element = revealRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          setFormVisible(true);
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!formVisible) return;
    if (submitted) {
      window.requestAnimationFrame(() => successRef.current?.focus());
      return;
    }
    const focusTarget = formRef.current?.elements.namedItem(currentStep.name);
    if (focusTarget instanceof HTMLElement) {
      window.requestAnimationFrame(() => focusTarget.focus());
    }
  }, [currentStep.name, formVisible, submitted]);

  function goToStep(nextStep: number) {
    setDirection(nextStep > step ? 1 : -1);
    setStep(nextStep);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const activeField = event.currentTarget.elements.namedItem(currentStep.name);
    if (
      activeField instanceof HTMLInputElement ||
      activeField instanceof HTMLSelectElement ||
      activeField instanceof HTMLTextAreaElement
    ) {
      if (!activeField.checkValidity()) {
        activeField.reportValidity();
        return;
      }
    }

    if (step < STEPS.length - 1) {
      goToStep(step + 1);
      return;
    }

    setSubmitted(true);
  }

  function handleMessageKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      formRef.current?.requestSubmit();
    }
  }

  function handleSelectKeyDown(event: KeyboardEvent<HTMLSelectElement>) {
    if (event.key === "Enter" && values.interest) {
      event.preventDefault();
      formRef.current?.requestSubmit();
    }
  }

  function handleInputKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      event.preventDefault();
      formRef.current?.requestSubmit();
    }
  }

  function updateValue(name: StepName, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
  }

  function resetForm() {
    setValues(INITIAL_VALUES);
    setStep(0);
    setDirection(-1);
    setSubmitted(false);
  }

  return (
    <section
      id="contact"
      className="relative scroll-mt-[68px] overflow-hidden bg-[#dedbd1]"
    >
      <div
        ref={revealRef}
        className="scroll-reveal shell relative z-10 grid border-x border-ink/10 lg:grid-cols-[0.78fr_1.22fr]"
      >
        <div className="flex flex-col justify-between border-b border-ink/10 px-6 py-16 lg:min-h-[820px] lg:border-b-0 lg:border-r lg:px-12 lg:py-24">
          <div>
            <span className="eyebrow mb-10">Strategic inquiry</span>
            {asPage ? <h1 className="display-serif mb-8 max-w-[8ch] text-[clamp(4rem,6.5vw,7rem)] leading-[0.82] text-text-primary">
              Let&apos;s make complexity move.
            </h1> : <h2 className="display-serif mb-8 max-w-[8ch] text-[clamp(4rem,6.5vw,7rem)] leading-[0.82] text-text-primary">
              Let&apos;s make complexity move.
            </h2>}
            <p className="max-w-[420px] text-base leading-[1.8] text-text-body">
              Share the inflection point your program is facing. Our team will
              review your inquiry and identify the right strategic leaders to engage.
            </p>
          </div>

          <div className="mt-16 border-t border-ink/12 pt-8">
            <p className="technical-label mb-2 text-brand">Direct line</p>
            <a
              href="mailto:innovate@globoscience.com"
              className="display-serif text-2xl text-text-primary transition-colors hover:text-brand"
            >
              innovate@globoscience.com
            </a>
            <p className="mb-0 mt-8 text-xs uppercase tracking-[0.12em] text-text-muted">
              Boston · London · Amsterdam · Lyon · Toronto · Santiago · Rawalpindi
            </p>
          </div>
        </div>

        <div className="bg-bg-primary/70 px-6 py-16 backdrop-blur-sm lg:px-16 lg:py-24">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                ref={successRef}
                tabIndex={-1}
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -18 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="flex min-h-[620px] flex-col items-start justify-center outline-none"
              >
                <span className="mb-8 flex h-14 w-14 items-center justify-center border border-brand text-xl text-brand">
                  ✓
                </span>
                <p className="display-serif mb-5 text-5xl text-text-primary">
                  Briefing received.
                </p>
                <p className="max-w-[440px] text-base leading-relaxed text-text-body">
                  Thank you. A member of our senior team will review your inquiry
                  and contact you to arrange the right strategic conversation.
                </p>
                <button type="button" onClick={resetForm} className="btn-ghost mt-8">
                  Submit another inquiry
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                ref={formRef}
                onSubmit={handleSubmit}
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex min-h-[620px] flex-col"
              >
                <div className="mb-8 flex items-center justify-between">
                  <p className="technical-label m-0 text-text-primary">
                    Private briefing
                  </p>
                  <span
                    className="text-[0.62rem] tracking-[0.08em] text-text-muted"
                    aria-live="polite"
                  >
                    {String(step + 1).padStart(2, "0")} /{" "}
                    {String(STEPS.length).padStart(2, "0")}
                  </span>
                </div>

                <div className="mb-12 h-px overflow-hidden bg-ink/12">
                  <motion.div
                    className="h-full origin-left bg-brand"
                    animate={{ scaleX: progress / 100 }}
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
                    }
                  />
                </div>

                {step > 0 ? (
                  <div className="mb-10 border-y border-ink/10">
                    {STEPS.slice(0, step).map((completedStep, index) => (
                      <button
                        key={completedStep.name}
                        type="button"
                        onClick={() => goToStep(index)}
                        className="group grid w-full grid-cols-[2rem_1fr_auto] items-center gap-3 border-b border-ink/10 py-3 text-left last:border-b-0"
                      >
                        <span className="text-[0.6rem] tracking-[0.08em] text-brand">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="technical-label text-text-muted">
                          {completedStep.label}
                        </span>
                        <span className="max-w-[190px] truncate text-sm text-text-primary transition-colors group-hover:text-brand">
                          {values[completedStep.name] || "Skipped"}
                        </span>
                      </button>
                    ))}
                  </div>
                ) : null}

                <div className="relative flex flex-1 flex-col justify-center">
                  <AnimatePresence mode="wait" initial={false} custom={direction}>
                    <motion.div
                      key={currentStep.name}
                      custom={direction}
                      variants={{
                        enter: (travel: number) => ({
                          opacity: 0,
                          y: reduceMotion ? 0 : travel * 32,
                          filter: reduceMotion ? "none" : "blur(7px)",
                        }),
                        center: { opacity: 1, y: 0, filter: "blur(0px)" },
                        exit: (travel: number) => ({
                          opacity: 0,
                          y: reduceMotion ? 0 : travel * -20,
                          filter: reduceMotion ? "none" : "blur(5px)",
                        }),
                      }}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <span className="technical-label mb-5 block text-brand">
                        {currentStep.label}
                        {!currentStep.required ? " · Optional" : ""}
                      </span>
                      <h3 className="display-serif mb-10 max-w-[13ch] text-[clamp(2.5rem,4vw,4.4rem)] leading-[0.95] text-text-primary">
                        {currentStep.prompt}
                      </h3>

                      {currentStep.name === "interest" ? (
                        <select
                          id="interest"
                          name="interest"
                          required
                          value={values.interest}
                          onChange={(event) => updateValue("interest", event.target.value)}
                          onKeyDown={handleSelectKeyDown}
                          className="w-full border-0 border-b border-ink/25 bg-transparent py-4 text-lg text-text-primary outline-none transition-colors focus:border-brand"
                        >
                          <option value="" disabled>
                            Select a strategic area
                          </option>
                          <option>Regulatory Strategy</option>
                          <option>Product Development Consulting</option>
                          <option>Clinical Development Optimization</option>
                          <option>FDA / EMA Meeting Preparation</option>
                          <option>General Inquiry</option>
                        </select>
                      ) : null}

                      {currentStep.name === "name" ? (
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          placeholder="Your full name"
                          value={values.name}
                          onChange={(event) => updateValue("name", event.target.value)}
                          onKeyDown={handleInputKeyDown}
                          className="w-full border-0 border-b border-ink/25 bg-transparent py-4 text-xl text-text-primary outline-none transition-colors placeholder:text-ink/25 focus:border-brand"
                        />
                      ) : null}

                      {currentStep.name === "email" ? (
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          placeholder="name@company.com"
                          value={values.email}
                          onChange={(event) => updateValue("email", event.target.value)}
                          onKeyDown={handleInputKeyDown}
                          className="w-full border-0 border-b border-ink/25 bg-transparent py-4 text-xl text-text-primary outline-none transition-colors placeholder:text-ink/25 focus:border-brand"
                        />
                      ) : null}

                      {currentStep.name === "company" ? (
                        <input
                          id="company"
                          name="company"
                          type="text"
                          autoComplete="organization"
                          placeholder="Organization name"
                          value={values.company}
                          onChange={(event) => updateValue("company", event.target.value)}
                          onKeyDown={handleInputKeyDown}
                          className="w-full border-0 border-b border-ink/25 bg-transparent py-4 text-xl text-text-primary outline-none transition-colors placeholder:text-ink/25 focus:border-brand"
                        />
                      ) : null}

                      {currentStep.name === "phone" ? (
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          placeholder="+1 000 000 0000"
                          value={values.phone}
                          onChange={(event) => updateValue("phone", event.target.value)}
                          onKeyDown={handleInputKeyDown}
                          className="w-full border-0 border-b border-ink/25 bg-transparent py-4 text-xl text-text-primary outline-none transition-colors placeholder:text-ink/25 focus:border-brand"
                        />
                      ) : null}

                      {currentStep.name === "message" ? (
                        <textarea
                          id="message"
                          name="message"
                          required
                          rows={3}
                          placeholder="Describe the decision, timing, or regulatory challenge."
                          value={values.message}
                          onChange={(event) => updateValue("message", event.target.value)}
                          onKeyDown={handleMessageKeyDown}
                          className="w-full resize-none border-0 border-b border-ink/25 bg-transparent py-4 text-lg leading-relaxed text-text-primary outline-none transition-colors placeholder:text-ink/25 focus:border-brand"
                        />
                      ) : null}
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-ink/10 pt-7">
                  <div className="flex items-center gap-5">
                    {step > 0 ? (
                      <button
                        type="button"
                        onClick={() => goToStep(step - 1)}
                        className="editorial-link text-text-muted hover:text-text-primary"
                      >
                        <span aria-hidden="true">←</span>
                        Back
                      </button>
                    ) : (
                      <p className="m-0 text-xs text-text-muted">
                        Press Enter to continue
                      </p>
                    )}
                  </div>

                  <button type="submit" className="btn-primary">
                    {step === STEPS.length - 1 ? "Send briefing" : "Next"}
                    <span aria-hidden="true">
                      {step === STEPS.length - 1 ? "↗" : "→"}
                    </span>
                  </button>
                </div>

                {currentStep.name === "message" ? (
                  <p className="mb-0 mt-4 text-xs leading-relaxed text-text-muted">
                    Enter sends the briefing. Shift + Enter adds a new line. Your
                    inquiry is confidential and reviewed by our senior team.
                  </p>
                ) : null}
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
