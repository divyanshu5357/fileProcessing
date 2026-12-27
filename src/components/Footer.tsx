'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Lock } from 'lucide-react';
import { GyanvatsalaLogo } from './common/GyanvatsalaLogo';

interface FooterProps {
  onOpenPrivacyInfo?: () => void;
}

export function Footer({ onOpenPrivacyInfo }: FooterProps) {
  const currentYear = 2026;

  return (
    <footer className="w-full bg-white dark:bg-[#0B0E14] border-t border-[#E9EBF0] dark:border-[#222632] py-16 px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Column (2 cols wide) */}
          <div className="lg:col-span-2 flex flex-col gap-4 max-w-sm">
            <Link href="/" className="inline-block">
              <GyanvatsalaLogo size={32} showWordmark={true} descriptor="Your Digital Document Workspace" />
            </Link>

            <p className="text-xs sm:text-sm text-[#4E5360] dark:text-[#9DA3AE] leading-relaxed">
              A thoughtfully designed workspace for documents, images and digital files. Everything you need to edit, convert, transform and create with confidence.
            </p>

            <div className="flex items-center gap-2 text-xs font-semibold text-[#0D7A5B] dark:text-[#4ADE80]">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Client-Side Processing Available</span>
            </div>

            <div className="text-xs text-[#4E5360] dark:text-[#9DA3AE] font-mono">
              <span>https://www.gyanvatsala.in</span>
            </div>
          </div>

          {/* Product Column */}
          <div className="flex flex-col gap-3">
            <p className="text-xs font-semibold text-[#20232B] dark:text-[#F8FAFC] uppercase tracking-wider">
              Product
            </p>
            <ul className="text-xs sm:text-sm text-[#4E5360] dark:text-[#9DA3AE] flex flex-col gap-2.5">
              <li>
                <Link href="/workspace" className="hover:text-[#3B50B2] dark:hover:text-[#93A5F5] transition font-medium">
                  Workspace
                </Link>
              </li>
              <li>
                <Link href="/pdf" className="hover:text-[#3B50B2] dark:hover:text-[#93A5F5] transition">
                  Document Studio
                </Link>
              </li>
              <li>
                <Link href="/scan-studio" className="hover:text-[#3B50B2] dark:hover:text-[#93A5F5] transition">
                  Scan Studio
                </Link>
              </li>
              <li>
                <Link href="/image-converter" className="hover:text-[#3B50B2] dark:hover:text-[#93A5F5] transition">
                  Media Studio
                </Link>
              </li>
              <li>
                <Link href="/tools/pdf-editor" className="hover:text-[#3B50B2] dark:hover:text-[#93A5F5] transition">
                  Canvas Editor
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources Column */}
          <div className="flex flex-col gap-3">
            <p className="text-xs font-semibold text-[#20232B] dark:text-[#F8FAFC] uppercase tracking-wider">
              Resources
            </p>
            <ul className="text-xs sm:text-sm text-[#4E5360] dark:text-[#9DA3AE] flex flex-col gap-2.5">
              <li>
                <Link href="/pdf" className="hover:text-[#3B50B2] dark:hover:text-[#93A5F5] transition">
                  Explore Tools
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-[#3B50B2] dark:hover:text-[#93A5F5] transition">
                  Help Center & Plans
                </Link>
              </li>
              <li>
                <Link href="/#how-it-works" className="hover:text-[#3B50B2] dark:hover:text-[#93A5F5] transition">
                  How It Works
                </Link>
              </li>
              {onOpenPrivacyInfo ? (
                <li>
                  <button
                    type="button"
                    onClick={onOpenPrivacyInfo}
                    className="hover:text-[#3B50B2] dark:hover:text-[#93A5F5] text-left transition cursor-pointer"
                  >
                    Privacy Architecture
                  </button>
                </li>
              ) : (
                <li>
                  <Link href="/privacy" className="hover:text-[#3B50B2] dark:hover:text-[#93A5F5] transition">
                    Privacy Architecture
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {/* Company Column */}
          <div className="flex flex-col gap-3">
            <p className="text-xs font-semibold text-[#20232B] dark:text-[#F8FAFC] uppercase tracking-wider">
              Company
            </p>
            <ul className="text-xs sm:text-sm text-[#4E5360] dark:text-[#9DA3AE] flex flex-col gap-2.5">
              <li>
                <Link href="/about" className="hover:text-[#3B50B2] dark:hover:text-[#93A5F5] transition">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#3B50B2] dark:hover:text-[#93A5F5] transition">
                  Contact & Support
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-[#3B50B2] dark:hover:text-[#93A5F5] transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#3B50B2] dark:hover:text-[#93A5F5] transition">
                  Terms and Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Exam & Core Tool Direct Crawl Hub */}
        <div className="pt-8 border-t border-[#E9EBF0] dark:border-[#222632] space-y-3">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#20232B] dark:text-[#F8FAFC]">
            Popular PDF &amp; Indian Exam Form Utilities
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#4E5360] dark:text-[#9DA3AE]">
            <Link href="/compress-pdf-under-100kb" className="hover:text-[#3B50B2] dark:hover:text-[#93A5F5] transition">
              Compress PDF Under 100KB
            </Link>
            <Link href="/compress-pdf-under-200kb-for-upsc" className="hover:text-[#3B50B2] dark:hover:text-[#93A5F5] transition">
              Compress PDF Under 200KB (UPSC)
            </Link>
            <Link href="/resize-image-for-gov-exam" className="hover:text-[#3B50B2] dark:hover:text-[#93A5F5] transition">
              Gov Exam Photo &amp; Sign Resizer
            </Link>
            <Link href="/resize-photo-signature-for-ssc-cgl" className="hover:text-[#3B50B2] dark:hover:text-[#93A5F5] transition">
              SSC CGL Photo &amp; Signature (20–50KB)
            </Link>
            <Link href="/neet-passport-photo-maker-with-name-and-date" className="hover:text-[#3B50B2] dark:hover:text-[#93A5F5] transition">
              NEET Photo Maker (Name &amp; Date)
            </Link>
            <Link href="/tools/image-size-reducer" className="hover:text-[#3B50B2] dark:hover:text-[#93A5F5] transition">
              Image Size Reducer (KB)
            </Link>
            <Link href="/tools/pdf-editor" className="hover:text-[#3B50B2] dark:hover:text-[#93A5F5] transition">
              Free Online PDF Editor
            </Link>
            <Link href="/pdf/merge-pdf" className="hover:text-[#3B50B2] dark:hover:text-[#93A5F5] transition">
              Merge PDF Free
            </Link>
            <Link href="/pdf/compress-pdf" className="hover:text-[#3B50B2] dark:hover:text-[#93A5F5] transition">
              Compress PDF Size
            </Link>
            <Link href="/pdf/jpg-to-pdf" className="hover:text-[#3B50B2] dark:hover:text-[#93A5F5] transition">
              JPG to PDF Converter
            </Link>
            <Link href="/pdf/pdf-to-jpg" className="hover:text-[#3B50B2] dark:hover:text-[#93A5F5] transition">
              PDF to JPG Converter
            </Link>
            <Link href="/pdf/pdf-to-word" className="hover:text-[#3B50B2] dark:hover:text-[#93A5F5] transition">
              PDF to Word
            </Link>
            <Link href="/scan-studio" className="hover:text-[#3B50B2] dark:hover:text-[#93A5F5] transition">
              Scan Studio FX
            </Link>
          </div>
        </div>

        {/* Bottom Sub-Footer Bar */}
        <div className="pt-8 border-t border-[#E9EBF0] dark:border-[#222632] flex flex-col sm:flex-row items-center justify-between text-xs text-[#4E5360] dark:text-[#9DA3AE] gap-4">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <span>© {currentYear} Gyanvatsala (gyanvatsala.in). All rights reserved.</span>
            <span>•</span>
            <span>
              Developed by{' '}
              <a
                href="https://github.com/divyanshu5357"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#20232B] dark:text-[#F8FAFC] hover:text-[#3B50B2] dark:hover:text-[#93A5F5] underline-offset-2 hover:underline transition"
              >
                Divyanshu Pratap Singh
              </a>
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <Lock className="w-3.5 h-3.5 text-[#0D7A5B] dark:text-[#4ADE80]" />
            <span>Zero Watermarks • Client-Side Processing Available</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
