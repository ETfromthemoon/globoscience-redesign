import Link from "next/link";
import type { SitePage } from "../../content/site-content";
import { metrics } from "../../content/site-content";

export default function InteriorPage({ page }: { page: SitePage }) {
  return (
    <>
      <section className="inner-hero grain relative overflow-hidden bg-ink pb-20 pt-40 text-white sm:pb-28 sm:pt-48">
        <div className="hairline-grid absolute inset-0 opacity-50" />
        <div className="absolute -right-24 top-12 h-[460px] w-[460px] rounded-full border border-brand/15" />
        <div className="absolute -right-8 top-28 h-[330px] w-[330px] rounded-full border border-mineral/10" />
        <div className="shell inner-page-enter relative z-10">
          <div className="mb-12 flex items-center justify-between border-b border-white/10 pb-5">
            <span className="eyebrow">{page.eyebrow}</span>
            <span className="technical-label text-white/28">GloboScience / {page.navLabel}</span>
          </div>
          <div className="grid items-end gap-10 lg:grid-cols-[1.35fr_0.65fr]">
            <h1 className="display-serif m-0 max-w-[11ch] text-[clamp(4.2rem,8vw,9rem)] leading-[0.79] text-[#f1efe7]">
              {page.title}
            </h1>
            <div className="border-l border-brand pl-6 lg:mb-4">
              <p className="mb-7 text-[clamp(1rem,1.4vw,1.2rem)] leading-[1.8] text-white/56">{page.statement}</p>
              <Link href="/contact" className="editorial-link text-brand">Begin a strategic briefing <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-bg-primary">
        <div className="shell grid border-x border-ink/[0.07] lg:grid-cols-[0.36fr_1.64fr]">
          <aside className="border-b border-ink/[0.07] px-6 py-12 lg:border-b-0 lg:border-r lg:px-8 lg:py-20">
            <p className="technical-label mb-5 text-brand">Position</p>
            <p className="display-serif m-0 text-3xl leading-[1.02] text-text-primary">{page.summary}</p>
          </aside>
          <div className="grid sm:grid-cols-3">
            {metrics.map((metric, index) => (
              <div key={metric.label} className={`px-6 py-12 lg:px-10 lg:py-20 ${index ? "border-t border-ink/10 sm:border-l sm:border-t-0" : ""}`}>
                <p className="display-serif mb-3 text-5xl text-text-primary lg:text-6xl">{metric.value}</p>
                <p className="technical-label m-0 max-w-[16ch] leading-relaxed text-text-muted">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {page.sections.map((section, sectionIndex) => (
        <section key={section.index} className={sectionIndex % 2 ? "bg-bg-alt" : "bg-bg-primary"}>
          <div className="shell grid border-x border-t border-ink/[0.07] lg:grid-cols-[0.36fr_1.64fr]">
            <aside className="border-b border-ink/[0.07] px-6 py-12 lg:border-b-0 lg:border-r lg:px-8 lg:py-24">
              <div className="lg:sticky lg:top-28">
                <span className="mb-8 block text-[0.6rem] font-bold tracking-[0.18em] text-brand">{section.index}</span>
                <p className="technical-label m-0 text-text-muted">{section.eyebrow}</p>
              </div>
            </aside>
            <div className="px-6 py-14 lg:px-16 lg:py-24">
              <h2 className="display-serif mb-12 max-w-[13ch] text-[clamp(3rem,5.5vw,6rem)] leading-[0.88] text-text-primary">{section.title}</h2>
              {section.paragraphs ? (
                <div className="grid gap-7 lg:grid-cols-2">
                  {section.paragraphs.map((paragraph) => <p key={paragraph} className="m-0 text-base leading-[1.85] text-text-body">{paragraph}</p>)}
                </div>
              ) : null}
              {section.items ? (
                <div className="grid border-t border-ink/12 md:grid-cols-2 xl:grid-cols-3">
                  {section.items.map((item, index) => {
                    const content = <><span className="mb-10 block text-[0.58rem] font-bold tracking-[0.16em] text-brand">{String(index + 1).padStart(2, "0")}</span><h3 className="mb-4 text-lg font-bold tracking-[-0.025em] text-text-primary">{item.title}</h3><p className="m-0 text-sm leading-[1.75] text-text-body">{item.text}</p>{item.href ? <span className="mt-7 inline-block text-xs font-semibold tracking-[0.05em] text-brand">View evidence ↗</span> : null}</>;
                    const className = "group border-b border-ink/12 p-7 transition-colors hover:bg-white/45 md:border-r";
                    return item.href ? <a key={item.title} href={item.href} target="_blank" rel="noreferrer" className={className}>{content}</a> : <article key={item.title} className={className}>{content}</article>;
                  })}
                </div>
              ) : null}
            </div>
          </div>
        </section>
      ))}

      <section className="grain relative overflow-hidden bg-ink py-24 text-white sm:py-32">
        <div className="hairline-grid absolute inset-0 opacity-40" />
        <div className="shell relative z-10 grid items-end gap-10 lg:grid-cols-[1.25fr_0.75fr]">
          <div><span className="eyebrow mb-8">Move the program forward</span><p className="display-serif m-0 max-w-[10ch] text-[clamp(3.8rem,7vw,7.5rem)] leading-[0.83] text-[#f1efe7]">Bring us the inflection point.</p></div>
          <div className="lg:justify-self-end"><p className="mb-8 max-w-[460px] text-base leading-[1.8] text-white/48">Share the regulatory decision, development challenge or pathway that needs experienced judgment.</p><Link href="/contact" className="btn-primary btn-on-dark">Schedule a consultation <span aria-hidden="true">↗</span></Link></div>
        </div>
      </section>
    </>
  );
}
