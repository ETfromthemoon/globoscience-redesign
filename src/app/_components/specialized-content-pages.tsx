import Link from "next/link";
import Locations from "./locations";
import {
  expertiseAreas,
  metrics,
  reasons,
  type SitePage,
} from "../../content/site-content";

function PageCTA({
  eyebrow = "Move the program forward",
  title = "Bring us the inflection point.",
}: {
  eyebrow?: string;
  title?: string;
}) {
  return (
    <section className="grain relative overflow-hidden bg-ink py-24 text-white sm:py-32">
      <div className="hairline-grid absolute inset-0 opacity-40" />
      <div className="shell relative z-10 grid items-end gap-10 lg:grid-cols-[1.25fr_0.75fr]">
        <div>
          <span className="eyebrow mb-8">{eyebrow}</span>
          <p className="display-serif m-0 max-w-[10ch] text-[clamp(3.8rem,7vw,7.5rem)] leading-[0.83] text-[#f1efe7]">{title}</p>
        </div>
        <div className="lg:justify-self-end">
          <p className="mb-8 max-w-[460px] text-base leading-[1.8] text-white/48">Share the regulatory decision, development challenge or pathway that needs experienced judgment.</p>
          <Link href="/contact" className="btn-primary btn-on-dark">Schedule a consultation <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </section>
  );
}

