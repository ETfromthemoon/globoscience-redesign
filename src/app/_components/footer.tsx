import Image from "next/image";
import Link from "next/link";

const LINKS = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Expertise", href: "/expertise" },
  { label: "Approach", href: "/approach" },
  { label: "Why GloboScience", href: "/why-globoscience" },
  { label: "Global Network", href: "/global-network" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink py-16 text-white">
      <div className="shell relative z-10">
        <div className="grid gap-14 border-b border-white/10 pb-14 md:grid-cols-[1.3fr_0.7fr_0.7fr]">
          <div>
            <div className="mb-8 inline-flex">
              <Image
                src="/assets/glob-logo.png"
                alt="GloboScience"
                width={2560}
                height={492}
                className="h-auto w-[210px] brightness-0 invert opacity-90"
              />
            </div>
            <p className="display-serif max-w-[11ch] text-[clamp(2.3rem,4vw,4rem)] leading-[0.92] text-[#f1efe7]">
              Science becomes direction.
            </p>
          </div>

          <div>
            <p className="technical-label mb-6 text-brand">Navigate</p>
            <nav className="flex flex-col gap-3">
              {LINKS.map((link) => (
                <Link key={link.label} href={link.href} className="text-sm text-white/48 transition-colors hover:text-white">
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <p className="technical-label mb-6 text-brand">Connect</p>
            <div className="flex flex-col gap-3 text-sm">
              <a href="mailto:innovate@globoscience.com" className="text-white/48 transition-colors hover:text-white">Email</a>
              <a href="https://www.linkedin.com/company/40735184/" target="_blank" rel="noreferrer" className="text-white/48 transition-colors hover:text-white">LinkedIn ↗</a>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-7 text-[0.62rem] font-medium tracking-[0.04em] text-white/24">
          <p className="m-0">© 2026 GloboScience Inc. All rights reserved.</p>
          <p className="m-0">Regulatory intelligence · Global execution</p>
        </div>
      </div>
    </footer>
  );
}
