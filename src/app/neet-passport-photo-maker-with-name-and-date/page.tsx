import type { Metadata } from 'next';
import React from 'react';
import { buildToolPageMetadata } from '@/lib/seoData';
import { ImageSizeReducerClient } from '@/components/images/ImageSizeReducerClient';
import { ToolSeoSection } from '@/components/seo/ToolSeoSection';

export const metadata: Metadata = buildToolPageMetadata(
  'neet-passport-photo-maker-with-name-and-date'
);

export default function NeetPassportPhotoMakerPage() {
  return (
    <ImageSizeReducerClient
      defaultTargetKb={100}
      enableNameDateStamp={true}
      heroBadge="NTA NEET UG / JEE Spec • 10KB–200KB JPG with Name & DOP Strip"
      heroTitle="NEET Passport Photo Maker with Name & Date"
      heroSubtitle="Stamp your Candidate Name & Date of Photograph (DOP) on a crisp white strip and compress to 10KB–200KB baseline JPG for NTA NEET UG & postcard forms — 100% private in browser."
    >
      <ToolSeoSection profileId="neet-passport-photo-maker-with-name-and-date" />
    </ImageSizeReducerClient>
  );
}
