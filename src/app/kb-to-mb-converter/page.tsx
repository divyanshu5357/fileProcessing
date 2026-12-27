import type { Metadata } from 'next';
import React from 'react';
import { buildToolPageMetadata } from '@/lib/seoData';
import { ImageSizeReducerClient } from '@/components/images/ImageSizeReducerClient';
import { ToolSeoSection } from '@/components/seo/ToolSeoSection';

export const metadata: Metadata = buildToolPageMetadata('kb-to-mb-converter');

export default function KbToMbConverterPage() {
  return (
    <ImageSizeReducerClient
      defaultTargetKb={1024}
      defaultDesiredSizeValue={1}
      defaultDesiredSizeUnit="MB"
      defaultFormat="image/jpeg"
      heroBadge="KB to MB & MB to KB Photo Converter • JPG, PNG, WebP • No Signup"
      heroTitle="KB to MB Converter for Photos & Images — Fast Image Size Reducer"
      heroSubtitle="Convert photo file size between KB and MB (20KB, 50KB, 100KB, 500KB, 1MB) free and fast inside your browser—zero signup, zero watermarks, zero server uploads."
    >
      <ToolSeoSection profileId="kb-to-mb-converter" />
    </ImageSizeReducerClient>
  );
}
