import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import cvPdf from "../../assets/hasan-ibnu-ali_full_cv.pdf";
import sfhCertificate from "../../../../assets/optimized/certificates/sfh.webp";
import unicefCertificate from "../../../../assets/optimized/certificates/unicef.webp";
import workshopCertificate from "../../../../assets/optimized/certificates/workshop.webp";
import footstep1 from "../../../../assets/optimized/footstep_generator.webp";
import footstep2 from "../../../../assets/optimized/footstep_generator_2.webp";
import footstep3 from "../../../../assets/optimized/footstep_generator_3.webp";
import footstep4 from "../../../../assets/optimized/footstep_generator_4.webp";
import hasanPhoto from "../../../../assets/optimized/hasan-photo.webp";
import scienceAward from "../../../../assets/optimized/juara2ipa.webp";
import hkiImage from "../../../../assets/optimized/surat-pencatatan-ciptaan-haki.webp";
import projCoral from "@/assets/project-coral.jpg";
import projCommunity from "@/assets/project-community.jpg";
import projPyrolysis from "@/assets/project-pyrolysis.jpg";
import { AccordionSpring } from "@/components/AccordionSpring";
import { CopyToast } from "@/components/CopyToast";
import { CursorTrail } from "@/components/CursorTrail";
import { GradientShimmerText } from "@/components/GradientShimmerText";
import { KineticSection as Reveal } from "@/components/KineticSection";
import { KineticStat } from "@/components/KineticStat";
import { LikeBurstButton } from "@/components/LikeBurstButton";
import { Logo } from "@/components/Logo";
import { MagneticButton } from "@/components/MagneticButton";
import { MomentumMarquee } from "@/components/MomentumMarquee";
import { OdometerCount } from "@/components/OdometerCount";
import { RippleButton } from "@/components/RippleButton";
import { SplineEnergyVisual } from "@/components/SplineEnergyVisual";
import {
  IconArrow,
  IconAward,
  IconBolt,
  IconChat,
  IconClose,
  IconGithub,
  IconGlobe,
  IconInstagram,
  IconLeaf,
  IconLinkedIn,
  IconMail,
  IconMenu,
  IconRecycle,
  IconUsers,
} from "@/components/icons";

// TODO: set the final green-portfolio domain when it is available.
const SITE_URL = "";

const VERIFIED_LINKS = {
  whatsapp: "https://wa.me/6287874407390",
  email: "mailto:luckm6082@gmail.com",
  website: "https://sites.google.com/view/hasan-ibnu-ali-",
  linkedin: "https://www.linkedin.com/in/hasan-ibnu-ali-3487992a1/",
  instagram: "https://www.instagram.com/llaki2243?igsh=NWYwMmNkODU5dXRv",
};

const CONTACT_LINKS = [
  {
    label: "WhatsApp",
    href: VERIFIED_LINKS.whatsapp,
    ariaLabel: "Message Hasan Ibnu Ali on WhatsApp",
    external: true,
    Icon: IconChat,
  },
  {
    label: "Email",
    href: VERIFIED_LINKS.email,
    ariaLabel: "Email Hasan Ibnu Ali",
    external: false,
    Icon: IconMail,
  },
  {
    label: "Website",
    href: VERIFIED_LINKS.website,
    ariaLabel: "Open Hasan Ibnu Ali website",
    external: true,
    Icon: IconGlobe,
  },
  {
    label: "LinkedIn",
    href: VERIFIED_LINKS.linkedin,
    ariaLabel: "Open Hasan Ibnu Ali LinkedIn profile",
    external: true,
    Icon: IconLinkedIn,
  },
  {
    label: "Instagram",
    href: VERIFIED_LINKS.instagram,
    ariaLabel: "Open Hasan Ibnu Ali Instagram profile",
    external: true,
    Icon: IconInstagram,
  },
] as const;

const HERO_STATS = [
  {
    label: "Core Focus",
    title: "Infinity Green",
    summary: "Environmental initiative centered on practical renewable-energy direction.",
    details:
      "Infinity Green positions Hasan Ibnu Ali's work around environmental action, renewable-energy exploration, and practical sustainable-energy research without overstating institutional scale.",
  },
  {
    label: "Program Concept",
    title: "Reenergy",
    summary:
      "Waste-to-energy exploration framed as education, experiments, and green systems thinking.",
    details:
      "Reenergy responds to waste issues through renewable-energy conversion concepts, focusing on how discarded materials can become starting points for prototype learning and environmental education.",
  },
  {
    label: "Prototype Lens",
    title: "Footstep Generator",
    summary:
      "A symbolic renewable-energy prototype that turns movement into a cleaner energy narrative.",
    details:
      "The Footstep Generator anchors the site's innovation story: movement, conversion, and cleaner-energy experimentation are translated into a prototype language that remains factual and educational.",
  },
];

const MARQUEE_ITEMS = [
  "Infinity Green",
  "Reenergy",
  "Footstep Generator",
  "Waste-to-Energy",
  "Youth Innovation",
  "Renewable Energy",
  "Coral Reef Conservation",
  "Environmental Education",
  "SDGs",
  "Sustainable Future",
  "Energy Conversion",
  "Green Technology",
];

