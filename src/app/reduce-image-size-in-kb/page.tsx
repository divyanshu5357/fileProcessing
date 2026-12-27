import type { Metadata } from 'next';
import React from 'react';
import { buildToolPageMetadata } from '@/lib/seoData';
import { ImageSizeReducerClient } from '@/components/images/ImageSizeReducerClient';
import { ToolSeoSection } from '@/components/seo/ToolSeoSection';

export const metadata: Metadata = buildToolPageMetadata('reduce-image-size-in-kb');

export default function ReduceImageSizeInKbPage() {
  return (
    <ImageSizeReducerClient
      defaultTargetKb={50}
      defaultFormat="image/jpeg"
      heroBadge="Exact KB Image Reducer • 20KB, 50KB & 100KB • Free & No Signup"
      heroTitle="Reduce Image Size in KB Online — 20KB, 50KB & 100KB Photo Reducer"
      heroSubtitle="Reduce JPG, PNG & WebP image size in KB free, fast, and privately in your browser. Pre-set to 50KB for online forms, passport photos, and portals—no signup."
    >
      <ToolSeoSection profileId="reduce-image-size-in-kb" />
    </ImageSizeReducerClient>
  );
}
