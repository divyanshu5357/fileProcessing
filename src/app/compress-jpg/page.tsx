import type { Metadata } from 'next';
import React from 'react';
import { buildToolPageMetadata } from '@/lib/seoData';
import { ImageSizeReducerClient } from '@/components/images/ImageSizeReducerClient';
import { ToolSeoSection } from '@/components/seo/ToolSeoSection';

export const metadata: Metadata = buildToolPageMetadata('compress-jpg');

export default function CompressJpgPage() {
  return (
    <ImageSizeReducerClient
      defaultTargetKb={100}
      defaultFormat="image/jpeg"
      heroBadge="JPG & JPEG Compressor • Baseline .jpg Output • Free & Private"
      heroTitle="Compress JPG & JPEG Online — Free JPG Image Size Reducer in KB & MB"
      heroSubtitle="Compress JPG photos or convert PNG & WebP into crisp baseline JPG files under 20KB, 50KB, or 100KB directly in your browser—free, fast, no signup."
    >
      <ToolSeoSection profileId="compress-jpg" />
    </ImageSizeReducerClient>
  );
}
