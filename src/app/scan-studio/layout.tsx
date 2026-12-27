import type { Metadata } from 'next';
import { buildToolPageMetadata } from '@/lib/seoData';

export const metadata: Metadata = buildToolPageMetadata('scan-studio');

export default function ScanStudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
