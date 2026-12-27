import React from 'react';
import Link from 'next/link';
import {
  Sparkles,
  ShieldCheck,
  Lock,
  ArrowRight,
  Code2,
  ExternalLink,
  Mail,
  FileCheck2,
  Languages,
  ScanLine,
  Gauge,
  Layers,
  Terminal,
} from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

const STATS = [
  { label: 'Private Web Utilities', value: '39+', note: 'PDF, Image, Convert & Scan' },
  { label: 'Cloud Server Uploads', value: '0 KB', note: 'Processed Locally on Device' },
  { label: 'Export Watermarks', value: 'Zero', note: 'Clean Portal-Ready Output' },
  { label: 'Exam KB Calibration', value: '10–200KB', note: 'SSC, UPSC, IBPS & NEET' },
];

const ARCHITECTURE_PILLARS = [
  {
    icon: ShieldCheck,
    accent: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    title: 'Zero-Upload Browser Privacy',
    description:
      'PDF editing, merging, splitting, and KB compression run directly inside your browser so Aadhaar cards, PAN PDFs, and personal records never leave your device.',
  },
  {
    icon: Languages,
    accent: 'text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
    title: 'Clean Hindi & Multilingual Word Export',
    description:
      'Preserves Devanagari matras and repairs broken Hindi document fonts during PDF-to-Word conversion so legal affidavits and Hindi forms open cleanly in Microsoft Word.',
  },
  {
    icon: Gauge,
    accent: 'text-blue-600 dark:text-blue-400 bg-blue-500/10 border-blue-500/20',
    title: 'Exam Portal Precision',
    description:
      'Purpose-built workflows for 20KB–50KB SSC photos, 10KB–20KB signatures, NEET Name & DOP caption strips, and <100KB/<200KB UPSC certificate PDFs.',
  },
  {
    icon: ScanLine,
    accent: 'text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/20',
    title: 'Authentic Scan Effects',
    description:
      'Give clean digital forms a natural desk-scanned look with realistic paper texture, subtle alignment tilt, and balanced contrast directly in your browser.',
  },
];

const CREATOR_HIGHLIGHTS = [
  'Privacy-First Design',
  'Zero Watermarks',
  'Instant Browser Processing',
  'No Forced Sign-Up',
];

