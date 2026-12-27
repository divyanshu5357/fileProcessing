import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Gyanvatsala — Built by Divyanshu Pratap Singh',
  description:
    'Learn about Gyanvatsala.in, created by Divyanshu Pratap Singh to provide fast, watermark-free PDF compression under 100KB, exam photo resizing (20KB–50KB), and private in-browser PDF tools.',
  keywords: [
    'about Gyanvatsala',
    'Divyanshu Pratap Singh',
    'gyanvatsala.in developer',
    'zero uploads file processing',
    'private document editor',
    'SSC UPSC photo resize tool India',
  ],
  authors: [{ name: 'Divyanshu Pratap Singh', url: 'https://github.com/divyanshu5357' }],
  alternates: {
    canonical: 'https://www.gyanvatsala.in/about',
  },
  openGraph: {
    title: 'About Gyanvatsala — Built by Divyanshu Pratap Singh',
    description:
      'Gyanvatsala.in is created and maintained by Divyanshu Pratap Singh (github.com/divyanshu5357) for private, watermark-free PDF and exam-image workflows.',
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
