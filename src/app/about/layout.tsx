import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Gyanvatsala — Built by Divyanshu Pratap Singh',
  description:
    'Gyanvatsala (gyanvatsala.in) is a fast, privacy-first online utility platform built by Divyanshu Pratap Singh to simplify PDF, image, and competitive exam document tasks.',
  keywords: [
    'about Gyanvatsala',
    'Divyanshu Pratap Singh',
    'gyanvatsala.in developer',
    'SSC UPSC NEET JEE photo resizer',
    'under 100KB PDF compressor',
    'online PDF utility tools',
  ],
  authors: [{ name: 'Divyanshu Pratap Singh', url: 'https://github.com/divyanshu5357' }],
  alternates: {
    canonical: 'https://www.gyanvatsala.in/about',
  },
  openGraph: {
    title: 'About Gyanvatsala — Developer & Mission',
    description:
      'Gyanvatsala (gyanvatsala.in) is designed, developed, and maintained by Divyanshu Pratap Singh for fast, privacy-first PDF, image, and exam portal tasks.',
    url: 'https://www.gyanvatsala.in/about',
    siteName: 'Gyanvatsala',
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