function AboutPage({ page }: { page: SitePage }) {
  const [collective, culture, mission] = page.sections;
  const roles = ["Prescribers", "Former sponsors", "Former reviewers", "Scientific leaders"];

  return (
    <>
      <section className="relative overflow-hidden bg-bg-primary pb-20 pt-36 sm:pb-28 sm:pt-44">
        <div className="paper-grid absolute inset-0 opacity-55" />
        <div className="shell inner-page-enter relative z-10">
          <div className="mb-12 flex items-center justify-between border-b border-ink/10 pb-5">
            <span className="eyebrow">Who we are</span><span className="technical-label text-text-muted">Human portrait / 01</span>
          </div>
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <h1 className="display-serif m-0 max-w-[9ch] text-[clamp(4.4rem,8.4vw,9.4rem)] leading-[0.78] text-text-primary">{page.title}</h1>
            <div className="flex flex-col justify-end lg:pb-5">
              <p className="mb-10 max-w-[540px] text-[clamp(1.15rem,1.8vw,1.55rem)] leading-[1.65] text-text-body">{page.statement}</p>
              <div className="grid grid-cols-2 border-t border-ink/12">
                {roles.map((role, index) => <span key={role} className={`technical-label py-4 text-text-muted ${index % 2 ? "border-l border-ink/10 pl-4" : "pr-4"}`}>{role}</span>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink py-24 text-white sm:py-36">
        <div className="hairline-grid absolute inset-0 opacity-45" />
        <div className="shell relative z-10 grid gap-12 lg:grid-cols-[0.38fr_1.62fr]">
          <aside><span className="eyebrow">{collective.eyebrow}</span><p className="technical-label mt-8 text-white/28">An experienced collective<br />built around the problem</p></aside>
          <div>
            <h2 className="display-serif mb-14 max-w-[13ch] text-[clamp(3.5rem,6.4vw,7rem)] leading-[0.84] text-[#f1efe7]">{collective.title}</h2>
            <div className="grid gap-8 border-t border-white/10 pt-9 md:grid-cols-2">
              {collective.paragraphs?.map((text) => <p key={text} className="m-0 text-base leading-[1.85] text-white/52">{text}</p>)}
            </div>
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-bg-alt py-24 sm:py-32">
        <div className="shell">
          <div className="mb-16 grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
            <div><span className="eyebrow mb-7">{culture.eyebrow}</span><h2 className="display-serif m-0 max-w-[10ch] text-[clamp(3.4rem,5.7vw,6.2rem)] leading-[0.88] text-text-primary">{culture.title}</h2></div>
            <p className="m-0 max-w-[650px] self-end text-base leading-[1.85] text-text-body lg:justify-self-end">{culture.paragraphs?.[0]}</p>
          </div>
          <div className="about-place-rail flex border-y border-ink/12">
            {["Home office", "Co-working", "Farm", "Rainforest", "Beach", "Train", "Plane", "Mountain"].map((place, index) => (
              <div key={place} className="min-w-[170px] flex-1 border-r border-ink/10 px-5 py-8 last:border-r-0">
                <span className="mb-10 block text-[0.58rem] font-bold tracking-[0.15em] text-brand">{String(index + 1).padStart(2, "0")}</span>
                <span className="display-serif text-2xl text-text-primary">{place}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bg-primary py-24 sm:py-32">
        <div className="shell grid gap-14 lg:grid-cols-[0.55fr_1.45fr]">
          <div className="grid grid-cols-3 gap-px self-start bg-ink/10">
            {metrics.map((metric) => <div key={metric.label} className="bg-bg-primary p-4 sm:p-6"><p className="display-serif mb-3 text-3xl text-text-primary sm:text-5xl">{metric.value}</p><p className="technical-label m-0 leading-relaxed text-text-muted">{metric.label}</p></div>)}
          </div>
          <blockquote className="m-0 border-l border-brand pl-7 sm:pl-12">
            <span className="eyebrow mb-9">{mission.eyebrow}</span>
            <p className="display-serif mb-10 text-[clamp(3.2rem,5.5vw,6rem)] leading-[0.9] text-text-primary">“Regulatory science and medical product development can fight disease.”</p>
            {mission.paragraphs?.map((text) => <p key={text} className="max-w-[760px] text-base leading-[1.85] text-text-body">{text}</p>)}
            <footer className="mt-10 border-t border-ink/12 pt-5 text-xs tracking-[0.06em] text-text-muted">Lorna L. Langdon · Chairwoman</footer>
          </blockquote>
        </div>
      </section>
      <PageCTA title="Experience belongs at the decisive moment." />
    </>
  );
}

const lifecycle = ["Proof of concept", "Clinical development", "Regulatory filing", "Review", "Approved label", "Commercialization"];

function ServicesPage({ page }: { page: SitePage }) {
  const [strategy, pathways, lifecycleCopy] = page.sections;
  return (
    <>
      <section className="grain relative min-h-[760px] overflow-hidden bg-ink pb-20 pt-36 text-white sm:pt-44">
        <div className="hairline-grid absolute inset-0 opacity-50" />
        <div className="pointer-events-none absolute inset-y-0 right-[12%] w-px bg-brand/25" />
        <div className="shell inner-page-enter relative z-10 grid min-h-[580px] gap-12 lg:grid-cols-[1.45fr_0.55fr]">
          <div className="flex flex-col justify-between">
            <span className="eyebrow">What we do</span>
            <h1 className="display-serif my-14 max-w-[10ch] text-[clamp(4.4rem,8vw,9rem)] leading-[0.78] text-[#f1efe7]">{page.title}</h1>
            <p className="max-w-[650px] text-[clamp(1.05rem,1.5vw,1.3rem)] leading-[1.8] text-white/52">{page.statement}</p>
          </div>
          <ol className="border-t border-white/10 lg:border-l lg:border-t-0 lg:pl-8">
            {lifecycle.map((stage, index) => <li key={stage} className="grid grid-cols-[2rem_1fr] gap-4 border-b border-white/10 py-5"><span className="text-[0.58rem] font-bold tracking-[0.14em] text-brand">0{index + 1}</span><span className="text-sm font-semibold text-white/62">{stage}</span></li>)}
          </ol>
        </div>
      </section>

      <section className="bg-bg-primary py-24 sm:py-32">
        <div className="shell">
          <div className="mb-16 grid gap-8 lg:grid-cols-[0.55fr_1.45fr]"><span className="eyebrow">Development trajectory</span><h2 className="display-serif m-0 max-w-[13ch] text-[clamp(3.4rem,6vw,6.6rem)] leading-[0.86] text-text-primary">{strategy.title}</h2></div>
          <div className="relative border-y border-ink/12">
            <div className="absolute left-0 right-0 top-[2.3rem] hidden h-px bg-brand/45 md:block" />
            <div className="grid md:grid-cols-6">
              {lifecycle.map((stage, index) => <article key={stage} className="relative border-b border-ink/10 px-5 py-8 last:border-b-0 md:border-b-0 md:border-r md:py-12 md:last:border-r-0"><span className="relative z-10 mb-10 flex h-4 w-4 items-center justify-center rounded-full border border-brand bg-bg-primary"><span className="h-1.5 w-1.5 rounded-full bg-brand" /></span><span className="mb-3 block text-[0.56rem] font-bold tracking-[0.15em] text-brand">0{index + 1}</span><h3 className="m-0 text-sm font-bold leading-snug text-text-primary">{stage}</h3></article>)}
            </div>
          </div>
          <div className="mt-12 grid gap-8 lg:grid-cols-2">{strategy.paragraphs?.map((text) => <p key={text} className="m-0 text-base leading-[1.85] text-text-body">{text}</p>)}</div>
        </div>
      </section>

      <section className="bg-bg-alt py-24 sm:py-32">
        <div className="shell grid gap-12 lg:grid-cols-[0.72fr_1.28fr]">
          <div><span className="eyebrow mb-8">{pathways.eyebrow}</span><h2 className="display-serif m-0 max-w-[10ch] text-[clamp(3.5rem,5.8vw,6.5rem)] leading-[0.86] text-text-primary">{pathways.title}</h2></div>
          <div className="border-t border-ink/12">
            {pathways.paragraphs?.map((text, index) => <div key={text} className="grid gap-5 border-b border-ink/12 py-9 sm:grid-cols-[4rem_1fr]"><span className="display-serif text-4xl text-brand">0{index + 1}</span><p className="m-0 text-base leading-[1.85] text-text-body">{text}</p></div>)}
          </div>
        </div>
      </section>

      <section className="bg-[#dedbd1] py-24 sm:py-32">
        <div className="shell"><span className="eyebrow mb-9">{lifecycleCopy.eyebrow}</span><h2 className="display-serif mb-16 max-w-[13ch] text-[clamp(3.4rem,5.7vw,6.3rem)] leading-[0.87] text-text-primary">{lifecycleCopy.title}</h2><div className="grid border-t border-ink/12 md:grid-cols-3">{lifecycleCopy.items?.map((item,index)=><article key={item.title} className={`py-8 md:px-8 ${index ? "border-t border-ink/12 md:border-l md:border-t-0" : ""}`}><span className="mb-12 block text-[0.58rem] font-bold tracking-[0.15em] text-brand">0{index+1}</span><h3 className="mb-4 text-lg font-bold text-text-primary">{item.title}</h3><p className="m-0 text-sm leading-[1.75] text-text-body">{item.text}</p></article>)}</div></div>
      </section>
      <PageCTA eyebrow="Create the pathway" title="Move from possibility to approval." />
    </>
  );
}

function ExpertisePage({ page }: { page: SitePage }) {
  const range = page.sections[1];
  return (
    <>
      <section className="relative overflow-hidden bg-[#dedbd1] pb-20 pt-36 sm:pb-28 sm:pt-44">
        <div className="bg-hexgrid absolute inset-0 opacity-50" />
        <div className="shell inner-page-enter relative z-10">
          <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
            <div className="flex flex-col justify-between"><span className="eyebrow">Fields of intelligence</span><p className="mt-14 max-w-[380px] text-base leading-[1.8] text-text-body">{page.statement}</p></div>
            <h1 className="display-serif m-0 max-w-[10ch] text-[clamp(4.3rem,8vw,8.8rem)] leading-[0.78] text-text-primary">{page.title}</h1>
          </div>
          <div className="mt-16 grid grid-cols-3 gap-px bg-ink/10 md:grid-cols-9">
            {expertiseAreas.map((area,index)=><div key={area} className="flex min-h-28 flex-col justify-between bg-bg-primary/80 p-3 backdrop-blur-sm"><span className="text-[0.54rem] font-bold tracking-[0.14em] text-brand">{String(index+1).padStart(2,"0")}</span><span className="text-[0.67rem] font-semibold leading-snug text-text-primary">{area}</span></div>)}
          </div>
        </div>
      </section>

      <section className="bg-ink py-24 text-white sm:py-32">
        <div className="shell">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-7 border-b border-white/10 pb-10"><div><span className="eyebrow mb-7">Nine domains</span><h2 className="display-serif m-0 max-w-[11ch] text-[clamp(3.4rem,6vw,6.8rem)] leading-[0.85] text-[#f1efe7]">Advanced science, one integrated system.</h2></div><p className="technical-label max-w-[280px] leading-relaxed text-white/30">Open a domain to examine its place in the product lifecycle.</p></div>
          <div className="expertise-matrix grid gap-px bg-white/10 md:grid-cols-2 xl:grid-cols-3">
            {expertiseAreas.map((area,index)=><details key={area} className={`group bg-ink-soft p-7 open:bg-[#14231f] ${index===0||index===5?"xl:col-span-2":""}`}><summary className="flex min-h-32 cursor-pointer list-none flex-col justify-between"><span className="text-[0.58rem] font-bold tracking-[0.16em] text-brand">{String(index+1).padStart(2,"0")}</span><span className="flex items-end justify-between gap-5"><span className="display-serif text-[clamp(2.2rem,3.7vw,4.2rem)] leading-[0.88] text-[#f1efe7]">{area}</span><span className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/15 text-brand transition-transform group-open:rotate-45">+</span></span></summary><div className="mt-7 border-t border-white/10 pt-6"><p className="mb-6 max-w-[620px] text-sm leading-[1.8] text-white/48">Strategic development and regulatory pathway expertise across the full product lifecycle, from laboratory evidence to the approved product label.</p><div className="flex flex-wrap gap-3">{["Discovery","Clinical","Submission","Approval"].map(signal=><span key={signal} className="border border-white/10 px-3 py-2 text-[0.58rem] font-semibold tracking-[0.08em] text-white/38">{signal}</span>)}</div></div></details>)}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-bg-primary py-28 sm:py-40">
        <div className="paper-grid absolute inset-0 opacity-55" />
        <div className="shell relative z-10 grid gap-12 lg:grid-cols-[1.3fr_0.7fr]"><div><span className="eyebrow mb-8">{range.eyebrow}</span><h2 className="display-serif m-0 max-w-[12ch] text-[clamp(3.8rem,7vw,7.8rem)] leading-[0.82] text-text-primary">{range.title}</h2></div><div className="border-l border-brand pl-7 lg:self-end"><p className="m-0 text-base leading-[1.85] text-text-body">{range.paragraphs?.[0]}</p></div></div>
      </section>
      <PageCTA eyebrow="Integrate the evidence" title="Every modality needs its own pathway." />
    </>
  );
}

const approachSteps = [
  { title: "Diagnose", text: "Read the evidence, authority response and benefit-risk position as one system." },
  { title: "Solve", text: "Identify the decision that unlocks the program rather than adding ancillary activity." },
  { title: "Create", text: "Build a defensible pathway when guidance or precedent does not exist." },
  { title: "Accelerate", text: "Align teams and evidence around a clear route to review and approval." },
  { title: "Exit", text: "Leave once the path forward is established and the program can move." },
];

function ApproachPage({ page }: { page: SitePage }) {
  const [when, how, engagement] = page.sections;
  return (
    <>
      <section className="relative overflow-hidden bg-bg-primary pb-24 pt-36 sm:pt-44">
        <div className="paper-grid absolute inset-0 opacity-55" />
        <div className="shell inner-page-enter relative z-10">
          <div className="grid gap-10 lg:grid-cols-[0.35fr_1.3fr_0.35fr]"><div><span className="eyebrow">When</span><p className="mt-10 text-sm leading-[1.8] text-text-body">The moment a regulatory decision changes the direction of the entire program.</p></div><h1 className="display-serif m-0 text-center text-[clamp(4.2rem,7.6vw,8.4rem)] leading-[0.8] text-text-primary">{page.title}</h1><div className="text-right lg:self-end"><span className="eyebrow flex-row-reverse before:order-2">How</span><p className="mt-10 text-sm leading-[1.8] text-text-body">Critical insight, pathway creation and a precise route forward.</p></div></div>
          <div className="mx-auto mt-16 max-w-[760px] border-t border-ink/12 pt-8 text-center"><p className="m-0 text-[clamp(1.1rem,1.8vw,1.5rem)] leading-[1.7] text-text-body">{page.statement}</p></div>
        </div>
      </section>

      <section className="grain relative overflow-hidden bg-ink py-24 text-white sm:py-36">
        <div className="hairline-grid absolute inset-0 opacity-45" />
        <div className="shell relative z-10">
          <div className="mb-16 grid gap-8 lg:grid-cols-[0.55fr_1.45fr]"><span className="eyebrow">Guided sequence</span><h2 className="display-serif m-0 max-w-[12ch] text-[clamp(3.5rem,6vw,6.8rem)] leading-[0.85] text-[#f1efe7]">Solve. Create. Accelerate. Exit.</h2></div>
          <ol className="relative border-y border-white/10">
            <div className="absolute bottom-0 left-[2.55rem] top-0 w-px bg-brand/35 sm:left-[4.05rem]" />
            {approachSteps.map((step)=><li key={step.title} className="relative grid gap-5 border-b border-white/10 py-8 last:border-b-0 sm:grid-cols-[8rem_0.6fr_1fr] sm:items-baseline"><span className="relative z-10 flex h-5 w-5 items-center justify-center rounded-full border border-brand bg-ink sm:ml-[3.45rem]"><span className="h-1.5 w-1.5 rounded-full bg-brand" /></span><h3 className="display-serif m-0 text-4xl text-[#f1efe7] sm:text-5xl">{step.title}</h3><p className="m-0 max-w-[610px] text-sm leading-[1.8] text-white/48">{step.text}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="bg-bg-alt py-24 sm:py-32">
        <div className="shell"><div className="mb-14 grid gap-7 lg:grid-cols-2"><div><span className="eyebrow mb-7">{when.eyebrow}</span><h2 className="display-serif m-0 max-w-[11ch] text-[clamp(3.3rem,5.7vw,6.2rem)] leading-[0.87] text-text-primary">{when.title}</h2></div><div className="space-y-7 lg:self-end">{when.paragraphs?.map(text=><p key={text} className="m-0 text-base leading-[1.85] text-text-body">{text}</p>)}</div></div>
          <div className="grid gap-px bg-ink/12 md:grid-cols-2"><article className="bg-bg-primary p-8 sm:p-12"><span className="technical-label mb-12 block text-brand">What we do</span><p className="display-serif mb-7 text-4xl leading-[0.95] text-text-primary">Strategy, problem solving and pathway creation.</p><p className="m-0 text-sm leading-[1.8] text-text-body">{how.paragraphs?.join(" ")}</p></article><article className="bg-[#d8d5ca] p-8 sm:p-12"><span className="technical-label mb-12 block text-text-muted">What we do not do</span><p className="display-serif mb-7 text-4xl leading-[0.95] text-text-primary">Staff augmentation or ancillary regulatory affairs.</p><p className="m-0 text-sm leading-[1.8] text-text-body">Our focus is the consequential decision and the defensible path forward.</p></article></div>
        </div>
      </section>

      <section className="bg-bg-primary py-24 sm:py-32"><div className="shell grid gap-12 lg:grid-cols-[0.5fr_1.5fr]"><span className="eyebrow">{engagement.eyebrow}</span><div><h2 className="display-serif mb-10 max-w-[11ch] text-[clamp(3.7rem,6.5vw,7rem)] leading-[0.84] text-text-primary">{engagement.title}</h2>{engagement.paragraphs?.map(text=><p key={text} className="max-w-[760px] text-base leading-[1.85] text-text-body">{text}</p>)}</div></div></section>
      <PageCTA eyebrow="Choose the moment" title="Engage where judgment matters most." />
    </>
  );
}

function WhyPage({ page }: { page: SitePage }) {
  const statement = page.sections[1];
  return (
    <>
      <section className="relative overflow-hidden bg-[#dedbd1] pb-20 pt-36 sm:pb-28 sm:pt-44">
        <div className="paper-grid absolute inset-0 opacity-55" />
        <div className="shell inner-page-enter relative z-10">
          <div className="mb-12 grid grid-cols-3 gap-px bg-ink/10 sm:w-[620px]">{metrics.map(metric=><div key={metric.label} className="bg-bg-primary/80 p-4 sm:p-6"><p className="display-serif mb-3 text-3xl text-text-primary sm:text-5xl">{metric.value}</p><p className="technical-label m-0 leading-relaxed text-text-muted">{metric.label}</p></div>)}</div>
          <div className="grid items-end gap-10 lg:grid-cols-[1.35fr_0.65fr]"><h1 className="display-serif m-0 max-w-[11ch] text-[clamp(4.2rem,8vw,8.8rem)] leading-[0.79] text-text-primary">{page.title}</h1><div className="border-l border-brand pl-7"><span className="technical-label mb-7 block text-brand">Evidence dossier / 10</span><p className="m-0 text-[clamp(1.05rem,1.5vw,1.3rem)] leading-[1.8] text-text-body">{page.statement}</p></div></div>
        </div>
      </section>

      <section className="bg-bg-primary py-24 sm:py-32">
        <div className="shell"><div className="mb-16 flex flex-wrap items-end justify-between gap-8 border-b border-ink/12 pb-9"><div><span className="eyebrow mb-7">Strategic advantages</span><h2 className="display-serif m-0 max-w-[11ch] text-[clamp(3.5rem,6vw,6.8rem)] leading-[0.85] text-text-primary">Ten reasons, one standard of judgment.</h2></div><a href="https://vimeo.com/user191312162/10fastestfdaapprovals" target="_blank" rel="noreferrer" className="editorial-link text-brand">10 fastest FDA approvals <span aria-hidden="true">↗</span></a></div>
          <div className="border-t border-ink/12">
            {reasons.map((reason,index)=><article key={reason.title} className={`grid gap-7 border-b border-ink/12 py-10 sm:py-14 lg:grid-cols-[0.2fr_0.8fr_1fr] ${index%2?"lg:pl-[12%]":""}`}><span className="display-serif text-5xl text-brand">{String(index+1).padStart(2,"0")}</span><div><span className="technical-label mb-5 block text-text-muted">Evidence note</span><h3 className="display-serif m-0 text-[clamp(2.6rem,4.4vw,5rem)] leading-[0.88] text-text-primary">{reason.title}</h3></div><div className="lg:border-l lg:border-ink/12 lg:pl-8"><p className="mb-7 text-sm leading-[1.8] text-text-body">{reason.text}</p><a href={reason.href} target="_blank" rel="noreferrer" className="editorial-link text-brand">View evidence <span aria-hidden="true">↗</span></a></div></article>)}
          </div>
        </div>
      </section>

      <section className="grain relative overflow-hidden bg-ink py-28 text-white sm:py-40"><div className="hairline-grid absolute inset-0 opacity-40" /><div className="shell relative z-10 grid gap-12 lg:grid-cols-[0.35fr_1.65fr]"><div><span className="eyebrow">Signed perspective</span><p className="technical-label mt-8 text-white/28">Verified source statement</p></div><blockquote className="m-0"><p className="display-serif mb-12 max-w-[14ch] text-[clamp(3.6rem,6.5vw,7.2rem)] leading-[0.83] text-[#f1efe7]">“GloboScience is the regulatory problem solver and product development consulting partner of choice.”</p><footer className="border-t border-white/10 pt-6 text-xs tracking-[0.08em] text-white/38">Lorna L. Langdon · Chairwoman</footer></blockquote></div></section>

      <section className="bg-bg-alt py-24 sm:py-32"><div className="shell grid gap-12 lg:grid-cols-[0.72fr_1.28fr]"><div><span className="eyebrow mb-8">{statement.eyebrow}</span><h2 className="display-serif m-0 max-w-[10ch] text-[clamp(3.4rem,5.8vw,6.4rem)] leading-[0.87] text-text-primary">{statement.title}</h2></div><div className="space-y-8 border-t border-ink/12 pt-8">{statement.paragraphs?.map(text=><p key={text} className="m-0 text-base leading-[1.85] text-text-body">{text}</p>)}</div></div></section>
      <PageCTA eyebrow="Put experience to work" title="Make the next decision defensible." />
    </>
  );
}

function GlobalPage({ page }: { page: SitePage }) {
  const perspective = page.sections[0];
  return (
    <>
      <section className="relative overflow-hidden bg-bg-primary pb-24 pt-36 sm:pt-44">
        <div className="paper-grid absolute inset-0 opacity-60" />
        <div className="pointer-events-none absolute -right-20 top-20 h-[520px] w-[520px] rounded-full border border-ink/10"><div className="absolute inset-[16%] rounded-full border border-brand/20" /><div className="absolute inset-x-[-22%] top-1/2 h-px rotate-[-18deg] bg-brand/20" /></div>
        <div className="shell inner-page-enter relative z-10 grid min-h-[610px] items-end gap-12 lg:grid-cols-[1.28fr_0.72fr]">
          <div><span className="eyebrow mb-10">Where we operate</span><h1 className="display-serif m-0 max-w-[9ch] text-[clamp(4.6rem,8.7vw,9.5rem)] leading-[0.77] text-text-primary">{page.title}</h1></div>
          <div className="lg:pb-6"><p className="mb-10 text-[clamp(1.05rem,1.5vw,1.3rem)] leading-[1.8] text-text-body">{page.statement}</p><div className="flex items-baseline gap-5 border-l border-brand pl-6"><span className="display-serif text-7xl text-text-primary">100+</span><span className="technical-label max-w-[120px] leading-relaxed text-text-muted">countries served</span></div></div>
        </div>
      </section>

      <section className="bg-bg-alt py-24 sm:py-32"><div className="shell grid gap-12 lg:grid-cols-[0.62fr_1.38fr]"><div><span className="eyebrow mb-8">{perspective.eyebrow}</span><h2 className="display-serif m-0 max-w-[10ch] text-[clamp(3.4rem,5.8vw,6.4rem)] leading-[0.87] text-text-primary">{perspective.title}</h2></div><div className="grid gap-8 border-t border-ink/12 pt-8 md:grid-cols-2">{perspective.paragraphs?.map(text=><p key={text} className="m-0 text-base leading-[1.85] text-text-body">{text}</p>)}</div></div></section>
      <Locations />
      <PageCTA eyebrow="Connect globally" title="One team across every border." />
    </>
  );
}

export default function SpecializedContentPage({ page }: { page: SitePage }) {
  switch (page.slug) {
    case "about": return <AboutPage page={page} />;
    case "services": return <ServicesPage page={page} />;
    case "expertise": return <ExpertisePage page={page} />;
    case "approach": return <ApproachPage page={page} />;
    case "why-globoscience": return <WhyPage page={page} />;
    case "global-network": return <GlobalPage page={page} />;
    default: return null;
  }
}
