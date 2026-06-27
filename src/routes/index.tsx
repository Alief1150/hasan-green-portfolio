import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import heroForest from "@/assets/hero-forest.jpg";
import projFootstep from "@/assets/project-footstep.jpg";
import projCoral from "@/assets/project-coral.jpg";
import projPyrolysis from "@/assets/project-pyrolysis.jpg";
import projCommunity from "@/assets/project-community.jpg";
import galLeaf from "@/assets/gallery-leaf.jpg";
import galSeedling from "@/assets/gallery-seedling.jpg";
import galMangrove from "@/assets/gallery-mangrove.jpg";

import { Logo } from "@/components/Logo";
import { Reveal } from "@/components/Reveal";
import {
  IconArrow,
  IconAward,
  IconBolt,
  IconChat,
  IconClose,
  IconLeaf,
  IconLinkedIn,
  IconMail,
  IconMenu,
  IconRecycle,
  IconUsers,
} from "@/components/icons";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hasan Green Portfolio — Environmental Innovation by Hasan Ibnu Ali" },
      {
        name: "description",
        content:
          "Go-green portfolio of Hasan Ibnu Ali, featuring renewable energy experiments, Footstep Generator, conservation work, and youth sustainability initiatives.",
      },
      { property: "og:title", content: "Hasan Green Portfolio" },
      {
        property: "og:description",
        content:
          "Renewable energy experiments, Footstep Generator, conservation work, and youth sustainability initiatives.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HasanGreen,
});

