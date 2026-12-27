import type { Metadata } from 'next';
import { buildToolPageMetadata } from '@/lib/seoData';

export const metadata: Metadata = buildToolPageMetadata('pdf-assembler');

export default function PdfAssemblerToolLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
