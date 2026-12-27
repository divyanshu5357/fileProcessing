import type { Metadata } from 'next';
import React, { Suspense } from 'react';
import { buildToolPageMetadata } from '@/lib/seoData';
import { ToolSeoSection } from '@/components/seo/ToolSeoSection';
import ToolClientView from '@/app/pdf/[tool]/ToolClientView';

export const metadata: Metadata = buildToolPageMetadata('compress-pdf-under-200kb-for-upsc');

export default function CompressPdfUnder200KbForUpscPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0F172A]" />}>
      <ToolClientView toolId="compress-pdf" seoProfileId="compress-pdf-under-200kb-for-upsc">
        <ToolSeoSection profileId="compress-pdf-under-200kb-for-upsc" />
      </ToolClientView>
    </Suspense>
  );
}
