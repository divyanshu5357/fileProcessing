import type { Metadata } from 'next';
import React from 'react';
import { buildToolPageMetadata } from '@/lib/seoData';
import { ImageSizeReducerClient } from '@/components/images/ImageSizeReducerClient';
import { ToolSeoSection } from '@/components/seo/ToolSeoSection';

export const metadata: Metadata = buildToolPageMetadata('resize-photo-signature-for-ssc-cgl');

export default function ResizePhotoSignatureForSscCglPage() {
  return (
    <ImageSizeReducerClient
      defaultTargetKb={40}
      defaultMaxDimension={600}
      heroBadge="SSC OTR / CGL / CHSL / MTS • Photo 20KB–50KB & Sign 10KB–20KB"
      heroTitle="Resize Photo & Signature for SSC CGL, CHSL & MTS Forms"
      heroSubtitle="Compress photographs to 20KB–50KB (3.5 cm x 4.5 cm) and scanned signatures to 10KB–20KB (4.0 cm x 2.0 cm) in baseline JPG for ssc.gov.in — zero watermarks & zero server uploads."
    >
      <ToolSeoSection profileId="resize-photo-signature-for-ssc-cgl" />
    </ImageSizeReducerClient>
  );
}
