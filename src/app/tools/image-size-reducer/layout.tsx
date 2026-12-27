import type { Metadata } from 'next';
import { buildToolPageMetadata } from '@/lib/seoData';

export const metadata: Metadata = buildToolPageMetadata('image-size-reducer');

export default function ImageSizeReducerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
