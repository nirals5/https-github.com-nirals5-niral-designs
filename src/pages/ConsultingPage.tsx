import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, MotionConfig } from "motion/react";
import { ChevronRight, ChevronDown, Menu, X, Mail, Copy, Check, Instagram } from "lucide-react";
import NiralLogo from "../components/NiralLogo";
import FadeInSection from "../components/FadeInSection";
import { LinkedInIcon, SubstackIcon } from "../components/SocialIcons";
import {
  StrategyDiagram,
  ProductDesignDiagram,
  AIExperienceDiagram,
  DesignSystemDiagram,
  BrandDiagram,
  LeadershipDiagram,
  HeroGeometry,
} from "../components/ConsultingDiagrams";
import pillar01 from "../assets/images/pillar_01.svg";
import pillar02 from "../assets/images/pillar_02.svg";
import pillar03 from "../assets/images/pillar_03.svg";
import pillar04 from "../assets/images/pillar_04.svg";
import liveGuideCover from "../assets/images/live_guide_mobile_cover.png";
import tivoOneAdCover from "../assets/images/tivo-one_ad_cover.jpg";
import pranavedaCover from "../assets/images/pranaveda_cover.jpg";

const EMAIL = "niral.s5@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/niral-shah-designer/";

const challenges = [
  {
    tab: "01 · Ambiguity to Direction",
    title: "From Ambiguity to Direction",
    body: "You have a compelling vision or early concept, but need a clear product strategy, user flow architecture, and roadmap before committing heavy engineering cycles.",
    outcome: "A clear product strategy, validated user flows, and a roadmap engineering can build against.",
    art: pillar01,
  },
  {
    tab: "02 · Fragmented to Seamless",
    title: "From Fragmented to Seamless",
    body: "Your product has outgrown its early UI—across web, mobile, or multi-device surfaces—and needs a cohesive design system to restore speed and consistency.",
    outcome: "One shared design system that restores speed and consistency across surfaces.",
    art: pillar02,
  },
  {
    tab: "03 · Tech to Human Trust",
    title: "From Emerging Tech to Human Trust",
    body: "You’re integrating AI or new workflows and need interfaces that feel intuitive, transparent, and grounded in real daily habits rather than novelty.",
    outcome: "AI interactions people understand, trust, and return to.",
    art: pillar03,
  },
  {
    tab: "04 · Startup to Cohesive Brand",
    title: "From Early Startup to Cohesive Brand",
    body: "You’re launching or repositioning and need a distinct visual identity, logo system, and design language that earns immediate credibility.",
    outcome: "A distinct identity and design language, ready for launch.",
    art: pillar04,
  },
];

const capabilities = [
  {
    title: "Product Strategy & UX Direction",
    body: "Problem framing, opportunity mapping, user journeys, and product architecture that align customer needs with business goals.",
    deliverables: "Opportunity maps · user journeys · product architecture",
    Diagram: StrategyDiagram,
  },
  {
    title: "End-to-End Product Design",
    body: "Zero-to-one MVP definition, core interaction flows, prototyping, and high-craft UI ready for engineering execution.",
    deliverables: "MVP scope · interaction flows · prototypes · production-ready UI",
    Diagram: ProductDesignDiagram,
  },
  {
    title: "AI Product Experience Design",
    body: "Conversational flows, adaptive interfaces, and human-in-the-loop workflows designed to make intelligent tools feel effortless and trustworthy.",
    deliverables: "Conversational flows · adaptive UI states · human-in-the-loop patterns",
    Diagram: AIExperienceDiagram,
  },
  {
    title: "Design Systems & Multi-Surface Architecture",
    body: "Tokenized foundations, component libraries, and cross-platform guidelines that help product squads ship faster with less UX debt.",
    deliverables: "Design tokens · component library · cross-platform guidelines",
    Diagram: DesignSystemDiagram,
  },
  {
    title: "Brand & Visual Identity",
    body: "Logo design, typography, color systems, and foundational brand kits created for startups building a cohesive presence from day one.",
    deliverables: "Logo · typography · color system · brand kit",
    Diagram: BrandDiagram,
  },
  {
    title: "Fractional Design Leadership",
    body: "Embedded advisory, design critiques, team mentorship, and hiring support for growing teams that aren't ready for a full-time executive.",
    deliverables: "Design critiques · mentorship · hiring support · advisory",
    Diagram: LeadershipDiagram,
  },
];

