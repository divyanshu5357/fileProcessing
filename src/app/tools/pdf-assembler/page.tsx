import React from 'react';
import { ToolSeoSection } from '@/components/seo/ToolSeoSection';
import { PdfAssemblerClient } from './PdfAssemblerClient';

export default function DedicatedPdfAssemblerPage() {
  return (
    <PdfAssemblerClient>
      <ToolSeoSection profileId="pdf-assembler" />
    </PdfAssemblerClient>
  );
}