const FACT_STATS = [
  {
    value: 700,
    suffix: "+",
    label: "Publications handled",
    note: "Processed and validated at BPS Pusat during the Jul-Dec 2025 internship.",
  },
  {
    value: 150,
    suffix: "+",
    label: "National publications",
    note: "Managed data matching and metadata for 150+ national publications.",
  },
  {
    value: 50,
    suffix: "+",
    label: "Local students reached",
    note: "Coral reef conservation and waste-education outreach in Kepulauan Seribu, Apr 2025.",
  },
  {
    value: 2025,
    label: "HKI year",
    note: "Footstep Generator intellectual property record and innovation milestone year.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hasan Ibnu Ali - Go-Green Portfolio | Infinity Green & Reenergy" },
      {
        name: "description",
        content:
          "Go-green portfolio of Hasan Ibnu Ali, featuring Infinity Green, Reenergy, renewable energy experiments, Footstep Generator, waste-to-energy exploration, conservation work, and youth sustainability initiatives.",
      },
      {
        property: "og:title",
        content: "Hasan Ibnu Ali - Go-Green Portfolio | Infinity Green & Reenergy",
      },
      {
        property: "og:description",
        content:
          "Infinity Green, Reenergy, Footstep Generator, waste-to-energy exploration, conservation work, and youth sustainability initiatives by Hasan Ibnu Ali.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: hasanPhoto },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Hasan Ibnu Ali - Go-Green Portfolio" },
      {
        name: "twitter:description",
        content: "Infinity Green, Reenergy, renewable-energy experiments, and conservation work.",
      },
      ...(SITE_URL ? [{ property: "og:url", content: SITE_URL }] : []),
    ],
    links: SITE_URL ? [{ rel: "canonical", href: SITE_URL }] : [],
  }),
  component: HasanGreen,
});

const NAV = [
  { label: "Manifesto", href: "#manifesto" },
  { label: "Projects", href: "#projects" },
  { label: "Impact", href: "#impact" },
  { label: "Awards", href: "#awards" },
  { label: "Gallery", href: "#gallery" },
  { label: "Media", href: "#media" },
  { label: "Contact", href: "#contact" },
];

const PROGRAMS = [
  {
    title: "Infinity Green",
    eyebrow: "Environmental & renewable-energy initiative",
    body: "Infinity Green is Hasan Ibnu Ali's environmental and renewable-energy initiative. It was born from his interest in sustainable energy research, waste-to-energy ideas, and practical environmental action.",
    points: ["Environmental action", "Renewable-energy exploration", "Waste-to-energy ideas"],
    Icon: IconLeaf,
  },
  {
    title: "Reenergy",
    eyebrow: "Waste-to-energy program concept",
    body: "Reenergy responds to waste issues through renewable-energy conversion. Instead of stopping at waste reduction, it explores how discarded materials and environmental problems can become starting points for energy-focused experiments and education.",
    points: ["Waste conversion", "Energy education", "Prototype study"],
    Icon: IconRecycle,
  },
];

const PROJECTS = [
  {
    title: "Footstep Generator",
    tag: "Renewable Energy",
    img: footstep1,
    summary:
      "A prototype study exploring how walking pressure can be converted into cleaner electrical energy.",
  },
  {
    title: "Waste-to-Energy / Pyrolysis",
    tag: "Circular Systems",
    img: projPyrolysis,
    summary:
      "Workshop exploration of waste conversion ideas, kept as learning and experimentation rather than commercial deployment.",
  },
  {
    title: "Sanggar Konversi Energi / SINERGI",
    tag: "Youth Studio",
    img: footstep3,
    summary:
      "A student-facing energy-conversion direction for building, documenting, and sharing renewable-energy concepts.",
  },
  {
    title: "Pulau Pramuka Conservation",
    tag: "Conservation",
    img: projCoral,
    summary:
      "Environmental education and marine ecosystem care, including coral reef transplantation documentation.",
  },
];

const TIMELINE = [
  [
    "Early environmental curiosity",
    "Science activity and hands-on engineering interest became the base for green technology exploration.",
  ],
  [
    "UNICEF Generasi Terampil",
    "Youth skills and SDG-related exposure strengthened the social side of Hasan's environmental work.",
  ],
  [
    "Footstep Generator",
    "A renewable-energy prototype direction focused on converting human motion into electricity.",
  ],
  [
    "Infinity Green",
    "A broader initiative direction for environmental action, renewable-energy exploration, and practical education.",
  ],
  [
    "Reenergy",
    "A program concept for looking at waste as a starting point for renewable-energy conversion learning.",
  ],
  [
    "SINERGI",
    "Sanggar Konversi Energi as a youth-oriented studio idea for energy conversion work.",
  ],
  [
    "Pulau Pramuka",
    "Conservation and community education work around coastal and marine ecosystems.",
  ],
];

const GALLERY = [
  {
    img: hasanPhoto,
    title: "Hasan Ibnu Ali",
    alt: "Hasan Ibnu Ali portrait for the go-green portfolio",
  },
  {
    img: footstep1,
    title: "Footstep Generator",
    alt: "Footstep Generator prototype documentation",
  },
  { img: footstep2, title: "Prototype Detail", alt: "Footstep Generator detail photograph" },
  {
    img: footstep3,
    title: "Energy Conversion Work",
    alt: "Renewable-energy prototype work documentation",
  },
  { img: footstep4, title: "Workshop Iteration", alt: "Footstep Generator workshop iteration" },
  {
    img: projCoral,
    title: "Conservation",
    alt: "Coral reef and marine conservation documentation",
  },
];

