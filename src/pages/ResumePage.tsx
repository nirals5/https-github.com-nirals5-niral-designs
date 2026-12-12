import React, { useEffect } from "react";
import { ArrowLeft, Printer, Download } from "lucide-react";
import NiralLogo from "../components/NiralLogo";

// Print and download hand over the original PDF rather than this web page
const RESUME_PDF = "/Niral_Shah_Resume.pdf";
const RESUME_FILENAME = "Niral_Shah_Resume.pdf";

interface ResumePageProps {
  onNavigateHome: () => void;
}

export default function ResumePage({ onNavigateHome }: ResumePageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="min-h-screen bg-paper text-ink font-body selection:bg-ink/20">

      {/* Top Sticky Nav Header */}
      <nav className="sticky top-0 z-40 bg-paper-deep/95 backdrop-blur-md border-b hairline py-4 px-6 md:px-12">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={onNavigateHome}
              className="flex items-center gap-2.5 font-display font-semibold text-base text-ink-deep hover:opacity-80 transition-opacity cursor-pointer group"
            >
              <NiralLogo size={22} className="rounded" />
              <span>Niral Shah</span>
            </button>
            <span className="text-ink/30 hidden sm:inline">|</span>
            <span className="font-display font-semibold text-sm text-ink-deep hidden sm:inline">
              Niral Shah • Resume
            </span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={RESUME_PDF}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-xs px-4 py-2 flex items-center gap-2 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </a>
            <a
              href={RESUME_PDF}
              download={RESUME_FILENAME}
              className="btn-primary text-xs px-4 py-2 flex items-center gap-2 cursor-pointer shadow-sm hover:shadow"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>
      </nav>

      {/* Main Resume Page Container */}
      <main className="max-w-4xl mx-auto px-6 py-10 md:py-16 space-y-8 text-sm md:text-base leading-relaxed text-gray">

        {/* Header Section */}
        <header className="border-b-[6px] border-ink pb-6">
          <div className="flex items-start justify-between gap-6">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-ink-deep">
              Niral Shah
            </h1>
            <a
              href="#/"
              onClick={(e) => { e.preventDefault(); onNavigateHome(); }}
              className="shrink-0 inline-block hover:opacity-80 transition-opacity"
            >
              <NiralLogo className="h-10 text-ink-deep" />
            </a>
          </div>
          <p className="mt-3 text-ink">
            Product Design Leader • AI &amp; Voice Experiences • Multi-Device Design
          </p>
          <p>
            Pleasanton, CA • <a href="tel:4085053940" className="hover:text-ink-deep">408.505.3940</a> • <a href="mailto:niral.s5@gmail.com" className="underline hover:text-ink-deep">niral.s5@gmail.com</a> • <a href="https://niraldesigns.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-ink-deep">niraldesigns.com</a> • <a href="https://www.linkedin.com/in/niral-shah-designer/" target="_blank" rel="noopener noreferrer" className="underline hover:text-ink-deep">LinkedIn</a>
          </p>
        </header>

        {/* Summary */}
        <section>
          <h2 className="resume-heading">Summary</h2>
          <p>
            Lead product designer with 11+ years at Xperi/TiVo designing experiences across mobile, TV OS, web, and automotive for products used by 4M+ people daily. Lead and solo designer for the TiVo iOS and Android apps, serving 400K DAU. Shipped personalized onboarding that 90% of new users completed, and a TiVo mobile redesign that lifted app downloads 36%, watch time 19%, and Guide visits 21%. Designed device setup, remote pairing, and mobile voice search within hardware limits, and made the business case that moved the design team to Figma. Now building a voice-first AI wellness companion and personal AI agents with Claude, prototyping, and shipping UI fixes directly to the codebase.
          </p>
        </section>

        {/* Core Skills */}
        <section className="border-t border-ink/20 pt-6">
          <h2 className="resume-heading">Core Skills</h2>
          <p><strong className="font-semibold">Strategy &amp; influence:</strong> 0→1 strategy · usability testing &amp; research · executive presentations · cross-functional alignment · process &amp; tooling change · mentoring &amp; design culture</p>
          <p><strong className="font-semibold">Human-AI experience:</strong> voice &amp; conversational AI · multimodal interaction · wearables &amp; proactive nudges · personalization · context design · explainable AI · llm flows · agent design · vibecoding</p>
          <p><strong className="font-semibold">Craft &amp; systems:</strong> end-to-end design · interaction · visual design · micro-interactions · typography · illustration · prototyping · hardware-constrained interaction · design systems · accessibility · iOS · Android · web · TV · HMI</p>
        </section>

        {/* Experience */}
        <section className="border-t border-ink/20 pt-6 space-y-6">
          <h2 className="resume-heading !mb-0">Experience</h2>

          <div>
            <h3 className="text-charcoal"><span className="font-semibold text-ink">PranaVeda</span> – <span className="font-semibold">Founder, Builder, Product Designer</span> – March 2025 – Present · Pleasanton, CA</h3>
            <p className="italic">Designing a voice-forward, AI-powered wellness companion, from concept to working prototype, that personalizes yoga, breathwork, and Ayurvedic practices for each person and moment.</p>
            <ul className="resume-list">
              <li><strong>Created a working voice-first prototype</strong> with proactive nudges on phone and watch, using AI-native tools (Lovable for early prototyping, Cursor, Claude Code, Google AI Studio, Figma MCP, Vercel) alongside the Web Speech API and ElevenLabs to test ideas before committing engineering cost; UI fixes in the codebase.</li>
              <li><strong>Designed the LLM prompt and context layer</strong> that blends yoga and Ayurveda content with time of day, dosha, chronic conditions, and energy level into one recommendation with an explanation of why it fits them.</li>
              <li><strong>Built multimodal interaction flows with conversational guidance,</strong> visual instruction, a yoga and breathwork player, and a habit dashboard, grounded in behavior-change principles to support a daily routine.</li>
              <li><strong>Conducted generative interviews and usability testing</strong> with women managing chronic health conditions; found they needed permission to make time for self-care and accountability to build the habit, which shaped onboarding and coaching.</li>
            </ul>
          </div>

          <div>
            <h3 className="text-charcoal"><span className="font-semibold text-ink">Personal AI Agent Systems</span> – <span className="font-semibold">Designer &amp; Builder</span> – Jun 2026 – Present · Pleasanton, CA</h3>
            <p className="italic">Scheduled AI agents, built with Claude, that turn my daily journal into weekly insights, a six-month Wheel of Life report, and drafts for LinkedIn, Substack, and YouTube; refined through constant review of outputs.</p>
          </div>

          <div>
            <h3 className="text-charcoal"><span className="font-semibold text-ink">Xperi (formerly TiVo)</span> – <span className="font-semibold">Senior Product Designer</span> – Jul 2019 – Jul 2024 · San Jose, CA</h3>
            <p className="italic">Led interaction design across the TiVo product line for millions of customers on mobile, TV OS, automotive displays, and web, focused on AI personalization, content discovery, and design systems.</p>
            <ul className="resume-list">
              <li><strong>Shipped 0→1 AI-driven personalization and onboarding</strong> on TV and mobile with product, engineering, research, and metadata teams; when research showed people often didn't know the shows offered, proposed flipping cards to show a description, and 90% of new users completed onboarding, many twice; people said they stopped guessing what to watch.</li>
              <li><strong>Designed mobile voice search and conversational interaction</strong>, so a spoken query led straight to content.</li>
              <li><strong>Elevated the TiVo Live TV experience</strong>, unifying content from multiple providers and resolving many states into one trustworthy view; lifted Guide visits 21%, app downloads 36%, and watch time 19%.</li>
              <li><strong>Established consistent ad experiences</strong> across TiVo Stream 4K and TiVo OS on the One-AD platform, balancing monetization goals with viewing experience quality.</li>
              <li><strong>Crafted TiVo device setup, startup, and remote pairing experiences</strong> for TV, sign-in, PIN, parental controls, and subscription flows, plus Cast for streaming video, working within D-pad and phone as a second screen.</li>
              <li><strong>Built design systems</strong> for TiVo's native mobile apps and TiVo Online, and drove the case for a multi-brand system across TV, mobile, automotive, and web; Figma libraries cut design and dev cycles by 30%.</li>
              <li><strong>Rallied the design team's move to Figma</strong>, building the business case and ROI model (134% ROI, $725K in net gains) for the SVP of Product &amp; Engineering; licenses approved for the full team.</li>
              <li><strong>Envisioned hackathon-winning concepts that shaped product roadmap</strong>, from live gamification and social experiences (2022) to a TiVo OS sports experience linking TV and mobile (2023) so fans could engage with brands and local events without leaving the game; used AI for ideation and pitch storytelling.</li>
            </ul>
          </div>

          <div>
            <h3 className="text-charcoal"><span className="font-semibold text-ink">TiVo</span> – <span className="font-semibold">Product Designer</span> – Jan 2013 – Jul 2019 · San Jose, CA</h3>
            <p className="italic">Automated white-label customization for partner platforms, where one swap populated each partner's assets at the right size, naming, and format, cutting days of work to hours and reducing defect escapes.</p>
            <ul className="resume-list">
              <li><strong>Owned the Android user experience for TiVo's mobile applications,</strong> the least-invested platform; learned Material Design and helped build TiVo's first native Android app, the start of later design systems work.</li>
              <li><strong>Re-architected information hierarchy and metadata systems,</strong> reducing content truncation issues by 98% and making content-dense, multi-platform interfaces easier to scan.</li>
            </ul>
          </div>

          <div>
            <h3 className="text-charcoal"><span className="font-semibold text-ink">Niral Designs</span> – <span className="font-semibold">Independent Design Consultant</span> – Jun 2004 – Dec 2012 · California, US</h3>
            <ul className="resume-list">
              <li>Visual design, interaction design, and branding across finance, education, e-commerce, and wellness.</li>
            </ul>
          </div>

          <div>
            <h3 className="text-charcoal"><span className="font-semibold text-ink">Puretech Internet Pvt. Ltd.</span> – <span className="font-semibold">Senior UI Designer</span> – Apr 2000 – May 2002 · Mumbai, India</h3>
            <ul className="resume-list">
              <li><strong>Award-winning</strong> visual designs for global clients including Yahoo!, McDonald's, and Kotak Securities.</li>
            </ul>
          </div>

          <div>
            <h3 className="text-charcoal"><span className="font-semibold text-ink">Tata Interactive Systems</span> – <span className="font-semibold">Graphic Designer</span> – Jan 1999 – Mar 2000 · Mumbai, India</h3>
            <ul className="resume-list">
              <li>Interactive learning programs for global clients, including UCSC, Cadence, and British Gas.</li>
            </ul>
          </div>
        </section>

        {/* Education & Professional Development */}
        <section className="border-t border-ink/20 pt-6">
          <h2 className="resume-heading">Education &amp; Professional Development</h2>
          <p>
            <strong className="font-semibold">Stanford LEAD</strong> – Graduate School of Business · Master UX Design for AI Apps · Design Thinking with AI Foundations – <strong className="font-semibold">IDEO</strong> · User-Centered Analyst – <strong className="font-semibold">Human Factors International</strong> · Applied Arts – Sophia, Mumbai
          </p>
        </section>

        {/* Leadership & Community */}
        <section className="border-t border-ink/20 pt-6">
          <h2 className="resume-heading">Leadership &amp; Community</h2>
          <p><strong className="font-semibold">West Coast Chair, Women in Tech, Xperi</strong> – Led expansion, strategy, and programming, and grew the ERG from 30 to 300+ members.</p>
          <p><strong className="font-semibold">Mentor, UCSC HCI MS Mentor Coalition Program</strong> – Selected to mentor graduate students.</p>
          <p><strong className="font-semibold">Figma Config</strong> – Invited to the exclusive Leadership Collective in recognition of my work in Figma. ('23, '24)</p>
          <p><strong className="font-semibold">Design Mentorship</strong> – Mentored 4 designers through weekly critiques; two moved from execution to owning features, one presented at Xperi's quarterly UX Summit, and one was promoted from visual to UX designer.</p>
        </section>

        {/* Bottom Page Navigation */}
        <div className="pt-10 border-t border-ink/15 flex items-center justify-between">
          <button
            onClick={onNavigateHome}
            className="btn-secondary text-xs px-5 py-2.5 flex items-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Portfolio</span>
          </button>

          <a
            href={RESUME_PDF}
            download={RESUME_FILENAME}
            className="btn-primary text-xs px-5 py-2.5 flex items-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download PDF</span>
          </a>
        </div>

      </main>

      {/* Footer */}
      <footer className="bg-paper-deep border-t hairline py-8 px-6 text-center text-xs text-gray">
        <p>© 2026 Niral Shah • Product Design Leader</p>
      </footer>

    </div>
  );
}