const approach = [
  {
    title: "Structured Discovery & Alignment",
    body: "We begin by aligning on what actually matters: your market context, target audience shift, single most important promise, and measurable success criteria—so we solve the right problem before designing a single screen.",
  },
  {
    title: "Strategic Territories & Direction",
    body: "Rather than guessing at one solution, I explore 2–3 distinct product or brand routes—pressure-testing positioning, user flows, and creative guardrails early.",
  },
  {
    title: "Iterative Craft & Engineering Partnership",
    body: "Working directly inside your team's cadence, I translate strategy into high-craft UX, scalable design systems, or cohesive brand identities alongside your builders.",
  },
  {
    title: "Documented Handoff & Evolution",
    body: "You walk away with clean component architecture, brand guidelines, and clear rationale your team can own, test, and evolve.",
  },
];

const proof = [
  {
    label: "Consumer Scale",
    body: "Reimagined TiVo’s mobile live TV guide around user intent—lifting app downloads 36%, watch time 19%, and Guide visits 21%.",
    image: liveGuideCover,
    alt: "TiVo live TV guide on a phone",
    href: "#/case-study/tivo-mobile",
  },
  {
    label: "Systems Architecture",
    body: "Unified TV, mobile, and web under one multi-brand design system—cutting design-to-dev cycle time by ~30%.",
    image: tivoOneAdCover,
    alt: "TiVo experience across TV, laptop, tablet and phone",
    href: "#/case-study/design-system",
  },
  {
    label: "Zero-to-One AI",
    body: "Founded and designed PranaVeda, an adaptive AI wellness companion pairing conversational UX with personalized guidance.",
    image: pranavedaCover,
    alt: "PranaVeda AI wellness companion",
    href: "#/case-study/pranaveda-ai",
  },
];

const prompts = [
  "What you’re building (and where things feel stuck or fragmented)",
  "What success looks like over the next 3–6 months",
  "Your target timeline",
];

const navLinks = [
  { id: "challenges", label: "Challenges" },
  { id: "capabilities", label: "Capabilities" },
  { id: "approach", label: "Approach" },
  { id: "proof", label: "Proof" },
];

const kicker = "font-mono text-kicker uppercase text-ink tracking-[0.18em] mb-3 block";
const navLink = "relative py-1.5 font-sans text-[13px] font-semibold uppercase text-ink hover:text-ink-deep tracking-widest transition-colors cursor-pointer group";

function buildNote(answers: string[]) {
  return prompts.map((p, i) => `${i + 1}. ${p}\n${answers[i].trim() || ""}`).join("\n\n");
}

interface ConsultingPageProps {
  onNavigateHome: () => void;
}

