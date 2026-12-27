import React from 'react';
import { ToolSeoSection } from '@/components/seo/ToolSeoSection';
import { ImageConverterClient } from './ImageConverterClient';

export default function ImageConverterPage() {
  return (
    <ImageConverterClient>
      <ToolSeoSection profileId="image-converter" />
    </ImageConverterClient>
  );
}
