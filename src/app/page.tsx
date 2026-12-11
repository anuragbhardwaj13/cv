import Image from "next/image";
import { Metadata } from "next";
import { RESUME_DATA } from "@/data/resume-data";
import { CommandMenu } from "@/components/command-menu";
import { Clock } from "@/components/clock";
import { Scratchpad } from "@/components/scratchpad";
import { PrintButton } from "@/components/print-button";

export const metadata: Metadata = {
  title: `${RESUME_DATA.name}: ${RESUME_DATA.role}`,
  description: RESUME_DATA.about,
};

const SECTIONS = [
  { id: "work", title: "Selected work" },
  { id: "index", title: "Everything else" },
  { id: "experience", title: "Experience" },
  { id: "about", title: "About" },
  { id: "scratchpad", title: "Scratchpad" },
  { id: "contact", title: "Contact" },
] as const;

type Project = (typeof RESUME_DATA.projects)[number];
const featured = RESUME_DATA.projects.filter(
  (p): p is Extract<Project, { featured: true }> => p.featured,
);
const others = RESUME_DATA.projects.filter((p) => !p.featured);
const pad = (n: number) => String(n).padStart(2, "0");

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden
      className={`inline-block size-[0.8em] ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M4 12 12 4M5.5 4H12v6.5" />
    </svg>
  );
}

function SectionHead({
  n,
  id,
  title,
  aside,
}: {
  n: number;
  id: string;
  title: string;
  aside?: string;
}) {
  return (
    <div
      id={id}
      className="reveal flex scroll-mt-20 items-end justify-between gap-6 border-b border-ink pb-3"
    >
      <h2 className="font-display text-[clamp(2rem,5vw,3.75rem)] font-semibold leading-none tracking-[-0.035em] [font-stretch:90%]">
        <span className="meta mr-3 align-top text-[11px] tracking-normal">
          ({pad(n)})
        </span>
        {title}
      </h2>
      {aside ? (
        <span className="meta hidden pb-1 sm:block print:hidden">{aside}</span>
      ) : null}
    </div>
  );
}

export default function Page() {
  const { contact } = RESUME_DATA;
  const current = RESUME_DATA.work[0];

  return (
    <>
      <div className="grain print:hidden" aria-hidden />

      {/* ───────────── Top bar ───────────── */}
      <header className="sticky top-0 z-40 border-b border-rule bg-paper/85 backdrop-blur-md print:hidden">
        <nav className="mx-auto flex h-14 max-w-[1400px] items-center justify-between gap-6 px-5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-soft md:px-10">
          <a href="#top" className="font-display text-base font-bold normal-case tracking-tight text-ink">
            AB<span className="text-accent-ink">.</span>
          </a>
          <ul className="hidden items-center gap-7 whitespace-nowrap xl:flex">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="transition-colors hover:text-ink">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-5">
            <span className="hidden sm:inline">
              Gurugram <Clock />
            </span>
            <CommandMenu
              email={contact.email}
              sections={[...SECTIONS]}
              links={contact.social.map((s) => ({ url: s.url, title: s.name }))}
            />
            <a
              href={`mailto:${contact.email}`}
              className="bg-ink px-3 py-1.5 text-paper transition-colors hover:bg-accent-ink"
            >
              Say hello
            </a>
          </div>
        </nav>
      </header>

      <main id="top" className="mx-auto max-w-[1400px] px-5 md:px-10 print:max-w-none print:px-0">
        {/* ───────────── Hero ───────────── */}
        <section className="pb-14 pt-12 md:pb-20 md:pt-20 print:pb-6 print:pt-0">
          <div className="meta mb-8 flex flex-wrap items-center gap-x-6 gap-y-2 print:hidden">
            <span className="inline-flex items-center gap-2">
              <span className="pulse-dot" />
              {current.title.replace(/ 1$/, "")} at {current.company}
            </span>
            <span>Portfolio &amp; CV / {new Date().getFullYear()}</span>
          </div>

          <h1 className="hero-name font-display font-bold leading-[0.86] tracking-[-0.045em] [font-stretch:88%]">
            <span className="block">Anurag</span>
            <span className="block pl-[0.6em] font-serif font-normal italic tracking-[-0.04em] text-accent-ink print:pl-0 print:text-ink">
              Bhardwaj
            </span>
          </h1>

          <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-12 print:mt-4 print:block">
            <p className="max-w-[34ch] text-pretty text-[clamp(1.4rem,2.6vw,2.15rem)] leading-[1.15] tracking-[-0.01em] md:col-span-7 print:max-w-none print:text-[13pt]">
              {RESUME_DATA.role} who likes the whole stack. {RESUME_DATA.about}
            </p>

            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 self-end font-mono text-[12px] md:col-span-5 md:col-start-8 print:mt-3 print:flex print:flex-wrap print:gap-x-6">
              <div>
                <dt className="meta mb-1">Based in</dt>
                <dd>
                  <a href={RESUME_DATA.locationLink} target="_blank" className="link">
                    {RESUME_DATA.location}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="meta mb-1">Currently</dt>
                <dd>{current.company}, since {current.start}</dd>
              </div>
              <div>
                <dt className="meta mb-1">Email</dt>
                <dd>
                  <a href={`mailto:${contact.email}`} className="link break-all">
                    {contact.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="meta mb-1">Elsewhere</dt>
                <dd className="flex flex-wrap gap-x-3">
                  {contact.social.map((s) => (
                    <a key={s.name} href={s.url} target="_blank" className="link">
                      {s.name}
                    </a>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </main>

      {/* ───────────── Marquee ───────────── */}
      <div className="marquee border-y border-ink py-3 print:hidden" aria-hidden>
        <div className="marquee-track font-display text-[clamp(1.25rem,2.5vw,2rem)] font-medium tracking-[-0.02em]">
          {[0, 1].map((k) => (
            <span key={k} className="flex shrink-0 items-center">
              {RESUME_DATA.skills.map((s) => (
                <span key={s} className="flex items-center">
                  <span className="px-5">{s}</span>
                  <span className="text-accent-ink">✳</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <main className="mx-auto max-w-[1400px] px-5 md:px-10 print:max-w-none print:px-0">
        {/* ───────────── Selected work (stacking panels) ───────────── */}
        <section className="pt-24 md:pt-32 print:pt-6">
          <SectionHead
            n={1}
            id="work"
            title="Selected work"
            aside={`${featured.length} projects, all live`}
          />

          <div className="relative">
            {featured.map((p, i) => (
              <article
                key={p.title}
                style={{ ["--stack-top" as string]: `${4.5 + i * 0.9}rem` }}
                className="stack-panel group border-b border-rule bg-paper py-10 md:py-14 print:static print:py-4"
              >
                <div className="grid gap-8 md:grid-cols-12 md:gap-10">
                  <div className="flex flex-col md:col-span-5">
                    <div className="meta flex items-center justify-between">
                      <span>
                        {pad(i + 1)} / {pad(featured.length)}
                      </span>
                      <span>
                        {p.kind}
                        {"year" in p ? `, ${p.year}` : ""}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-[clamp(2.25rem,4.5vw,4rem)] font-semibold leading-[0.95] tracking-[-0.04em] [font-stretch:90%] print:mt-1 print:text-[16pt]">
                      <a href={p.link.href} target="_blank" className="transition-colors hover:text-accent-ink">
                        {p.title}
                      </a>
                    </h3>
                    <p className="mt-2 text-xl italic text-ink-soft print:text-[11pt]">
                      {p.tagline}
                    </p>

                    <p className="mt-6 max-w-[52ch] text-pretty text-[17px] leading-relaxed text-ink-soft print:mt-1 print:text-[10pt]">
                      {p.description}
                    </p>

                    <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-faint print:mt-1">
                      {p.techStack.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>

                    <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 md:mt-auto md:pt-8 print:mt-1 print:pt-0">
                      <a
                        href={p.link.href}
                        target="_blank"
                        className="inline-flex w-fit items-center gap-2 border-b border-ink pb-1 font-mono text-[12px] transition-colors hover:border-accent-ink hover:text-accent-ink print:border-0"
                      >
                        {p.link.label}
                        <Arrow className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 print:hidden" />
                      </a>
                      {"architecture" in p ? (
                        <a
                          href={p.architecture.href}
                          target="_blank"
                          className="inline-flex w-fit items-center gap-2 border-b border-ink pb-1 font-mono text-[12px] transition-colors hover:border-accent-ink hover:text-accent-ink print:border-0"
                        >
                          {p.architecture.label}
                          <Arrow className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 print:hidden" />
                        </a>
                      ) : null}
                    </div>
                  </div>

                  <a
                    href={p.link.href}
                    target="_blank"
                    tabIndex={-1}
                    className="relative block overflow-hidden border border-rule bg-secondary md:col-span-7 print:hidden"
                  >
                    <Image
                      src={p.image}
                      alt={`${p.title} homepage`}
                      width={1440}
                      height={900}
                      sizes="(min-width: 768px) 58vw, 100vw"
                      className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                      priority={i === 0}
                    />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ───────────── Index of other projects ───────────── */}
        <section className="pt-24 md:pt-32 print:pt-6">
          <SectionHead
            n={2}
            id="index"
            title="Everything else"
            aside="Apps, tools, experiments"
          />
          <ol>
            {others.map((p, i) => (
              <li key={p.title} className="reveal border-b border-rule">
                <a
                  href={p.link.href}
                  target="_blank"
                  className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 py-5 transition-colors hover:bg-secondary/60 md:grid-cols-[3rem_minmax(0,2.2fr)_minmax(0,3fr)_minmax(0,2.6fr)_5.5rem_1.25rem] md:px-2 print:grid-cols-[1fr_2fr] print:py-1.5"
                >
                  <span className="meta print:hidden">{pad(i + featured.length + 1)}</span>
                  <span className="font-display text-2xl font-semibold tracking-[-0.03em] transition-colors group-hover:text-accent-ink print:text-[11pt]">
                    {p.title}
                  </span>
                  <span className="col-start-2 italic text-ink-soft md:col-start-auto print:col-start-auto">
                    {p.tagline}
                  </span>
                  <span className="meta hidden md:block print:hidden">
                    {p.techStack.join(" · ")}
                  </span>
                  <span className="meta hidden md:block print:hidden">{p.kind}</span>
                  <Arrow className="col-start-3 row-start-1 justify-self-end md:col-start-auto md:row-start-auto text-ink-faint transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-ink print:hidden" />
                </a>
              </li>
            ))}
          </ol>
        </section>

        {/* ───────────── Experience ───────────── */}
        <section className="pt-24 md:pt-32 print:pt-6">
          <SectionHead n={3} id="experience" title="Experience" aside="Since 2022" />
          <ol>
            {RESUME_DATA.work.map((w) => (
              <li
                key={w.company}
                className="reveal grid gap-4 border-b border-rule py-10 md:grid-cols-12 md:gap-10 print:grid-cols-12 print:gap-4 print:py-3"
              >
                <div className="meta md:col-span-3 print:col-span-3">
                  {w.start} — {w.end ?? "Now"}
                  <br />
                  <span className="text-ink-faint">{w.badges.join(", ")}</span>
                </div>
                <div className="md:col-span-4 print:col-span-3">
                  <h3 className="font-display text-3xl font-semibold leading-none tracking-[-0.035em] print:text-[13pt]">
                    <a href={w.link} target="_blank" className="transition-colors hover:text-accent-ink">
                      {w.company}
                    </a>
                  </h3>
                  <p className="mt-2 text-lg italic text-ink-soft print:text-[10pt]">{w.title}</p>
                </div>
                <ul className="space-y-3 text-[17px] leading-relaxed md:col-span-5 print:col-span-6 print:space-y-1 print:text-[10pt]">
                  {w.highlights.map((h) => (
                    <li key={h} className="grid grid-cols-[1.25rem_1fr]">
                      <span className="text-accent-ink">—</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        {/* ───────────── About ───────────── */}
        <section className="pt-24 md:pt-32 print:pt-6">
          <SectionHead n={4} id="about" title="About" />
          <div className="grid gap-12 pt-10 md:grid-cols-12 md:gap-10 print:block print:pt-3">
            <div className="reveal md:col-span-7">
              <p className="dropcap text-pretty text-[clamp(1.3rem,2.1vw,1.75rem)] leading-[1.4] print:text-[11pt]">
                {RESUME_DATA.summary}
              </p>
              <div className="mt-10 flex items-center gap-4 print:hidden">
                <Image
                  src={RESUME_DATA.avatarUrl}
                  alt={RESUME_DATA.name}
                  width={56}
                  height={56}
                  className="size-14 object-cover grayscale"
                />
                <p className="meta leading-relaxed">
                  {RESUME_DATA.name}
                  <br />
                  {RESUME_DATA.location}
                </p>
              </div>
            </div>

            <div className="reveal space-y-8 md:col-span-4 md:col-start-9 print:mt-4 print:space-y-2">
              {RESUME_DATA.skillGroups.map((g) => (
                <div key={g.label} className="border-t border-rule pt-3 print:border-0 print:pt-0">
                  <h3 className="meta mb-2 print:mb-0">{g.label}</h3>
                  <p className="text-lg leading-snug print:text-[10pt]">{g.items.join(", ")}</p>
                </div>
              ))}
              {RESUME_DATA.education.map((e) => (
                <div key={e.school} className="border-t border-rule pt-3 print:border-0 print:pt-0">
                  <h3 className="meta mb-2 print:mb-0">Education</h3>
                  <p className="text-lg leading-snug print:text-[10pt]">
                    {e.degree}
                    <br />
                    <span className="italic text-ink-soft">
                      {e.school}, {e.start}–{e.end}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      {/* ───────────── Scratchpad (full-bleed) ───────────── */}
      <Scratchpad />

      <main className="mx-auto max-w-[1400px] px-5 md:px-10 print:max-w-none print:px-0">
        {/* ───────────── Contact ───────────── */}
        <section id="contact" className="scroll-mt-20 pb-16 pt-28 md:pt-40 print:hidden">
          <p className="meta mb-6">(06) Contact</p>
          <h2 className="font-display text-[clamp(3rem,10vw,9.5rem)] font-bold leading-[0.85] tracking-[-0.055em] [font-stretch:85%]">
            Got something
            <br />
            <span className="font-serif font-normal italic tracking-[-0.04em]">to build?</span>
          </h2>
          <a
            href={`mailto:${contact.email}`}
            className="group mt-12 inline-flex items-baseline gap-3 border-b-2 border-ink pb-2 font-display text-[clamp(1.25rem,3.2vw,2.75rem)] font-medium tracking-[-0.03em] transition-colors hover:border-accent-ink hover:text-accent-ink"
          >
            {contact.email}
            <Arrow className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
          </a>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 font-mono text-[12px] uppercase tracking-[0.08em]">
            {contact.social.map((s) => (
              <a key={s.name} href={s.url} target="_blank" className="link">
                {s.name}
              </a>
            ))}
            <a href={`tel:${contact.tel}`} className="link">
              {contact.tel.replace(/^\+91/, "+91 ")}
            </a>
          </div>
        </section>

        {/* print-only contact line */}
        <p className="hidden pt-6 font-mono text-[9pt] print:block">
          {contact.email} · {contact.tel} · github.com/anuragbhardwaj13 · anuragb.dev
        </p>
      </main>

      <footer className="border-t border-rule print:hidden">
        <div className="meta mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-5 py-6 md:px-10">
          <span>© {new Date().getFullYear()} {RESUME_DATA.name}</span>
          <span className="hidden md:inline">
            Set in Bricolage Grotesque, Newsreader &amp; IBM Plex Mono
          </span>
          <span className="flex gap-6">
            <PrintButton className="uppercase tracking-[0.08em] transition-colors hover:text-ink" />
            <a href="#top" className="transition-colors hover:text-ink">
              Back to top ↑
            </a>
          </span>
        </div>
      </footer>
    </>
  );
}