export default function ConsultingPage({ onNavigateHome }: ConsultingPageProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeChallenge, setActiveChallenge] = useState(0);
  const [activeCapability, setActiveCapability] = useState(0);
  const [answers, setAnswers] = useState(["", "", ""]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Arrow keys move between the challenge tabs, as in a standard tablist
  const onTabKey = (e: React.KeyboardEvent, idx: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (idx + (e.key === "ArrowRight" ? 1 : -1) + challenges.length) % challenges.length;
    setActiveChallenge(next);
    document.getElementById(`challenge-tab-${next}`)?.focus();
  };

  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent("Design consulting inquiry")}&body=${encodeURIComponent(buildNote(answers))}`;
  const brandMailto = `mailto:${EMAIL}?subject=${encodeURIComponent("Brand identity examples")}`;

  const copyNote = async () => {
    try {
      await navigator.clipboard.writeText(buildNote(answers));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const ActiveDiagram = capabilities[activeCapability].Diagram;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-paper font-body text-gray antialiased selection:bg-ink/20">

        {/* --- NAV BAR --- */}
        <nav
          className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
            scrolled || menuOpen ? "bg-paper/90 backdrop-blur-md border-b hairline py-4 shadow-sm" : "bg-transparent py-6"
          }`}
        >
          <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between gap-6">
            <button
              onClick={onNavigateHome}
              className="flex items-center gap-3 py-2.5 -my-2.5 font-display font-semibold text-h3 text-ink-deep tracking-tight cursor-pointer hover:opacity-80 transition-opacity"
            >
              <NiralLogo size={24} className="rounded" />
              <span>Niral Shah</span>
            </button>

            <div className="hidden lg:flex items-center gap-8">
              <button onClick={onNavigateHome} className={navLink}>
                <span>Portfolio</span>
                <span className="absolute bottom-0 left-0 w-full h-[3px] bg-ink opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
              {navLinks.map((l) => (
                <button key={l.id} onClick={() => scrollTo(l.id)} className={navLink}>
                  <span>{l.label}</span>
                  <span className="absolute bottom-0 left-0 w-full h-[3px] bg-ink opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <button onClick={() => scrollTo("conversation")} className="btn-primary cursor-pointer hidden sm:inline-flex">
                Start a Conversation
              </button>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="lg:hidden p-2.5 -m-2.5 text-ink-deep hover:text-ink"
                aria-label="Toggle menu"
                aria-expanded={menuOpen}
              >
                {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:hidden bg-paper border-b hairline absolute top-full left-0 w-full py-6 px-8 flex flex-col gap-5 shadow-lg"
            >
              <button onClick={onNavigateHome} className="font-mono text-left text-sm uppercase text-ink/85 hover:text-ink-deep tracking-widest py-1">
                Portfolio
              </button>
              {navLinks.map((l) => (
                <button key={l.id} onClick={() => scrollTo(l.id)} className="font-mono text-left text-sm uppercase text-ink/85 hover:text-ink-deep tracking-widest py-1">
                  {l.label}
                </button>
              ))}
              <button onClick={() => scrollTo("conversation")} className="btn-primary cursor-pointer self-start sm:hidden">
                Start a Conversation
              </button>
            </motion.div>
          )}
        </nav>

        {/* --- HERO --- */}
        <header className="relative pt-32 md:pt-40 overflow-hidden border-b hairline">
          <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0 items-stretch">
            <div className="lg:col-span-7 flex flex-col items-start justify-center py-10 lg:pr-16">
              <span className={`${kicker} mb-4`}>INDEPENDENT DESIGN CONSULTING · NIRAL DESIGNS</span>
              <h1 className="font-display font-semibold text-display text-ink-deep leading-[1.12] tracking-tight text-balance mb-6">
                Good products don’t happen by accident. They’re thoughtfully designed.
              </h1>
              <p className="text-body-lg text-gray leading-relaxed mb-10 max-w-xl">
                I partner directly with founders, startups, and product teams to turn ambiguous ideas and complex systems into clear, scalable products and brands—without agency overhead.
              </p>
              <div className="flex flex-wrap gap-4">
                <button onClick={() => scrollTo("conversation")} className="btn-primary cursor-pointer">
                  Start a Conversation
                </button>
                <button onClick={() => scrollTo("capabilities")} className="btn-secondary cursor-pointer inline-flex items-center gap-2">
                  <span>Explore Capabilities</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
              <div className="mt-12 flex gap-4 items-center select-none">
                <span className="h-[1px] w-12 bg-ink opacity-30" />
                <span className="font-display italic text-ink text-base">Clarity over overhead → Craft that scales</span>
              </div>
            </div>

            <div className="lg:col-span-5 relative w-full min-h-[460px] lg:min-h-[600px] flex flex-col items-center justify-center bg-paper-deep/40 lg:border-l border-ink/22 p-8 rounded-2xl lg:rounded-none">
              <div className="absolute w-[280px] h-[280px] rounded-full bg-lilac/10 blur-3xl pointer-events-none" />
              <div className="relative w-full max-w-[380px] aspect-square">
                <HeroGeometry className="absolute inset-0 w-full h-full" />
                <motion.img
                  src={pillar02}
                  alt=""
                  aria-hidden="true"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-[18%] w-[64%] h-[64%] object-contain select-none"
                />
              </div>
              <div className="mt-6 text-center select-none max-w-[320px]">
                <p className="font-mono text-[13px] font-bold uppercase text-ink/70 tracking-[0.18em] mb-1">Studio Note</p>
                <p className="font-display italic text-ink-deep text-sm leading-relaxed">
                  Direct senior partnership—from early strategy to shipped craft.
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* --- CHALLENGES --- */}
        <section id="challenges" className="scroll-mt-20 bg-paper-deep py-20 md:py-28 border-b hairline">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <FadeInSection className="max-w-3xl mb-12">
              <span className={kicker}>WHEN TO BRING ME IN</span>
              <h2 className="font-display font-semibold text-h2 text-ink-deep leading-tight tracking-tight text-balance">
                Clarity and momentum at critical product inflection points.
              </h2>
            </FadeInSection>

            <div className="max-w-5xl mx-auto">
              <div role="tablist" aria-label="When to bring me in" className="flex flex-wrap gap-2 md:gap-3 pb-8 mb-8 border-b hairline">
                {challenges.map((c, i) => {
                  const active = i === activeChallenge;
                  return (
                    <button
                      key={c.tab}
                      id={`challenge-tab-${i}`}
                      role="tab"
                      aria-selected={active}
                      aria-controls="challenge-panel"
                      tabIndex={active ? 0 : -1}
                      onClick={() => setActiveChallenge(i)}
                      onKeyDown={(e) => onTabKey(e, i)}
                      className={`relative min-h-11 px-5 py-2.5 rounded-full font-sans text-sm font-medium tabular-nums transition-colors duration-300 cursor-pointer ${
                        active ? "text-white" : "bg-paper/60 hover:bg-paper text-ink hover:text-ink-deep"
                      }`}
                    >
                      <span className="relative z-10">{c.tab}</span>
                      {active && (
                        <motion.div
                          layoutId="consulting-inflection-pill"
                          className="absolute inset-0 bg-ink rounded-full"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div
                id="challenge-panel"
                role="tabpanel"
                aria-labelledby={`challenge-tab-${activeChallenge}`}
                className="bg-paper border hairline rounded-2xl p-8 md:p-12 min-h-[300px] relative overflow-hidden"
              >
                <div className="absolute right-0 bottom-0 translate-x-16 translate-y-16 w-56 h-56 rounded-full border border-ink/8 pointer-events-none" />
                <div className="absolute right-0 bottom-0 translate-x-10 translate-y-10 w-36 h-36 rounded-full border border-ink/8 pointer-events-none" />
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeChallenge}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="relative z-10"
                  >
                    <h3 className="font-display font-semibold text-case-title text-ink-deep tracking-tight mb-4">
                      {challenges[activeChallenge].title}
                    </h3>
                    <p className="text-body-lg text-gray leading-relaxed max-w-2xl mb-8">
                      {challenges[activeChallenge].body}
                    </p>
                    <div className="flex items-center gap-5 pt-6 border-t hairline">
                      <img
                        src={challenges[activeChallenge].art}
                        alt=""
                        aria-hidden="true"
                        className="w-20 h-14 object-contain opacity-70 mix-blend-multiply shrink-0"
                      />
                      <p className="text-body text-gray">
                        <span className="font-sans text-[13px] font-semibold uppercase tracking-widest text-ink mr-2">Typical outcome</span>
                        <span className="font-display italic text-ink-deep">{challenges[activeChallenge].outcome}</span>
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* --- CAPABILITIES --- */}
        <section id="capabilities" className="scroll-mt-20 bg-paper py-20 md:py-28 border-b hairline">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <FadeInSection className="max-w-3xl mb-12 md:mb-16">
              <span className={kicker}>CAPABILITIES</span>
              <h2 className="font-display font-semibold text-h2 text-ink-deep leading-tight tracking-tight text-balance">
                Hands-on craft paired with strategic product leadership.
              </h2>
            </FadeInSection>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              <ol className="lg:col-span-7 border-t hairline">
                {capabilities.map((c, i) => {
                  const active = i === activeCapability;
                  const Diagram = c.Diagram;
                  return (
                    <li key={c.title} className="border-b hairline">
                      <button
                        onClick={() => setActiveCapability(i)}
                        onMouseEnter={() => setActiveCapability(i)}
                        onFocus={() => setActiveCapability(i)}
                        aria-expanded={active}
                        className="w-full text-left py-6 md:py-7 flex gap-5 md:gap-8 cursor-pointer group"
                      >
                        <span className={`font-sans text-[13px] font-semibold tabular-nums tracking-widest pt-1.5 transition-colors ${active ? "text-ink" : "text-lilac"}`}>
                          0{i + 1}
                        </span>
                        <span className="flex-1">
                          <span className="flex items-center gap-3">
                            <motion.span
                              className="h-px bg-ink"
                              animate={{ width: active ? 24 : 0 }}
                              transition={{ duration: 0.3, ease: "easeOut" }}
                            />
                            <span className={`font-display font-semibold text-h3 tracking-tight transition-colors ${active ? "text-ink-deep" : "text-ink/80 group-hover:text-ink-deep"}`}>
                              {c.title}
                            </span>
                          </span>
                          <span className="block mt-2 text-body text-gray leading-relaxed max-w-2xl">{c.body}</span>
                        </span>
                      </button>
                      {/* Mobile: the diagram reveals inline under the active row */}
                      <AnimatePresence initial={false}>
                        {active && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="lg:hidden overflow-hidden"
                          >
                            <div className="bg-paper-deep/45 border hairline rounded-2xl p-6 mb-6">
                              <Diagram className="w-full h-auto" />
                              <p className="mt-4 text-body-sm text-gray">
                                <span className="font-sans text-[13px] font-semibold uppercase tracking-widest text-ink mr-2">Deliverables</span>
                                {c.deliverables}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                })}
              </ol>

              <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
                <div className="bg-paper-deep/45 border hairline rounded-2xl p-8">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeCapability}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <p className="font-sans text-[13px] font-semibold uppercase tracking-widest text-ink mb-6 tabular-nums">
                        0{activeCapability + 1} · {capabilities[activeCapability].title}
                      </p>
                      <ActiveDiagram className="w-full h-auto" />
                      <p className="mt-6 pt-5 border-t hairline text-body-sm text-gray">
                        <span className="font-sans text-[13px] font-semibold uppercase tracking-widest text-ink mr-2">Deliverables</span>
                        {capabilities[activeCapability].deliverables}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- APPROACH --- */}
        <section id="approach" className="scroll-mt-20 bg-charcoal text-paper py-20 md:py-28 border-y border-white/10 selection:bg-paper/25">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <FadeInSection className="max-w-3xl mb-12 md:mb-16">
              <span className="font-mono text-kicker uppercase text-lilac tracking-[0.18em] mb-3 block">APPROACH</span>
              <h2 className="font-display font-semibold text-h2 text-paper leading-tight tracking-tight text-balance">
                Strategy before pixels. Clarity at every step.
              </h2>
            </FadeInSection>

            <div className="border-t border-white/12">
              {approach.map((step, i) => (
                <React.Fragment key={step.title}>
                <FadeInSection className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-16 py-8 md:py-10 border-b border-white/12">
                  <div className="lg:col-span-5 flex gap-5 items-baseline">
                    <span className="font-sans text-[13px] font-semibold tabular-nums tracking-widest text-lilac">0{i + 1}</span>
                    <h3 className="font-display font-semibold text-h3 text-paper tracking-tight">{step.title}</h3>
                  </div>
                  <p className="lg:col-span-7 text-body text-paper/85 leading-relaxed">{step.body}</p>
                </FadeInSection>
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>

        {/* --- SELECTED PROOF --- */}
        <section id="proof" className="scroll-mt-20 bg-paper py-20 md:py-28 border-b hairline">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <FadeInSection className="max-w-3xl mb-12 md:mb-16">
              <span className={kicker}>SELECTED PROOF</span>
              <h2 className="font-display font-semibold text-h2 text-ink-deep leading-tight tracking-tight text-balance">
                Experience across consumer scale, zero-to-one AI, and brand foundations.
              </h2>
            </FadeInSection>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {proof.map((p) => (
                <React.Fragment key={p.label}>
                <FadeInSection className="bg-paper-deep/45 border hairline rounded-2xl overflow-hidden group flex flex-col">
                  <div className="aspect-[16/9] overflow-hidden relative">
                    <img src={p.image} alt={p.alt} className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500" />
                    <div className="absolute inset-0 bg-ink/10 mix-blend-multiply pointer-events-none" />
                  </div>
                  <div className="p-6 md:p-8 flex flex-col items-start flex-1">
                    <span className="font-sans text-[13px] font-semibold uppercase tracking-widest text-ink mb-3">{p.label}</span>
                    <p className="text-body text-gray leading-relaxed mb-6 flex-1">{p.body}</p>
                    <a href={p.href} className="btn-secondary inline-flex items-center gap-2">
                      <span>View Case Study</span>
                      <ChevronRight className="w-4 h-4" />
                    </a>
                  </div>
                </FadeInSection>
                </React.Fragment>
              ))}

              <FadeInSection className="bg-paper-deep/45 border hairline rounded-2xl overflow-hidden flex flex-col">
                <div className="aspect-[16/9] bg-paper flex items-center justify-center p-6 border-b hairline">
                  <BrandDiagram className="w-full h-full max-w-[360px]" />
                </div>
                <div className="p-6 md:p-8 flex flex-col items-start flex-1">
                  <span className="font-sans text-[13px] font-semibold uppercase tracking-widest text-ink mb-3">Startup Brand Identity</span>
                  <p className="text-body text-gray leading-relaxed mb-6 flex-1">
                    Visual identities and brand systems for clients across finance, education, e-commerce, and wellness (work samples available on request).
                  </p>
                  <a href={brandMailto} className="btn-secondary inline-flex items-center gap-2">
                    <span>Request Examples</span>
                    <ChevronRight className="w-4 h-4" />
                  </a>
                </div>
              </FadeInSection>
            </div>
          </div>
        </section>

        {/* --- CLOSING CTA --- */}
        <section id="conversation" className="scroll-mt-20 bg-paper-deep py-20 md:py-28 relative overflow-hidden">
          <div className="absolute bottom-0 right-0 w-96 h-96 opacity-[0.03] pointer-events-none">
            <svg viewBox="0 0 100 100" fill="none" stroke="var(--color-ink)" strokeWidth="0.5">
              <circle cx="100" cy="100" r="80" />
              <circle cx="100" cy="100" r="60" />
              <circle cx="100" cy="100" r="40" />
            </svg>
          </div>

          <div className="max-w-3xl mx-auto px-6 relative">
            <FadeInSection className="text-center mb-10">
              <h2 className="font-display font-semibold text-display text-ink-deep leading-tight tracking-tight text-balance mb-5">
                Let’s make something meaningful.
              </h2>
              <p className="text-body-lg text-gray leading-relaxed max-w-xl mx-auto">
                Have a product challenge, upcoming launch, or brand foundation you’d like to untangle? Send a quick note covering three things:
              </p>
            </FadeInSection>

            <FadeInSection className="bg-paper border hairline rounded-2xl p-6 md:p-8">
              <div className="flex flex-col">
                {prompts.map((prompt, i) => (
                  <div key={prompt} className={`flex gap-4 md:gap-6 py-5 ${i > 0 ? "border-t hairline" : ""}`}>
                    <span className="font-sans text-[13px] font-semibold tabular-nums tracking-widest text-ink pt-0.5">0{i + 1}</span>
                    <div className="flex-1">
                      <label htmlFor={`brief-${i}`} className="block text-body text-ink-deep mb-2">{prompt}</label>
                      <input
                        id={`brief-${i}`}
                        type="text"
                        value={answers[i]}
                        onChange={(e) => setAnswers(answers.map((a, j) => (j === i ? e.target.value : a)))}
                        placeholder="Optional"
                        className="w-full bg-transparent border-b border-ink/20 focus:border-ink py-2 text-body text-gray placeholder:text-gray/50 outline-none transition-colors"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-6 mt-2 border-t hairline">
                <a href={mailto} className="btn-primary inline-flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>Email Me</span>
                </a>
                <button onClick={copyNote} className="btn-secondary inline-flex items-center gap-2 cursor-pointer" aria-live="polite">
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? "Copied" : "Copy Note"}</span>
                </button>
              </div>
            </FadeInSection>

            <div className="flex flex-wrap justify-center items-center gap-x-3 mt-8 font-sans text-[13px] font-semibold uppercase tracking-widest text-ink">
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="min-h-11 inline-flex items-center gap-1.5 hover:text-ink-deep">
                <LinkedInIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <span aria-hidden="true" className="text-ink/40">·</span>
              <button onClick={onNavigateHome} className="min-h-11 inline-flex items-center hover:text-ink-deep cursor-pointer uppercase tracking-widest">
                Back to Portfolio
              </button>
            </div>
          </div>
        </section>

        {/* --- FOOTER --- */}
        <footer className="bg-charcoal py-8 border-t border-white/5 text-paper-deep/60 selection:bg-paper/25">
          <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-sm font-sans tracking-wide">
              <NiralLogo size={20} className="rounded-sm opacity-80" />
              <span>Niral Designs • designed with love, built with systems.</span>
            </div>
            <div className="flex flex-wrap items-center gap-x-6">
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="min-h-11 hover:text-paper transition-colors flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-wider" aria-label="LinkedIn">
                <LinkedInIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a href="https://substack.com/@nirals5" target="_blank" rel="noopener noreferrer" className="min-h-11 hover:text-paper transition-colors flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-wider" aria-label="Substack">
                <SubstackIcon className="w-4 h-4" />
                <span>Substack</span>
              </a>
              <a href="https://www.instagram.com/nirals5/" target="_blank" rel="noopener noreferrer" className="min-h-11 hover:text-paper transition-colors flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-wider" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
                <span>Instagram</span>
              </a>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
