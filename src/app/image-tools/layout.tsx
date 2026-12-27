import type { Metadata } from 'next';
import { buildToolPageMetadata } from '@/lib/seoData';

export const metadata: Metadata = buildToolPageMetadata('image-tools');

export default function ImageToolsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
