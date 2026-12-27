import React from 'react';
import Link from 'next/link';
import {
  Sparkles,
  ArrowRight,
  Code2,
  ExternalLink,
  Mail,
  FileCheck2,
  Gauge,
  Zap,
  Gift,
  Globe,
  MessageSquare,
  Terminal,
  Lock,
} from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

const STATS = [
  { label: 'Online Utilities', value: '39+', note: 'PDF, Image, Convert & Scan' },
  { label: 'Exam Presets', value: '10–200KB', note: 'SSC, UPSC, IBPS, NEET & JEE' },
  { label: 'Export Watermarks', value: 'Zero', note: 'Clean Portal-Ready Outputs' },
  { label: 'Core Tool Access', value: 'Free', note: 'Optional Prime Plans Available' },
];

const WHY_GYANVATSALA = [
  {
    icon: Gauge,
    accent: 'text-blue-600 dark:text-blue-400 bg-blue-500/10 border-blue-500/20',
    title: 'Built for Real-World Forms & Portals',
    description:
      'Pre-configured presets tailored for strict file-size and dimension limits (such as 20KB–50KB passport photos, 10KB–20KB signatures, and under-100KB PDFs).',
  },
  {
    icon: Zap,
    accent: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    title: 'Fast & Reliable Processing',
    description:
      'Engineered with a modern React, Node.js, and Python stack for quick conversions, batch processing, and clean outputs.',
  },
  {
    icon: Gift,
    accent: 'text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
    title: 'Accessible to Everyone',
    description:
      'Core tools are completely free to use, with optional Prime plans for heavy workflows, larger file limits, and ad-free speed.',
  },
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

const ABOUT_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://www.gyanvatsala.in/#website',
      url: 'https://www.gyanvatsala.in/',
      name: 'Gyanvatsala',
      alternateName: 'gyanvatsala.in',
      description:
        'Free online PDF, image, and document utility tools for students and professionals.',
      publisher: {
        '@id': 'https://www.gyanvatsala.in/#person',
      },
    },
    {
      '@type': 'Person',
      '@id': 'https://www.gyanvatsala.in/#person',
      name: 'Divyanshu Pratap Singh',
      jobTitle: 'Full-Stack Developer',
      url: 'https://www.gyanvatsala.in/about',
      sameAs: ['https://github.com/divyanshu5357'],
    },
    {
      '@type': 'AboutPage',
      '@id': 'https://www.gyanvatsala.in/about#webpage',
      url: 'https://www.gyanvatsala.in/about',
      name: 'About Gyanvatsala - Developer & Mission',
      isPartOf: {
        '@id': 'https://www.gyanvatsala.in/#website',
      },
      mainEntity: {
        '@id': 'https://www.gyanvatsala.in/#person',
      },
    },
  ],
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#0B0E15] text-[#20232B] dark:text-[#F8FAFC] selection:bg-[#536BCE] selection:text-white transition-colors duration-150">
      <script
        id="about-json-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(ABOUT_JSON_LD).replace(/</g, '\\u003c'),
        }}
      />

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
              <span>gyanvatsala.in • Privacy-First Online Utility Platform</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#20232B] dark:text-[#F8FAFC] leading-[1.08]">
              About{' '}
              <span className="text-[#3B50B2] dark:text-[#818CF8]">Gyanvatsala</span>
            </h1>

            <p className="text-sm sm:text-lg text-[#4E5360] dark:text-[#9DA3AE] leading-relaxed max-w-3xl mx-auto">
              Gyanvatsala (
              <Link
                href="/"
                className="font-semibold text-[#3B50B2] dark:text-[#93A5F5] hover:underline"
              >
                gyanvatsala.in
              </Link>
              ) is a fast, privacy-first online utility platform built to simplify everyday PDF, image, and document tasks. Whether you are a student resizing photos and signatures for competitive exams (SSC, UPSC, IBPS, NEET, JEE) or a professional compressing and converting files on the go, Gyanvatsala provides instant, browser-friendly tools without unnecessary clutter.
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
                href="/pricing"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#F7F8FA] dark:bg-[#141926] border border-[#E2E6F0] dark:border-[#263048] hover:border-[#3B50B2] dark:hover:border-[#93A5F5] text-sm font-semibold transition"
              >
                <span>Explore Prime Plans</span>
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

          {/* 3. WHY GYANVATSALA? */}
          <section aria-labelledby="why-gyanvatsala-heading" className="space-y-6">
            <div className="max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-wider font-bold text-[#3B50B2] dark:text-[#93A5F5]">
                Core Advantage
              </span>
              <h2
                id="why-gyanvatsala-heading"
                className="text-2xl sm:text-3xl font-black text-[#20232B] dark:text-[#F8FAFC] mt-1"
              >
                Why Gyanvatsala?
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {WHY_GYANVATSALA.map((item) => {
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

          {/* 4. MEET THE DEVELOPER */}
          <section
            aria-labelledby="meet-developer-heading"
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
                      Meet the Developer
                    </span>
                    <h2
                      id="meet-developer-heading"
                      className="text-2xl sm:text-3xl font-black text-[#20232B] dark:text-[#F8FAFC]"
                    >
                      Divyanshu Pratap Singh
                    </h2>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-[#4E5360] dark:text-[#CBD5E1] leading-relaxed">
                  Gyanvatsala is designed, developed, and maintained by{' '}
                  <strong>Divyanshu Pratap Singh</strong>, a full-stack developer focused on building practical web tools and high-performance applications.
                </p>

                <p className="text-xs sm:text-sm text-[#4E5360] dark:text-[#9DA3AE] flex items-start gap-2">
                  <MessageSquare className="w-4 h-4 text-[#3B50B2] dark:text-[#93A5F5] shrink-0 mt-0.5" />
                  <span>
                    Have a feature request, bug report, or feedback? Reach out through our{' '}
                    <Link
                      href="/contact"
                      className="font-semibold text-[#3B50B2] dark:text-[#93A5F5] underline"
                    >
                      contact page
                    </Link>{' '}
                    or connect on{' '}
                    <a
                      href="https://github.com/divyanshu5357"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#3B50B2] dark:text-[#93A5F5] underline"
                    >
                      GitHub
                    </a>
                    .
                  </span>
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-3 p-5 rounded-2xl bg-[#F7F8FA] dark:bg-[#151B2B] border border-[#E2E6F0] dark:border-[#242E45]">
                <p className="text-xs font-bold uppercase tracking-wider text-[#4E5360] dark:text-[#9DA3AE]">
                  Developer Links
                </p>

                <a
                  href="https://github.com/divyanshu5357"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-[#20232B] dark:bg-[#1E273D] hover:bg-[#343A46] dark:hover:bg-[#2A3552] text-white text-xs font-bold transition shadow-xs"
                >
                  <span className="inline-flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-emerald-400" />
                    <span>GitHub: github.com/divyanshu5357</span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>

                <Link
                  href="/"
                  className="inline-flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-white dark:bg-[#101521] border border-[#E2E6F0] dark:border-[#28334E] hover:border-[#3B50B2] text-xs font-bold text-[#20232B] dark:text-[#F8FAFC] transition"
                >
                  <span className="inline-flex items-center gap-2">
                    <Globe className="w-4 h-4 text-[#3B50B2] dark:text-[#93A5F5]" />
                    <span>Website: gyanvatsala.in</span>
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-70" />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-white dark:bg-[#101521] border border-[#E2E6F0] dark:border-[#28334E] hover:border-[#3B50B2] text-xs font-bold text-[#20232B] dark:text-[#F8FAFC] transition"
                >
                  <span className="inline-flex items-center gap-2">
                    <Mail className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Contact Page</span>
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-70" />
                </Link>

                <div className="pt-2 border-t border-[#E2E6F0] dark:border-[#242E45] flex items-center gap-2 text-[11px] text-[#4E5360] dark:text-[#9DA3AE]">
                  <Lock className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>Operated in India • Privacy-First by Default</span>
                </div>
              </div>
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
        </div>
      </main>

      <Footer />
    </div>
  );
}
