import type { Metadata } from 'next';
import React from 'react';
import { buildToolPageMetadata } from '@/lib/seoData';
import { ImageSizeReducerClient } from '@/components/images/ImageSizeReducerClient';
import { ToolSeoSection } from '@/components/seo/ToolSeoSection';

export const metadata: Metadata = buildToolPageMetadata('compress-png');

export default function CompressPngPage() {
  return (
    <ImageSizeReducerClient
      defaultTargetKb={100}
      defaultFormat="image/png"
      heroBadge="PNG Size Reducer • Sharp UI & Scanned Graphics • Free, No Signup"
      heroTitle="Compress PNG Images Online — Reduce PNG Size in KB & MB Free"
      heroSubtitle="Compress large PNG screenshots, graphics, and scanned images down to exact KB or MB caps locally in your browser—free, fast, no signup, zero watermarks."
    >
      <ToolSeoSection profileId="compress-png" />
    </ImageSizeReducerClient>
  );
}
