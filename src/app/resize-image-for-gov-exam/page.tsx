import type { Metadata } from 'next';
import React from 'react';
import { buildToolPageMetadata } from '@/lib/seoData';
import { ImageSizeReducerClient } from '@/components/images/ImageSizeReducerClient';
import { ToolSeoSection } from '@/components/seo/ToolSeoSection';

export const metadata: Metadata = buildToolPageMetadata('resize-image-for-gov-exam');

export default function ResizeImageForGovExamPage() {
  return (
    <ImageSizeReducerClient
      defaultTargetKb={40}
      heroBadge="SSC / UPSC / IBPS Exam Spec • 20KB–50KB Photo & 10KB–20KB Sign"
      heroTitle="Resize Photo & Signature for Government Exam Forms"
      heroSubtitle="Resize passport photographs to 20KB–50KB and scanned signatures to 10KB–20KB in standard baseline JPG for SSC, UPSC, IBPS, RRB, and NEET portals — 100% locally in your browser."
    >
      <ToolSeoSection profileId="resize-image-for-gov-exam" />
    </ImageSizeReducerClient>
  );
}
