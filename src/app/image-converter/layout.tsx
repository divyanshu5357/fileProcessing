import type { Metadata } from 'next';
import { buildToolPageMetadata } from '@/lib/seoData';

export const metadata: Metadata = buildToolPageMetadata('image-converter');

export default function ImageConverterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