const CERTIFICATES = [
  {
    img: hkiImage,
    title: "HKI / Intellectual Property Documentation",
    note: "Local asset: surat pencatatan ciptaan.",
  },
  {
    img: unicefCertificate,
    title: "UNICEF Generasi Terampil",
    note: "Program certificate asset available locally.",
  },
  {
    img: workshopCertificate,
    title: "Workshop Documentation",
    note: "Certificate asset from the local portfolio archive.",
  },
  {
    img: sfhCertificate,
    title: "Supporting Certificate",
    note: "Additional certificate asset available locally.",
  },
  {
    img: scienceAward,
    title: "Youth Scientific Paper / IPA Recognition",
    note: "Award documentation asset available locally.",
  },
];

const MEDIA = [
  {
    source: "Kompasiana",
    title: "Hasan Ibnu Ali as DKI Jakarta representative in Sobat UT Competition",
    summary: "Media mention related to Hasan's national innovation competition recognition.",
    url: "https://www.kompasiana.com/gheeputri6029/69fa80eaed641569cf4ec3f5/satu-satunya-wakil-dki-jakarta-hasan-ibnu-ali-siswa-smkn-54-jakarta-juara-nasional-sobat-ut-competition-pt-united-tractors",
  },
  {
    source: "Siaran Berita",
    title: "Footstep Generator work used as university thesis material",
    summary: "Article about the Footstep Generator project and its educational relevance.",
    url: "https://siaran-berita.com/anak-smk-dikagumi-kampus-besar-karya-footstep-generator-siswa-smkn-54-jakarta-dijadikan-bahan-skripsi-mahasiswa-ugm/",
  },
  {
    source: "Netralnews",
    title: "Hasan Ibnu Ali created a Footstep Generator",
    summary: "Media coverage of Hasan's renewable-energy prototype work.",
    url: "https://www.netralnews.com/hasan-ibnu-ali-siswa-smkn-54-jakarta-ciptakan-footstep-generator/ZkxNYkxiekNyUVFNbzM5U29nY0E1QT09",
  },
];

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState(NAV[0]?.href ?? "#manifesto");
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const navRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, opacity: 0 });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const nextHref = NAV.reduce((current, item) => {
        const section = document.querySelector(item.href);
        if (!(section instanceof HTMLElement)) return current;
        return section.offsetTop - 180 <= window.scrollY ? item.href : current;
      }, NAV[0]?.href ?? "#manifesto");

      setActiveHref(nextHref);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const key = hoveredHref ?? activeHref;
    const node = navRefs.current[key];
    if (!node) return;
    setPillStyle({ left: node.offsetLeft, width: node.offsetWidth, opacity: 1 });
  }, [activeHref, hoveredHref]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5"
      data-scrolled={scrolled || undefined}
    >
      <nav
        aria-label="Primary"
        className={`mx-auto flex max-w-6xl items-center justify-between border border-transparent px-3 py-2.5 transition-all duration-500 ease-out sm:px-4 ${
          scrolled
            ? "rounded-full border-border bg-surface-2/84 shadow-[0_24px_60px_-42px_rgba(0,0,0,0.9)] backdrop-blur-xl"
            : "rounded-none bg-transparent"
        }`}
      >
        <a
          href="#home"
          className="flex min-w-0 items-center gap-2.5"
          aria-label="Hasan Ibnu Ali home"
        >
          <Logo className="h-8 w-8 shrink-0" />
          <span className="flex min-w-0 items-baseline gap-1.5">
            <span className="whitespace-nowrap text-lg font-semibold leading-none tracking-[-0.03em] sm:text-xl">
              Hasan Ibnu Ali
            </span>
            <span className="brand-word hidden font-mono text-[10px] uppercase tracking-[0.16em] text-leaf sm:inline-flex">
              <span>Go-Green</span>
              <span>Growth</span>
              <span>Save Earth</span>
            </span>
          </span>
        </a>

        <ul
          className="kinetic-pill-nav relative hidden items-center gap-1 rounded-full border border-border/70 bg-surface/44 p-1 lg:flex"
          onMouseLeave={() => setHoveredHref(null)}
        >
          <span
            aria-hidden="true"
            className="tab-pill-indicator"
            style={{
              width: pillStyle.width,
              transform: `translateX(${pillStyle.left}px)`,
              opacity: pillStyle.opacity,
            }}
          />
          {NAV.slice(0, -1).map((item) => (
            <li key={item.href}>
              <a
                ref={(node) => {
                  navRefs.current[item.href] = node;
                }}
                href={item.href}
                onMouseEnter={() => setHoveredHref(item.href)}
                onFocus={() => setHoveredHref(item.href)}
                className="kinetic-squish relative z-10 rounded-full px-3 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-foreground/78 transition hover:text-foreground"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <MagneticButton
            href={VERIFIED_LINKS.whatsapp}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Message Hasan Ibnu Ali on WhatsApp"
            className="hidden pill-btn pill-primary sm:inline-flex"
          >
            Contact <IconArrow />
          </MagneticButton>
          <button
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-controls="mobile-menu"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="kinetic-squish grid h-11 w-11 place-items-center rounded-full border border-border bg-surface-2/70 text-foreground lg:hidden"
          >
            {open ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="mx-auto mt-2 max-w-6xl rounded-3xl border border-border bg-surface-2/96 p-3 shadow-2xl backdrop-blur-md lg:hidden"
      >
        <ul className="grid gap-1">
          {NAV.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="kinetic-squish flex min-h-11 items-center justify-between rounded-2xl px-4 py-3 text-base hover:bg-cream/8"
              >
                {item.label}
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
  const words = ["Turning", "footsteps", "into", "cleaner", "energy."];
  const [openLens, setOpenLens] = useState(0);

  return (
    <section
      id="home"
      className="hero-shell relative grain overflow-hidden px-5 pb-24 pt-28 sm:px-8 sm:pt-36 lg:pb-30"
      aria-labelledby="hero-title"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-16 h-80 w-80 blob bg-leaf/15 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-28 top-32 h-96 w-96 blob-2 bg-terracotta/12 blur-3xl"
      />
      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="chip">
              <IconLeaf className="h-3.5 w-3.5" /> Go-Green Portfolio
            </p>
          </Reveal>
          <h1
            id="hero-title"
            className="display-hero mt-6 max-w-5xl text-balance"
            aria-label="Turning footsteps into cleaner energy."
          >
            {words.map((word, index) => (
              <span
                key={word}
                aria-hidden="true"
                className="hero-word inline-block"
                style={{ animationDelay: `${120 + index * 95}ms` }}
              >
                <span
                  className={
                    word === "footsteps" || word === "energy."
                      ? "bg-[linear-gradient(135deg,#8af1a7,#f4ead8)] bg-clip-text text-transparent"
                      : ""
                  }
                >
                  {word}
                </span>{" "}
              </span>
            ))}
          </h1>
          <p className="hero-copy mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Hasan Ibnu Ali's environmental portfolio, centered on Infinity Green, Reenergy, Footstep
            Generator, waste-to-energy exploration, conservation work, and youth sustainability
            initiatives.
          </p>
          <div className="hero-cta mt-8 flex flex-wrap gap-3">
            <MagneticButton href="#projects" className="pill-btn pill-primary">
              Explore Projects <IconArrow />
            </MagneticButton>
            <RippleButton
              href={cvPdf}
              target="_blank"
              rel="noreferrer noopener"
              download="hasan-ibnu-ali_cv.pdf"
              className="pill-btn pill-ghost"
              ariaLabel="Download Hasan Ibnu Ali CV"
            >
              Download CV
            </RippleButton>
          </div>
          <div className="hero-stat-grid hero-accordion-grid">
            {HERO_STATS.map((item, index) => (
              <Reveal key={item.label} delay={280 + index * 60}>
                <AccordionSpring
                  eyebrow={item.label}
                  title={item.title}
                  summary={item.summary}
                  details={item.details}
                  open={openLens === index}
                  onToggle={() => setOpenLens((value) => (value === index ? -1 : index))}
                />
              </Reveal>
            ))}
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <Reveal delay={120}>
            <div className="premium-frame">
              <div className="hero-visual-card relative blob overflow-hidden bg-surface-2">
                <SplineEnergyVisual />
                <div className="absolute inset-x-6 bottom-6 rounded-[1.5rem] border border-border bg-background/40 px-4 py-3 backdrop-blur-md">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-leaf">
                    Energy liquid visual
                  </p>
                  <p className="mt-2 text-sm text-foreground">
                    Spline-based symbolic flow replacing the unused hero experiment block.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function FounderFocus() {
  return (
    <section id="founder" className="px-5 py-20 sm:px-8 sm:py-28" aria-labelledby="founder-title">
      <div className="section-block mx-auto max-w-6xl">
        <Reveal>
          <p className="chip">Founder Organisasi dan Program</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 id="founder-title" className="display-section mt-4 max-w-3xl text-balance">
            Infinity Green and Reenergy are the center of this portfolio.
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="section-intro">
            This section frames Hasan Ibnu Ali not as a generic portfolio owner, but as the founder
            of an environmental initiative and a waste-to-energy program concept with a clear green
            technology narrative.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {PROGRAMS.map(({ title, eyebrow, body, points, Icon }, index) => (
            <Reveal key={title} delay={index * 100}>
              <article className="soft-card lift lift-hover h-full blob-3 p-7 sm:p-8">
                <div className="flex items-start justify-between gap-5">
                  <div className="grid h-14 w-14 place-items-center rounded-3xl bg-leaf/15 text-leaf">
                    <Icon />
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                    0{index + 1}
                  </span>
                </div>
                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-leaf">
                  {eyebrow}
                </p>
                <h3 className="display-card-title mt-3">{title}</h3>
                <p className="mt-5 text-base leading-relaxed text-muted-foreground">{body}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {points.map((point) => (
                    <li key={point} className="chip">
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Manifesto() {
  return (
    <section
      id="manifesto"
      className="px-5 py-20 sm:px-8 sm:py-28"
      aria-labelledby="manifesto-title"
    >
      <div className="section-block mx-auto grid max-w-6xl gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="chip">
              <IconLeaf className="h-3.5 w-3.5" /> Green Manifesto
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 id="manifesto-title" className="display-section mt-4 text-balance">
              Technology should grow with the environment, not against it.
            </h2>
          </Reveal>
          <Reveal delay={150}>
            <div className="mt-7 grid gap-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p>
                Verified from Hasan's local CV: he studied Computer and Network Engineering at SMKN
                54 Jakarta from Jul 2023 to Jul 2026, completed a BPS Pusat data-processing
                internship from Jul to Dec 2025, and developed environmental innovation work across
                Footstep Generator, coral reef conservation, and waste-to-energy exploration.
              </p>
              <p>
                This section keeps the numbers factual and close to source material rather than
                presenting inflated climate claims. The portfolio's environmental story is built on
                measurable project work, documented publications, and community engagement.
              </p>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {FACT_STATS.map((item, index) => (
              <Reveal key={item.label} delay={220 + index * 70}>
                <article className="soft-card rounded-[1.8rem] p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-leaf">
                    {item.label}
                  </p>
                  <OdometerCount
                    value={item.value}
                    suffix={item.suffix ?? ""}
                    className="mt-4 block text-[clamp(2rem,4vw,3rem)] font-bold leading-none tracking-[-0.05em] text-foreground"
                  />
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.note}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal delay={120} className="lg:col-span-5">
          <figure className="soft-card blob-2 overflow-hidden">
            <img
              src={footstep2}
              alt="Footstep Generator prototype documentation"
              width={1000}
              height={750}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="space-y-3 p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                Footstep Generator documentation
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                CV-backed highlights include 700+ statistical publications handled, 150+ national
                publication metadata records managed, and 50+ students reached through coral reef
                and waste education activity.
              </p>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

function SignaturePrograms() {
  return (
    <section id="projects" className="px-5 py-20 sm:px-8 sm:py-28" aria-labelledby="projects-title">
      <div className="section-block mx-auto max-w-6xl">
        <Reveal>
          <p className="chip">Signature Programs</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 id="projects-title" className="display-section mt-4 max-w-3xl">
            Renewable energy, waste conversion, youth learning, and conservation.
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="section-intro">
            The project layer keeps Infinity Green and Reenergy at the center, then expands outward
            into experiments, youth learning, and field documentation that support the same story.
          </p>
        </Reveal>
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <Reveal key={project.title} delay={index * 80} as="li">
              <article className="soft-card lift lift-hover h-full overflow-hidden blob-3">
                <img
                  src={project.img}
                  alt={`${project.title} documentation`}
                  width={1000}
                  height={750}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="p-6">
                  <p className="chip">{project.tag}</p>
                  <h3 className="display-card-title mt-4">{project.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {project.summary}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function LiveExperiment({ compact = false }: { compact?: boolean }) {
  const [pulseCount, setPulseCount] = useState(0);
  const [active, setActive] = useState(false);
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("Interactive visualization");

  const triggerPulse = () => {
    setPulseCount((value) => value + 1);
    setActive(true);
    setOpen(true);
    setStatus("Symbolic energy pulse");
    window.setTimeout(() => {
      setActive(false);
      setStatus("Concept demo");
    }, 1200);
  };

  return (
    <div
      className={compact ? "absolute -bottom-5 left-3 right-3 sm:left-auto sm:right-0 sm:w-80" : ""}
    >
      <div className="live-card soft-card w-full rounded-[2rem] p-5 text-left">
        <div className="flex items-center justify-between gap-4">
          <div>
            <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-leaf">
              <span className="status-dot" /> Live Experiment
            </span>
            <span className="display-card-title mt-2 block text-[1.55rem]">Footstep Generator</span>
            <span className="mt-2 block text-sm text-muted-foreground">
              Energy conversion prototype
            </span>
          </div>
          <span className="energy-orb grid h-12 w-12 shrink-0 place-items-center rounded-full bg-leaf/15 text-leaf">
            <IconBolt />
          </span>
        </div>

        <div className="mt-5 grid gap-4">
          <div className="flex flex-wrap items-end justify-between gap-3 rounded-2xl border border-border bg-background/25 p-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                Concept demo
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Symbolic energy pulse triggered in this session.
              </p>
            </div>
            <div className="text-right">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                Demo pulses
              </p>
              <KineticStat
                value={pulseCount}
                className="mt-2 block text-4xl font-bold leading-none tracking-[-0.04em]"
              />
            </div>
          </div>

          <div className="kinetic-bar h-3 w-full">
            <div className={`kinetic-bar-fill ${active ? "kinetic-bar-fill-active" : ""}`} />
          </div>

          <div className="kinetic-particles" aria-hidden="true">
            {Array.from({ length: 4 }).map((_, index) => (
              <span
                key={index}
                className={`kinetic-particle ${active ? "kinetic-particle-active" : ""}`}
              />
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                {status}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Interactive visualization only, not a scientific output reading.
              </p>
            </div>
            <MagneticButton
              type="button"
              ariaLabel="Generate symbolic energy pulse"
              onClick={() => triggerPulse()}
              className="pill-btn pill-primary"
            >
              Generate pulse
            </MagneticButton>
          </div>
        </div>

        {open && (
          <div className="mt-4 rounded-2xl border border-border bg-background/35 p-4 text-sm leading-relaxed text-muted-foreground">
            No fake voltage or watt output is shown here. This is a symbolic interaction layer for
            the Footstep Generator concept and its renewable-energy narrative.
          </div>
        )}
      </div>
    </div>
  );
}

function LiveExperimentSection() {
  return (
    <section className="px-5 py-20 sm:px-8 sm:py-28" aria-labelledby="live-title">
      <div className="section-block mx-auto grid max-w-6xl gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="chip">
              <IconBolt className="h-3.5 w-3.5" /> Live Experiment
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 id="live-title" className="display-section mt-4">
              A prototype that treats movement as an energy question.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="section-intro">
              The interaction here is intentionally symbolic: it visualizes the Footstep Generator
              concept with motion and state changes, without pretending to report real scientific
              measurements.
            </p>
          </Reveal>
        </div>
        <Reveal delay={120} className="lg:col-span-7">
          <LiveExperiment />
        </Reveal>
      </div>
    </section>
  );
}

function GrowthPath() {
  const [activeStage, setActiveStage] = useState(0);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const current = TIMELINE[activeStage];

  return (
    <section id="impact" className="px-5 py-20 sm:px-8 sm:py-28" aria-labelledby="path-title">
      <div className="section-block mx-auto max-w-5xl">
        <Reveal>
          <p className="chip">Growth Path</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 id="path-title" className="display-section mt-4 max-w-3xl">
            Earliest curiosity at the top, current green direction at the bottom.
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="section-intro">
            Inspired by the Stitch ordering logic and rendered in Lovable-style cards, this timeline
            keeps the path readable, factual, and editorial rather than corporate.
          </p>
        </Reveal>
        <Reveal delay={150}>
          <div className="mt-12 grid gap-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex gap-2" aria-label="Growth path stage progress">
                {TIMELINE.map(([title], index) => (
                  <RippleButton
                    key={title}
                    ariaLabel={`Show growth path stage ${index + 1}`}
                    onClick={() => {
                      setActiveStage(index);
                      setDetailsOpen(false);
                    }}
                    className={`h-2 rounded-full transition-all ${index === activeStage ? "w-14 bg-leaf" : "w-8 bg-cream/16"}`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <RippleButton
                  ariaLabel="Previous growth path stage"
                  className="icon-btn"
                  onClick={() => {
                    setActiveStage((activeStage + TIMELINE.length - 1) % TIMELINE.length);
                    setDetailsOpen(false);
                  }}
                >
                  Prev
                </RippleButton>
                <RippleButton
                  ariaLabel="Next growth path stage"
                  className="icon-btn"
                  onClick={() => {
                    setActiveStage((activeStage + 1) % TIMELINE.length);
                    setDetailsOpen(false);
                  }}
                >
                  Next
                </RippleButton>
              </div>
            </div>

            <article
              className={`soft-card stage-card rounded-[2rem] p-6 ${activeStage % 2 ? "md:ml-14" : "md:mr-14"}`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-leaf">
                    Step Progress
                  </p>
                  <h3 className="display-card-title mt-3">{current[0]}</h3>
                </div>
                <span className="chip">
                  Stage <KineticStat value={String(activeStage + 1).padStart(2, "0")} />
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {`${current[1].slice(0, 96)}${current[1].length > 96 ? "..." : ""}`}
              </p>
              <div className={`stage-detail-grid ${detailsOpen ? "stage-detail-grid-open" : ""}`}>
                <div className="stage-detail-inner">
                  <p className="pt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {current[1]}
                  </p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <RippleButton
                  ariaLabel={detailsOpen ? "Hide growth path details" : "Show growth path details"}
                  className="icon-btn"
                  onClick={() => setDetailsOpen((value) => !value)}
                >
                  {detailsOpen ? "Hide details" : "Show details"}
                </RippleButton>
              </div>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Conservation() {
  return (
    <section className="px-5 py-20 sm:px-8 sm:py-28" aria-labelledby="conservation-title">
      <div className="section-block mx-auto grid max-w-6xl gap-8 lg:grid-cols-3">
        <div>
          <Reveal>
            <p className="chip">
              <IconUsers className="h-3.5 w-3.5" /> Conservation & Community
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 id="conservation-title" className="display-section mt-4">
              Coastal education and ecosystem care.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="section-intro">
              Beyond prototypes, the portfolio documents field-based conservation and community work
              that grounds the technology story in actual environmental engagement.
            </p>
          </Reveal>
        </div>
        {[projCoral, projCommunity].map((img, index) => (
          <Reveal key={img} delay={120 + index * 80}>
            <figure className="soft-card blob-3 overflow-hidden">
              <img
                src={img}
                alt={
                  index === 0
                    ? "Marine conservation documentation"
                    : "Community environmental education documentation"
                }
                width={1000}
                height={750}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="p-5 text-sm leading-relaxed text-muted-foreground">
                {index === 0
                  ? "Pulau Pramuka conservation and coral reef transplantation documentation."
                  : "Community-facing environmental education and youth sustainability activity."}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Gallery() {
  const [active, setActive] = useState(0);
  const item = GALLERY[active];
  return (
    <section id="gallery" className="px-5 py-20 sm:px-8 sm:py-28" aria-labelledby="gallery-title">
      <div className="section-block mx-auto max-w-6xl">
        <Reveal>
          <p className="chip">Gallery / Slides</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 id="gallery-title" className="display-section mt-4 max-w-3xl">
            Real local photos, stable frames, no stock filler.
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="section-intro">
            The gallery is framed as evidence, not decoration: workshop iterations, prototype
            details, conservation imagery, and Hasan's visual identity in one stable slide system.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <div className="mt-12 overflow-hidden rounded-[2rem] border border-border bg-surface-2">
            <img
              key={item.img}
              src={item.img}
              alt={item.alt}
              width={1200}
              height={800}
              loading="lazy"
              decoding="async"
              className="gallery-slide aspect-[16/10] w-full object-cover"
            />
            <div className="flex flex-wrap items-center justify-between gap-3 p-4">
              <p className="display-card-title text-[1.5rem]">{item.title}</p>
              <div className="flex items-center gap-2">
                <RippleButton
                  aria-label="Previous gallery image"
                  className="icon-btn"
                  onClick={() => setActive((active + GALLERY.length - 1) % GALLERY.length)}
                >
                  Prev
                </RippleButton>
                <RippleButton
                  aria-label="Next gallery image"
                  className="icon-btn"
                  onClick={() => setActive((active + 1) % GALLERY.length)}
                >
                  Next
                </RippleButton>
              </div>
            </div>
            <div className="flex gap-2 px-4 pb-4" aria-label="Gallery progress">
              {GALLERY.map((galleryItem, index) => (
                <RippleButton
                  key={galleryItem.title}
                  aria-label={`Show ${galleryItem.title}`}
                  onClick={() => setActive(index)}
                  className={`h-2 flex-1 rounded-full ${index === active ? "bg-leaf" : "bg-cream/20"}`}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Awards() {
  return (
    <section id="awards" className="px-5 py-20 sm:px-8 sm:py-28" aria-labelledby="awards-title">
      <div className="section-block mx-auto max-w-6xl">
        <Reveal>
          <p className="chip">
            <IconAward className="h-3.5 w-3.5" /> Certificates & Awards
          </p>
        </Reveal>
        <Reveal delay={80}>
          <h2 id="awards-title" className="display-section mt-4 max-w-3xl">
            Recognition and documents from local assets.
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="section-intro">
            Certificates, HKI records, and awards are presented as clean proof points with a common
            visual system, not as disconnected archive thumbnails.
          </p>
        </Reveal>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATES.map((item, index) => (
            <Reveal key={item.title} delay={index * 70} as="li">
              <figure className="soft-card lift lift-hover h-full overflow-hidden rounded-[2rem]">
                <img
                  src={item.img}
                  alt={item.title}
                  width={900}
                  height={640}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
                <figcaption className="p-5">
                  <h3 className="display-card-title text-[1.35rem]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.note}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function MediaMentions() {
  const [copied, setCopied] = useState("");
  const copy = async (payload: string, message = "Copied") => {
    await navigator.clipboard.writeText(payload);
    setCopied(message);
    window.setTimeout(() => setCopied(""), 1800);
  };

  return (
    <section id="media" className="px-5 py-20 sm:px-8 sm:py-28" aria-labelledby="media-title">
      <div className="section-block mx-auto max-w-6xl">
        <Reveal>
          <p className="chip">Media Mentions</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 id="media-title" className="display-section mt-4 max-w-3xl">
            Coverage connected to Hasan's innovation work.
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="section-intro">
            Media mentions are treated like premium editorial cards: clear source labeling, factual
            summaries, and utility actions with copy/share feedback built into the interaction
            layer.
          </p>
        </Reveal>
        <ul className="mt-12 grid gap-5 lg:grid-cols-3">
          {MEDIA.map((item, index) => (
            <Reveal key={item.url} delay={index * 80} as="li">
              <article className="soft-card shine-card h-full rounded-[2rem] p-6">
                <p className="chip">{item.source}</p>
                <h3 className="display-card-title mt-5">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <RippleButton
                    href={item.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="icon-btn"
                    aria-label={`Open ${item.source} article`}
                  >
                    Open
                  </RippleButton>
                  <RippleButton
                    className="icon-btn"
                    aria-label={`Copy ${item.source} article URL`}
                    onClick={() => void copy(`${item.title}\n${item.url}`, "Copied")}
                  >
                    Copy
                  </RippleButton>
                  <LikeBurstButton ariaLabel={`Like ${item.source} mention visually only`} />
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
        <CopyToast visible={Boolean(copied)} message={copied} />
      </div>
    </section>
  );
}

function Evidence() {
  return (
    <section className="px-5 py-20 sm:px-8 sm:py-28" aria-labelledby="evidence-title">
      <div className="section-block mx-auto max-w-6xl">
        <Reveal>
          <p className="chip">Evidence / Documentation</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 id="evidence-title" className="display-section mt-4 max-w-3xl">
            The portfolio is built from local project data and real assets.
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            "data-hasan/ scraped Google Sites and spreadsheet",
            "assets/optimized real project photos and certificates",
            "Lovable green boilerplate with adapted 21st.dev behavior",
          ].map((text, index) => (
            <Reveal key={text} delay={index * 70}>
              <article className="soft-card float-bob-card rounded-[2rem] p-6">
                <p className="chip">Source {String(index + 1).padStart(2, "0")}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section
      id="contact"
      className="grain px-5 py-24 sm:px-8 sm:py-32"
      aria-labelledby="contact-title"
    >
      <div className="section-block mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="chip">
              <IconLeaf className="h-3.5 w-3.5" /> Contact CTA
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2
              id="contact-title"
              className="display-section mt-5 text-balance text-[clamp(2.6rem,6vw,5rem)]"
            >
              Grow cleaner ideas into real environmental projects.
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Reach Hasan Ibnu Ali through verified contact links for collaboration, environmental
              programs, renewable-energy discussions, and project inquiries.
            </p>
          </Reveal>
          <Reveal delay={220}>
            <div className="mt-9 flex flex-wrap gap-3">
              <MagneticButton
                href={VERIFIED_LINKS.whatsapp}
                target="_blank"
                rel="noreferrer noopener"
                ariaLabel="Contact Hasan Ibnu Ali on WhatsApp"
                className="pill-btn pill-primary"
              >
                <IconChat /> Contact Hasan
              </MagneticButton>
              {CONTACT_LINKS.filter(({ label }) => label !== "WhatsApp").map(
                ({ label, href, ariaLabel, external, Icon }) => (
                  <RippleButton
                    key={label}
                    href={href}
                    ariaLabel={ariaLabel}
                    className="pill-btn pill-ghost"
                    {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                  >
                    <Icon /> {label}
                  </RippleButton>
                ),
              )}
            </div>
          </Reveal>
        </div>
        <Reveal delay={180} className="lg:col-span-5">
          <figure className="hero-visual-card blob-2 overflow-hidden bg-surface-2">
            <img
              src={hasanPhoto}
              alt="Hasan Ibnu Ali portrait beside the final contact call to action"
              width={960}
              height={1200}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full object-cover object-center"
            />
            <figcaption className="border-t border-border bg-background/45 px-5 py-4 text-sm text-muted-foreground backdrop-blur-md">
              Hasan Ibnu Ali, environmental tech innovator focused on Infinity Green, Reenergy, and
              renewable-energy education.
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  const projectLinks = ["Infinity Green", "Reenergy", "Footstep Generator", "SINERGI"];
  return (
    <footer className="relative overflow-hidden border-t border-border px-5 py-12 sm:px-8">
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(180deg,transparent,rgba(70,166,106,0.08))]"
      />
      <div className="section-block relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3">
            <Logo className="h-11 w-11" />
            <div>
              <GradientShimmerText className="display-card-title text-[2rem]">
                Hasan Ibnu Ali
              </GradientShimmerText>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                Go-Green Portfolio
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
            Infinity Green, Reenergy, Footstep Generator, conservation documentation, and youth
            sustainability work in one focused portfolio.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {CONTACT_LINKS.map(({ label, href, external, ariaLabel, Icon }) => (
              <RippleButton
                key={label}
                className="icon-btn icon-only-btn"
                href={href}
                ariaLabel={ariaLabel}
                {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
              >
                <Icon className="h-4 w-4" />
              </RippleButton>
            ))}
            <span
              className="icon-btn icon-only-btn cursor-not-allowed opacity-55"
              aria-label="GitHub pending"
            >
              <IconGithub className="h-4 w-4" />
            </span>
            <RippleButton className="chip" href="#media" ariaLabel="Jump to media links">
              Media links
            </RippleButton>
          </div>
        </div>
        <nav aria-label="Footer navigation" className="lg:col-span-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            Quick navigation
          </p>
          <ul className="mt-4 grid gap-2 text-sm">
            {NAV.map((item) => (
              <li key={item.href}>
                <a className="kinetic-squish hover:text-leaf" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Project links" className="lg:col-span-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            Projects
          </p>
          <ul className="mt-4 grid gap-2 text-sm">
            {projectLinks.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Media links" className="lg:col-span-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            Media
          </p>
          <ul className="mt-4 grid gap-2 text-sm">
            {MEDIA.map((item) => (
              <li key={item.source}>
                <a
                  className="kinetic-squish hover:text-leaf"
                  href={item.url}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  {item.source}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="relative mx-auto mt-10 flex max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-border pt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
        <p>© {new Date().getFullYear()} Hasan Ibnu Ali</p>
        <p>Infinity Green / Reenergy / Save Earth</p>
      </div>
    </footer>
  );
}

function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Hasan Ibnu Ali",
    url: SITE_URL || VERIFIED_LINKS.website,
    email: VERIFIED_LINKS.email.replace("mailto:", ""),
    sameAs: [VERIFIED_LINKS.website, VERIFIED_LINKS.linkedin, VERIFIED_LINKS.instagram],
    knowsAbout: [
      "Infinity Green",
      "Reenergy",
      "Footstep Generator",
      "renewable energy",
      "waste-to-energy",
      "environmental conservation",
    ],
  };
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}

function HasanGreen() {
  return (
    <div className="page-shell min-h-dvh overflow-x-hidden bg-background text-foreground">
      <CursorTrail />
      <JsonLd />
      <Nav />
      <main id="main">
        <Hero />
        <MomentumMarquee items={MARQUEE_ITEMS} />
        <FounderFocus />
        <Manifesto />
        <SignaturePrograms />
        <LiveExperimentSection />
        <GrowthPath />
        <Conservation />
        <Gallery />
        <Awards />
        <MediaMentions />
        <Evidence />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