const FEATURED_UTILITIES = [
  {
    title: 'Compress PDF Under 100KB',
    tag: 'SSC / UPSC',
    href: '/compress-pdf-under-100kb',
    desc: 'Extreme stream & DPI optimization keeping roll numbers and seals legible.',
  },
  {
    title: 'SSC CGL Photo & Signature Resizer',
    tag: '20–50KB JPG',
    href: '/resize-photo-signature-for-ssc-cgl',
    desc: 'Tuned for 3.5×4.5 cm photos and 4.0×2.0 cm baseline JPG signatures.',
  },
  {
    title: 'UPSC DAF PDF Compressor (<200KB)',
    tag: 'UPSC OTR',
    href: '/compress-pdf-under-200kb-for-upsc',
    desc: 'Keep matriculation, degree & EWS PDFs under strict UPSC caps.',
  },
  {
    title: 'NEET Photo Maker (Name & Date)',
    tag: '10–200KB',
    href: '/neet-passport-photo-maker-with-name-and-date',
    desc: 'Stamp Candidate Name & Date of Photograph cleanly onto a white strip.',
  },
  {
    title: 'PDF to Editable Word (.docx)',
    tag: 'Hindi + Eng',
    href: '/pdf/pdf-to-word',
    desc: 'Layout reconstruction with Devanagari conjunct & font repair.',
  },
  {
    title: 'Free Online PDF Editor',
    tag: 'No Watermark',
    href: '/tools/pdf-editor',
    desc: 'Edit existing PDF text, insert signatures, whiteout, and shapes.',
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#0B0E15] text-[#20232B] dark:text-[#F8FAFC] selection:bg-[#536BCE] selection:text-white transition-colors duration-150">
      <Header />

      <main className="flex-1 relative overflow-x-hidden">
        {/* Subtle Ambient Mesh Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] max-w-full h-[380px] rounded-full bg-gradient-to-tr from-[#536BCE]/12 via-emerald-400/10 to-sky-400/12 blur-3xl dark:from-[#536BCE]/20 dark:via-emerald-500/10 dark:to-indigo-500/15"
        />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-16 relative z-10">
          {/* 1. HERO HEADER */}
          <section className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F7F8FA] dark:bg-[#141926] border border-[#E2E6F0] dark:border-[#263048] text-xs font-semibold text-[#3B50B2] dark:text-[#93A5F5] shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
              <span>About Gyanvatsala.in • Local-First Document Intelligence</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#20232B] dark:text-[#F8FAFC] leading-[1.08]">
              Built to make every PDF &amp; exam upload effortless, fast, and{' '}
              <span className="text-[#3B50B2] dark:text-[#818CF8]">100% private</span>.
            </h1>

            <p className="text-sm sm:text-lg text-[#4E5360] dark:text-[#9DA3AE] leading-relaxed max-w-2xl mx-auto">
              Gyanvatsala brings fast PDF editing, exact KB image resizing, clean Hindi &amp; English Word conversions, and realistic scan effects into one calm workspace—with zero watermarks and zero forced sign-ups.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                href="/workspace"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#20232B] dark:bg-[#536BCE] hover:bg-[#343A46] dark:hover:bg-[#4157B5] text-white text-sm font-semibold shadow-sm transition group"
              >
                <span>Open Smart Workspace</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/resize-image-for-gov-exam"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#F7F8FA] dark:bg-[#141926] border border-[#E2E6F0] dark:border-[#263048] hover:border-[#3B50B2] dark:hover:border-[#93A5F5] text-sm font-semibold transition"
              >
                <span>Try Exam Photo &amp; KB Tools</span>
              </Link>
            </div>
          </section>

          {/* 2. METRIC BENTO STRIP */}
          <section aria-label="Platform highlights" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="p-5 sm:p-6 rounded-2xl bg-[#F7F8FA] dark:bg-[#121723] border border-[#E2E6F0] dark:border-[#242D42] flex flex-col justify-between gap-2 shadow-2xs transition-transform duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <span className="text-2xl sm:text-3xl font-black tracking-tight text-[#3B50B2] dark:text-[#93A5F5]">
                  {stat.value}
                </span>
                <div>
                  <p className="text-xs sm:text-sm font-bold text-[#20232B] dark:text-[#F8FAFC]">
                    {stat.label}
                  </p>
                  <p className="text-[11px] text-[#4E5360] dark:text-[#9DA3AE] mt-0.5">
                    {stat.note}
                  </p>
                </div>
              </div>
            ))}
          </section>

          {/* 3. CREATOR & ARCHITECT SPOTLIGHT (E-E-A-T) */}
          <section
            aria-labelledby="creator-spotlight"
            className="relative rounded-3xl p-[1px] bg-gradient-to-br from-[#536BCE]/40 via-emerald-500/25 to-slate-200 dark:from-[#536BCE]/50 dark:via-emerald-400/25 dark:to-[#1E263B] shadow-sm"
          >
            <div className="rounded-[23px] bg-white dark:bg-[#101521] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-5">
                <div className="flex flex-wrap items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#3B50B2] to-indigo-600 text-white font-black text-lg flex items-center justify-center shadow-md shrink-0">
                    DP
                  </div>
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider font-bold text-emerald-600 dark:text-emerald-400">
                      <Terminal className="w-3.5 h-3.5" />
                      Creator &amp; Lead Developer
                    </span>
                    <h2
                      id="creator-spotlight"
                      className="text-2xl sm:text-3xl font-black text-[#20232B] dark:text-[#F8FAFC]"
                    >
                      Divyanshu Pratap Singh
                    </h2>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-[#4E5360] dark:text-[#CBD5E1] leading-relaxed">
                  I created <strong>Gyanvatsala.in</strong> with a simple goal: making everyday document and image tasks fast, reliable, and genuinely private. Whether students are sizing passport photos and certificates for exam portals, professionals are merging and signing PDFs, or anyone needs a clean file conversion without watermarks—everything works right inside your browser without handing personal documents over to unknown servers.
                </p>

                <div className="flex flex-wrap gap-2">
                  {CREATOR_HIGHLIGHTS.map((badge) => (
                    <span
                      key={badge}
                      className="px-3 py-1 rounded-full text-xs font-semibold bg-[#F7F8FA] dark:bg-[#182032] border border-[#E2E6F0] dark:border-[#28334E] text-[#3B50B2] dark:text-[#93A5F5]"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-3 p-5 rounded-2xl bg-[#F7F8FA] dark:bg-[#151B2B] border border-[#E2E6F0] dark:border-[#242E45]">
                <p className="text-xs font-bold uppercase tracking-wider text-[#4E5360] dark:text-[#9DA3AE]">
                  Connect with the Creator
                </p>
                <a
                  href="https://github.com/divyanshu5357"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-[#20232B] dark:bg-[#1E273D] hover:bg-[#343A46] dark:hover:bg-[#2A3552] text-white text-xs font-bold transition shadow-xs"
                >
                  <span className="inline-flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-emerald-400" />
                    <span>GitHub / @divyanshu5357</span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>

                <a
                  href="mailto:fileprocess@gyanvatsala.in"
                  className="inline-flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-white dark:bg-[#101521] border border-[#E2E6F0] dark:border-[#28334E] hover:border-[#3B50B2] text-xs font-bold text-[#20232B] dark:text-[#F8FAFC] transition"
                >
                  <span className="inline-flex items-center gap-2">
                    <Mail className="w-4 h-4 text-[#3B50B2] dark:text-[#93A5F5]" />
                    <span>fileprocess@gyanvatsala.in</span>
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-70" />
                </a>

                <div className="pt-2 border-t border-[#E2E6F0] dark:border-[#242E45] flex items-center gap-2 text-[11px] text-[#4E5360] dark:text-[#9DA3AE]">
                  <Lock className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>Operated in India • Encrypted &amp; Private by Default</span>
                </div>
              </div>
            </div>
          </section>

          {/* 4. ARCHITECTURE BENTO GRID */}
          <section aria-labelledby="architecture-heading" className="space-y-6">
            <div className="max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-wider font-bold text-[#3B50B2] dark:text-[#93A5F5]">
                How It Works Under The Hood
              </span>
              <h2
                id="architecture-heading"
                className="text-2xl sm:text-3xl font-black text-[#20232B] dark:text-[#F8FAFC] mt-1"
              >
                Engineered for Speed, Clarity &amp; Zero-Upload Privacy
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {ARCHITECTURE_PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-6 sm:p-7 rounded-3xl bg-[#F7F8FA] dark:bg-[#121723] border border-[#E2E6F0] dark:border-[#242D42] flex flex-col gap-3.5 shadow-2xs transition-transform duration-200 hover:-translate-y-1 hover:shadow-md"
                  >
                    <div
                      className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${item.accent}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-[#20232B] dark:text-[#F8FAFC]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4E5360] dark:text-[#9DA3AE] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 5. MOST LAUNCHED EXAM & DOCUMENT TOOLS */}
          <section
            aria-labelledby="featured-tools-heading"
            className="p-7 sm:p-9 rounded-3xl bg-[#F7F8FA] dark:bg-[#121723] border border-[#E2E6F0] dark:border-[#242D42] space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#3B50B2]/10 text-[#3B50B2] dark:text-[#93A5F5] flex items-center justify-center">
                  <FileCheck2 className="w-5 h-5" />
                </div>
                <div>
                  <h2
                    id="featured-tools-heading"
                    className="text-xl font-black text-[#20232B] dark:text-[#F8FAFC]"
                  >
                    Popular Exam &amp; Document Tools
                  </h2>
                  <p className="text-xs text-[#4E5360] dark:text-[#9DA3AE]">
                    Jump directly into any utility—zero registration required
                  </p>
                </div>
              </div>
              <Link
                href="/pdf"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#3B50B2] dark:text-[#93A5F5] hover:underline"
              >
                <span>View Full Suite</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {FEATURED_UTILITIES.map((tool) => (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className="p-4 rounded-2xl bg-white dark:bg-[#0D111B] border border-[#E2E6F0] dark:border-[#252E42] hover:border-[#3B50B2] dark:hover:border-[#93A5F5] transition flex flex-col justify-between gap-2 group"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#20232B] dark:text-[#F8FAFC] group-hover:text-[#3B50B2] dark:group-hover:text-[#93A5F5] transition">
                        {tool.title}
                      </span>
                      <span className="shrink-0 text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#EDF0FF] dark:bg-[#536BCE]/20 text-[#3B50B2] dark:text-[#93A5F5]">
                        {tool.tag}
                      </span>
                    </div>
                    <p className="text-xs text-[#4E5360] dark:text-[#9DA3AE] leading-relaxed">
                      {tool.desc}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#3B50B2] dark:text-[#93A5F5] pt-1">
                    Launch Tool <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* 6. TRUST & TRANSPARENCY FOOTER STRIP */}
          <section className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#101521] border border-[#E2E6F0] dark:border-[#242D42] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-3.5 max-w-2xl">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <Layers className="w-5 h-5" />
              </div>
              <div className="space-y-1 text-xs text-[#4E5360] dark:text-[#9DA3AE] leading-relaxed">
                <p className="font-bold text-sm text-[#20232B] dark:text-[#F8FAFC]">
                  Transparent Operation &amp; Data Protection
                </p>
                <p>
                  <strong>Gyanvatsala</strong> (
                  <a href="https://www.gyanvatsala.in" className="text-[#3B50B2] dark:text-[#93A5F5] underline">
                    https://www.gyanvatsala.in
                  </a>
                  ) is developed and operated by <strong>Divyanshu Pratap Singh</strong> (
                  <a
                    href="https://github.com/divyanshu5357"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#3B50B2] dark:text-[#93A5F5] underline"
                  >
                    github.com/divyanshu5357
                  </a>
                  ). Local browser conversions leave zero copies behind, and optional cloud exports automatically expire on schedule.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0 text-xs font-semibold">
              <Link
                href="/privacy"
                className="px-4 py-2 rounded-xl bg-[#F7F8FA] dark:bg-[#161D2E] border border-[#E2E6F0] dark:border-[#263048] hover:border-[#3B50B2] transition"
              >
                Privacy Policy
              </Link>
              <Link
                href="/contact"
                className="px-4 py-2 rounded-xl bg-[#F7F8FA] dark:bg-[#161D2E] border border-[#E2E6F0] dark:border-[#263048] hover:border-[#3B50B2] transition"
              >
                Contact Support
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
