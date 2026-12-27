import React from 'react';
import { ToolSeoSection } from '@/components/seo/ToolSeoSection';
import { ScanStudioClient } from './ScanStudioClient';

export default function ScanStudioPage() {
  return (
    <ScanStudioClient>
      <ToolSeoSection profileId="scan-studio" />
    </ScanStudioClient>
  );
}
