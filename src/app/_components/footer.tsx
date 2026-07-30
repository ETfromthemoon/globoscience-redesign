const LINKS = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Evidence", href: "#why" },
  { label: "Global Network", href: "#locations" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink py-16 text-white">
      <div className="hairline-grid absolute inset-0 opacity-30" />
      <div className="shell relative z-10">
        <div className="grid gap-14 border-b border-white/10 pb-14 md:grid-cols-[1.3fr_0.7fr_0.7fr]">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-brand text-brand">●</span>
              <span className="text-sm font-extrabold tracking-[-0.03em]">GLOBO<span className="font-medium text-white/40">SCIENCE</span></span>
            </div>
            <p className="display-serif max-w-[11ch] text-[clamp(2.3rem,4vw,4rem)] leading-[0.92] text-[#f1efe7]">
              Science becomes direction.
            </p>
          </div>

          <div>
            <p className="mb-6 text-[0.58rem] font-bold uppercase tracking-[0.18em] text-brand">Navigate</p>
            <nav className="flex flex-col gap-3">
              {LINKS.map((link) => (
                <a key={link.label} href={link.href} className="text-sm text-white/48 transition-colors hover:text-white">
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <p className="mb-6 text-[0.58rem] font-bold uppercase tracking-[0.18em] text-brand">Connect</p>
            <div className="flex flex-col gap-3 text-sm">
              <a href="mailto:innovate@globoscience.com" className="text-white/48 transition-colors hover:text-white">Email</a>
              <a href="https://www.linkedin.com/company/40735184/" target="_blank" rel="noreferrer" className="text-white/48 transition-colors hover:text-white">LinkedIn ↗</a>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-7 text-[0.56rem] font-bold uppercase tracking-[0.14em] text-white/24">
          <p className="m-0">© 2026 GloboScience Inc. All rights reserved.</p>
          <p className="m-0">Regulatory intelligence · Global execution</p>
        </div>
      </div>
    </footer>
  );
}