const NAV = [
  { label: "Home", href: "#home" },
  { label: "Manifesto", href: "#manifesto" },
  { label: "Projects", href: "#projects" },
  { label: "Impact", href: "#impact" },
  { label: "Awards", href: "#awards" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

function Nav() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-5 sm:px-6">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-border bg-[color-mix(in_oklab,var(--surface-2)_85%,transparent)] px-4 py-2.5 backdrop-blur-md sm:px-5"
        style={{ boxShadow: "0 20px 60px -40px rgba(0,0,0,0.7)" }}
      >
        <a href="#home" className="flex items-center gap-2.5">
          <Logo className="h-8 w-8" />
          <span className="flex items-baseline gap-1.5">
            <span className="font-display text-lg leading-none">Hasan Green</span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground sm:inline">
              / Growth.
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV.slice(1, -1).map((n) => (
            <li key={n.href}>
              <a
                href={n.href}
                className="rounded-full px-3 py-2 text-sm text-foreground/85 transition-colors hover:bg-white/5 hover:text-foreground"
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href="#contact" className="hidden pill-btn pill-primary sm:inline-flex">
            Contact
            <IconArrow />
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-full border border-border text-foreground lg:hidden"
          >
            {open ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="mx-auto mt-2 max-w-6xl rounded-3xl border border-border bg-surface-2/95 p-3 backdrop-blur-md lg:hidden"
      >
        <ul className="grid gap-1">
          {NAV.map((n) => (
            <li key={n.href}>
              <a
                onClick={() => setOpen(false)}
                href={n.href}
                className="flex min-h-11 items-center justify-between rounded-2xl px-4 py-3 text-base hover:bg-white/5"
              >
                <span>{n.label}</span>
                <IconArrow />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="relative grain overflow-hidden pt-28 sm:pt-36"
      aria-labelledby="hero-title"
    >
      {/* Organic blobs */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-24 h-72 w-72 blob bg-leaf/15 blur-2xl sm:h-96 sm:w-96"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 top-1/3 h-64 w-64 blob-2 bg-terracotta/15 blur-2xl"
      />

      <div className="relative z-10 mx-auto grid max-w-6xl gap-10 px-5 pb-20 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:pb-32">
        <div className="lg:col-span-7">
          <Reveal>
            <span className="chip">
              <span className="h-1.5 w-1.5 rounded-full bg-leaf" /> Go-green portfolio · 2025
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h1
              id="hero-title"
              className="mt-5 text-balance font-display text-[clamp(2.6rem,7vw,5.8rem)] leading-[1.02] tracking-tight"
            >
              Turning <em className="not-italic text-leaf">footsteps</em> into{" "}
              <span className="italic">cleaner energy.</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              A go-green portfolio by <strong className="font-medium text-foreground">Hasan Ibnu Ali</strong>,
              focused on renewable energy experiments, conservation work, youth environmental
              leadership, and sustainability-driven innovation.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className="pill-btn pill-primary">
                Explore Projects <IconArrow />
              </a>
              <a href="#impact" className="pill-btn pill-ghost">
                View Impact
              </a>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <ul className="mt-8 flex flex-wrap gap-2">
              {["Renewable Energy", "Waste-to-Energy", "Conservation", "SDGs"].map((t) => (
                <li key={t} className="chip">{t}</li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="relative lg:col-span-5">
          <Reveal delay={120}>
            <div className="relative blob overflow-hidden border border-border">
              <img
                src={heroForest}
                alt="Sunlight filtering through a deep forest canopy"
                width={1536}
                height={1280}
                fetchPriority="high"
                decoding="async"
                className="h-[420px] w-full object-cover sm:h-[520px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-background/10 to-transparent" />
            </div>
          </Reveal>

          {/* Floating mark */}
          <div
            aria-hidden
            className="absolute -bottom-6 -left-4 hidden h-24 w-24 place-items-center rounded-full border border-border bg-surface-2 shadow-lg sm:grid"
          >
            <Logo className="h-12 w-12 sway" />
          </div>

          {/* Meta card */}
          <Reveal delay={240}>
            <div className="absolute -right-2 -top-4 hidden rounded-2xl border border-border bg-surface-2 px-4 py-3 font-mono text-[11px] uppercase tracking-widest text-muted-foreground sm:block">
              <div className="text-leaf">● live experiment</div>
              <div className="mt-1 text-foreground">Footstep Generator v0.3</div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Manifesto() {
  return (
    <section id="manifesto" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="chip"><IconLeaf className="h-3.5 w-3.5" /> Green Manifesto</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-5 text-balance font-display text-[clamp(2rem,4.6vw,3.6rem)] leading-[1.05]">
              Technology should grow <em className="not-italic text-leaf">with</em> the environment,
              not against it.
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <div className="mt-7 grid gap-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p>
                I'm a Computer and Network Engineering student exploring where engineering meets
                ecology. My work circles around small, honest experiments — converting the energy
                we already produce when we walk, finding value in what we throw away, and
                supporting the people who keep coastlines and communities alive.
              </p>
              <p>
                Each project here is grounded in real activity: workshop builds, conservation field
                work, and youth programs. Nothing inflated, nothing pretend. Just the steady work
                of growing cleaner ideas into things that can stand outside.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="relative lg:col-span-5">
          <Reveal delay={120}>
            <div className="grain blob-2 relative overflow-hidden border border-border">
              <img
                src={galLeaf}
                alt="A green leaf with water droplets, deep forest backdrop"
                width={800}
                height={800}
                loading="lazy"
                decoding="async"
                className="aspect-square w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={200}>
            <figure className="mt-4 soft-card blob-3 p-5">
              <blockquote className="font-display text-xl italic leading-snug">
                "Sustainability is a craft — small, repeated, and honest."
              </blockquote>
              <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                — field note, 2024
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const PILLARS = [
  {
    n: "01",
    title: "Renewable Energy Innovation",
    body: "Footstep Generator and other experiments converting everyday motion into usable electricity.",
    Icon: IconBolt,
  },
  {
    n: "02",
    title: "Waste-to-Energy Exploration",
    body: "Pyrolysis activity and small-scale waste conversion learning, in workshop settings.",
    Icon: IconRecycle,
  },
  {
    n: "03",
    title: "Conservation & Community Education",
    body: "Coral reef transplantation, marine ecosystem care, and waste education on Pulau Pramuka.",
    Icon: IconLeaf,
  },
  {
    n: "04",
    title: "Youth Leadership for SDGs",
    body: "UNICEF Generasi Terampil, environmental programs, and youth-led sustainability initiatives.",
    Icon: IconUsers,
  },
];

function Pillars() {
  return (
    <section id="impact" className="relative px-5 py-24 sm:px-8" aria-labelledby="impact-title">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="chip">Impact Pillars</p>
        </Reveal>
        <Reveal delay={80}>
          <h2
            id="impact-title"
            className="mt-4 max-w-2xl text-balance font-display text-[clamp(1.8rem,4vw,3rem)] leading-tight"
          >
            Four directions that shape every project I take on.
          </h2>
        </Reveal>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2">
          {PILLARS.map(({ n, title, body, Icon }, i) => (
            <Reveal key={n} delay={i * 90} as="li">
              <article
                className={`soft-card lift lift-hover relative h-full p-7 ${
                  i % 2 === 0 ? "blob-3" : "blob-2"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-leaf/15 text-leaf">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    {n}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-2xl leading-tight">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {body}
                </p>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Capstone() {
  return (
    <section
      id="capstone"
      className="relative grain overflow-hidden px-5 py-24 sm:px-8 sm:py-32"
      aria-labelledby="capstone-title"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-10 h-96 w-96 blob bg-leaf/10 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-6xl gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="chip"><IconBolt className="h-3.5 w-3.5" /> Signature project</p>
          </Reveal>
          <Reveal delay={80}>
            <h2
              id="capstone-title"
              className="mt-5 font-display text-[clamp(2.2rem,5vw,4rem)] leading-[1.02]"
            >
              Footstep <span className="italic text-leaf">Generator</span>.
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              A modular tile that turns the pressure of a footstep into a small amount of usable
              electricity. The intent is humble: explore how spaces with constant foot traffic —
              schoolyards, markets, walkways — could contribute a fraction of their own light.
            </p>
          </Reveal>

          <Reveal delay={200}>
            <dl className="mt-8 grid grid-cols-2 gap-4">
              {[
                ["Principle", "Piezoelectric conversion"],
                ["Form", "Modular tile prototype"],
                ["Status", "Workshop iteration"],
                ["Recognition", "Filed for IPR / HKI"],
              ].map(([k, v]) => (
                <div key={k} className="rounded-2xl border border-border p-4">
                  <dt className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    {k}
                  </dt>
                  <dd className="mt-2 font-display text-lg leading-tight">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={260}>
            <a href="#projects" className="mt-8 inline-flex pill-btn pill-ghost">
              See related work <IconArrow />
            </a>
          </Reveal>
        </div>

        <div className="relative lg:col-span-7">
          <Reveal delay={120}>
            <div className="blob overflow-hidden border border-border">
              <img
                src={projFootstep}
                alt="A wooden footstep generator prototype on a workshop bench"
                width={1024}
                height={768}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={220}>
            <p className="mt-4 max-w-md font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Why it matters — every walked-on surface is unused mechanical energy. The prototype
              treats motion as a quiet, shared resource.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const PROJECTS = [
  {
    title: "Footstep Generator",
    summary:
      "Piezoelectric tile prototype that converts walking pressure into small-scale electricity for ambient use.",
    tag: "Renewable Energy",
    img: projFootstep,
    details:
      "Iterated in a school workshop setting. The build explores mechanical-to-electrical conversion, tile durability, and how a network of tiles could supplement low-power lighting.",
  },
  {
    title: "Waste-to-Energy / Pyrolysis",
    summary:
      "Hands-on activity exploring how organic and plastic waste can be thermally converted into usable byproducts.",
    tag: "Circular Systems",
    img: projPyrolysis,
    details:
      "Conducted in a community workshop, the activity studied small reactor behaviour, heat control, and the limits and ethics of pyrolysis at neighbourhood scale.",
  },
  {
    title: "Sanggar Konversi Energi — SINERGI",
    summary:
      "Student energy-conversion studio: building, testing, and documenting renewable energy concepts together.",
    tag: "Youth Studio",
    img: galSeedling,
    details:
      "A peer-led space where members prototype small renewable energy ideas, share documentation, and present results to younger students and community members.",
  },
  {
    title: "Pulau Pramuka — Coral & Waste Education",
    summary:
      "Field activity covering coral reef transplantation, marine ecosystem care, and waste awareness on the island.",
    tag: "Conservation",
    img: projCoral,
    details:
      "Worked alongside local guides to plant coral fragments on prepared substrates and ran short waste-education sessions with visiting youth groups.",
  },
];

function Projects() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  return (
    <section id="projects" className="relative px-5 py-24 sm:px-8" aria-labelledby="projects-title">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-end justify-between gap-6">
          <div>
            <Reveal><p className="chip">Projects</p></Reveal>
            <Reveal delay={80}>
              <h2
                id="projects-title"
                className="mt-4 max-w-2xl font-display text-[clamp(1.9rem,4vw,3rem)] leading-tight"
              >
                Energy &amp; environment work, kept small and honest.
              </h2>
            </Reveal>
          </div>
        </div>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2">
          {PROJECTS.map((p, i) => {
            const open = openIdx === i;
            const panelId = `proj-${i}`;
            return (
              <Reveal key={p.title} delay={i * 80} as="li">
                <article className="soft-card lift lift-hover flex h-full flex-col overflow-hidden blob-3">
                  <div className="relative overflow-hidden border-b border-border">
                    <img
                      src={p.img}
                      alt={p.title}
                      width={1024}
                      height={768}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-4 p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-2xl leading-tight">{p.title}</h3>
                      <span className="chip shrink-0">{p.tag}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {p.summary}
                    </p>
                    <div className="mt-auto">
                      <button
                        type="button"
                        aria-expanded={open}
                        aria-controls={panelId}
                        onClick={() => setOpenIdx(open ? null : i)}
                        className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm transition hover:bg-white/5"
                      >
                        {open ? "Hide details" : "View details"}
                        <IconArrow />
                      </button>
                      <div
                        id={panelId}
                        hidden={!open}
                        className="mt-4 rounded-2xl border border-border bg-background/30 p-4 text-sm leading-relaxed text-muted-foreground"
                      >
                        {p.details}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

const TIMELINE = [
  ["Curiosity", "Early experiments in renewable energy and electronics."],
  ["UNICEF Generasi Terampil", "Joined youth program focused on SDG-aligned skills."],
  ["Footstep Generator", "Workshop iteration of the piezoelectric tile prototype."],
  ["Youth Pioneer — Environment & Tourism", "Recognised at youth pioneer category."],
  ["Pulau Pramuka", "Coral transplantation and waste-education field activity."],
  ["SINERGI Studio", "Co-built a student energy-conversion studio."],
  ["Now", "Continuing the green portfolio — small, honest, repeated work."],
];

function Timeline() {
  return (
    <section className="relative px-5 py-24 sm:px-8" aria-labelledby="path-title">
      <div className="mx-auto max-w-6xl">
        <Reveal><p className="chip">Growth path</p></Reveal>
        <Reveal delay={80}>
          <h2
            id="path-title"
            className="mt-4 max-w-2xl font-display text-[clamp(1.9rem,4vw,3rem)] leading-tight"
          >
            A winding trail, not a corporate ladder.
          </h2>
        </Reveal>

        <ol className="relative mt-14 grid gap-10">
          {/* dashed connector */}
          <svg
            aria-hidden
            className="pointer-events-none absolute left-5 top-0 hidden h-full w-16 md:block"
            viewBox="0 0 64 800"
            preserveAspectRatio="none"
          >
            <path
              d="M32 0 C 0 150, 64 250, 32 400 S 0 650, 32 800"
              stroke="var(--leaf)"
              strokeWidth="1.5"
              strokeDasharray="4 8"
              fill="none"
              opacity="0.6"
            />
          </svg>

          {TIMELINE.map(([title, body], i) => (
            <Reveal key={title} delay={i * 60} as="li">
              <div className="grid grid-cols-[44px_1fr] items-start gap-5 md:grid-cols-[80px_1fr] md:gap-8">
                <div className="relative grid place-items-center pt-2">
                  <span className="h-3 w-3 rounded-full bg-leaf shadow-[0_0_0_6px_rgba(70,166,106,0.18)]" />
                </div>
                <div className="soft-card blob-3 p-6">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-display text-xl leading-tight sm:text-2xl">{title}</h3>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                      Stage {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

const FIELD_NOTES = [
  {
    img: projCoral,
    title: "Coral fragment, planted",
    meta: "Pulau Pramuka · Marine",
    caption: "Fragments fixed to prepared substrate — the smallest possible promise.",
  },
  {
    img: projCommunity,
    title: "Waste education circle",
    meta: "Community · Youth",
    caption: "Short outdoor session before the clean-up — sorting, sources, simple language.",
  },
  {
    img: galMangrove,
    title: "Mangrove edge",
    meta: "Coastal · Ecosystem",
    caption: "Roots holding the line between sea and soil. The first quiet defence.",
  },
];

function FieldNotes() {
  return (
    <section className="relative px-5 py-24 sm:px-8" aria-labelledby="notes-title">
      <div className="mx-auto max-w-6xl">
        <Reveal><p className="chip">Field notes</p></Reveal>
        <Reveal delay={80}>
          <h2
            id="notes-title"
            className="mt-4 max-w-2xl font-display text-[clamp(1.9rem,4vw,3rem)] leading-tight"
          >
            Conservation, written in the margin of the page.
          </h2>
        </Reveal>

        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {FIELD_NOTES.map((n, i) => (
            <Reveal key={n.title} delay={i * 80} as="li">
              <figure className="soft-card grain h-full overflow-hidden blob-3">
                <div className="overflow-hidden border-b border-border">
                  <img
                    src={n.img}
                    alt={n.title}
                    width={1024}
                    height={768}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <figcaption className="space-y-3 p-5">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    {n.meta}
                  </p>
                  <h3 className="font-display text-xl leading-tight">{n.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{n.caption}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

const AWARDS = [
  { title: "Footstep Generator — IPR / HKI Filing", year: "Recognition", note: "Intellectual property recognition for the prototype concept." },
  { title: "National SMK Innovation Competition — United Tractors", year: "Competition", note: "Participated in the national innovation competition track." },
  { title: "Youth Pioneer — Environment & Tourism", year: "Award", note: "Youth pioneer recognition for environment and tourism category." },
  { title: "Youth Scientific Paper", year: "Award", note: "Recognised entry in a youth scientific paper competition." },
  { title: "UNICEF Generasi Terampil", year: "Program", note: "Selected participant in the UNICEF youth program with SDG focus." },
];

function Awards() {
  return (
    <section id="awards" className="relative px-5 py-24 sm:px-8" aria-labelledby="awards-title">
      <div className="mx-auto max-w-6xl">
        <Reveal><p className="chip"><IconAward className="h-3.5 w-3.5" /> Recognition</p></Reveal>
        <Reveal delay={80}>
          <h2
            id="awards-title"
            className="mt-4 max-w-2xl font-display text-[clamp(1.9rem,4vw,3rem)] leading-tight"
          >
            Awards &amp; recognition, kept factual.
          </h2>
        </Reveal>

        <ul className="mt-12 grid gap-4 md:grid-cols-2">
          {AWARDS.map((a, i) => (
            <Reveal key={a.title} delay={i * 60} as="li">
              <article className="soft-card lift lift-hover flex items-start gap-5 rounded-3xl p-6">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-terracotta/15 text-terracotta">
                  <IconAward />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-xl leading-tight">{a.title}</h3>
                    <span className="chip">{a.year}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a.note}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

const GALLERY = [
  { img: galLeaf, caption: "Leaf, after rain" },
  { img: projCoral, caption: "Reef, transplanted" },
  { img: galMangrove, caption: "Mangrove roots" },
  { img: projFootstep, caption: "Footstep tile, bench" },
  { img: galSeedling, caption: "Seedling in soil" },
  { img: projCommunity, caption: "Community clean-up" },
];

function Gallery() {
  return (
    <section id="gallery" className="relative px-5 py-24 sm:px-8" aria-labelledby="gallery-title">
      <div className="mx-auto max-w-6xl">
        <Reveal><p className="chip">Gallery</p></Reveal>
        <Reveal delay={80}>
          <h2
            id="gallery-title"
            className="mt-4 max-w-2xl font-display text-[clamp(1.9rem,4vw,3rem)] leading-tight"
          >
            Quiet evidence from the field and the bench.
          </h2>
        </Reveal>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {GALLERY.map((g, i) => (
            <Reveal key={g.caption} delay={i * 60} as="li">
              <figure className="group relative overflow-hidden rounded-3xl border border-border">
                <img
                  src={g.img}
                  alt={g.caption}
                  width={800}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-background/90 to-transparent p-3 font-mono text-[10px] uppercase tracking-widest text-foreground sm:p-4">
                  <span>{g.caption}</span>
                  <span className="text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Evidence() {
  return (
    <section className="relative px-5 py-24 sm:px-8" aria-labelledby="evidence-title">
      <div className="mx-auto max-w-6xl">
        <Reveal><p className="chip">Evidence &amp; documentation</p></Reveal>
        <Reveal delay={80}>
          <h2
            id="evidence-title"
            className="mt-4 max-w-2xl font-display text-[clamp(1.7rem,3.6vw,2.6rem)] leading-tight"
          >
            Sourced from real activity, not invented.
          </h2>
        </Reveal>

        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            { k: "Source 01", t: "Original Google Sites portfolio", d: "Earlier general portfolio with project records and certificates." },
            { k: "Source 02", t: "Scraped documentation", d: "Workshop notes and program documentation used as content base." },
            { k: "Source 03", t: "Certificates &amp; media", d: "Program certificates and event documentation, where available." },
          ].map((s, i) => (
            <Reveal key={s.t} delay={i * 70} as="li">
              <article className="soft-card h-full rounded-3xl p-6">
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  {s.k}
                </p>
                <h3
                  className="mt-3 font-display text-xl leading-tight"
                  dangerouslySetInnerHTML={{ __html: s.t }}
                />
                <p
                  className="mt-2 text-sm leading-relaxed text-muted-foreground"
                  dangerouslySetInnerHTML={{ __html: s.d }}
                />
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section
      id="contact"
      className="relative grain overflow-hidden px-5 py-24 sm:px-8 sm:py-32"
      aria-labelledby="contact-title"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 bottom-0 h-96 w-96 blob bg-terracotta/15 blur-3xl"
      />
      <div className="relative mx-auto max-w-4xl text-center">
        <Reveal><p className="chip"><IconLeaf className="h-3.5 w-3.5" /> Contact</p></Reveal>
        <Reveal delay={80}>
          <h2
            id="contact-title"
            className="mt-5 text-balance font-display text-[clamp(2.2rem,5.5vw,4.4rem)] leading-[1.02]"
          >
            Let's grow cleaner ideas into <em className="not-italic text-leaf">real projects.</em>
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Open to collaborations on renewable energy experiments, conservation programs, and
            youth-led sustainability work.
          </p>
        </Reveal>

        <Reveal delay={240}>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a
              href="https://wa.me/"
              aria-label="Message Hasan on WhatsApp"
              className="pill-btn pill-primary"
            >
              <IconChat /> WhatsApp
            </a>
            <a
              href="mailto:hasan@example.com"
              aria-label="Email Hasan"
              className="pill-btn pill-ghost"
            >
              <IconMail /> Email
            </a>
            <a
              href="https://www.linkedin.com/"
              aria-label="Open Hasan's LinkedIn"
              className="pill-btn pill-ghost"
              rel="noopener noreferrer"
              target="_blank"
            >
              <IconLinkedIn /> LinkedIn
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border px-5 pb-10 pt-14 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <Logo className="h-10 w-10" />
            <div>
              <p className="font-display text-2xl leading-none">Hasan Ibnu Ali</p>
              <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                Green Innovation Portfolio · Growth.
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
            A small, honest record of environmental innovation work — kept close to the ground,
            and built to outlast the trend.
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            Sections
          </p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="text-foreground/85 hover:text-foreground">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            Contact
          </p>
          <ul className="mt-4 grid gap-2 text-sm">
            <li><a className="hover:text-foreground" href="mailto:hasan@example.com">hasan@example.com</a></li>
            <li><a className="hover:text-foreground" href="https://wa.me/" rel="noopener noreferrer">WhatsApp</a></li>
            <li><a className="hover:text-foreground" href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-border pt-6 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
        <p>© {new Date().getFullYear()} Hasan Ibnu Ali</p>
        <p>Grown with care · Built to be quiet</p>
      </div>
    </footer>
  );
}

function HasanGreen() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <Nav />
      <main id="main">
        <Hero />
        <Manifesto />
        <Pillars />
        <Capstone />
        <Projects />
        <Timeline />
        <FieldNotes />
        <Awards />
        <Gallery />
        <Evidence />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
