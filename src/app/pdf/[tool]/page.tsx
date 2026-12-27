import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { ALL_PDF_TOOLS, getToolById } from '@/lib/toolRegistry';
import { PdfToolId } from '@/types/document';
import { buildToolPageMetadata, resolveCanonicalToolSlug, STANDALONE_TOOL_IDS } from '@/lib/seoData';
import { ToolSeoSection } from '@/components/seo/ToolSeoSection';
import ToolClientView from './ToolClientView';

export function generateStaticParams() {
  const ids = ALL_PDF_TOOLS.filter((t) => !STANDALONE_TOOL_IDS.has(t.id)).map((t) => t.id);
  return ids.map((tool) => ({ tool }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tool: string }>;
}): Promise<Metadata> {
  const { tool } = await params;
  const resolved = resolveCanonicalToolSlug(tool) || tool;
  const toolDef = getToolById(resolved as PdfToolId);
  if (!toolDef) {
    return {
      title: 'PDF Tool | Gyanvatsala',
      description: 'Privacy-first online PDF processing with zero server uploads.',
      robots: { index: false, follow: false },
    };
  }

  return buildToolPageMetadata(toolDef.id);
}

const STANDALONE_REDIRECTS: Record<string, string> = {
  'pdf-editor': '/tools/pdf-editor',
  'edit-pdf': '/tools/pdf-editor',
  'editor': '/tools/pdf-editor',
  'edit': '/tools/pdf-editor',
  'pdf-assembler': '/tools/pdf-assembler',
  'assembler': '/tools/pdf-assembler',
  'scan-studio': '/scan-studio',
  'scan': '/scan-studio',
  'look-scanned': '/scan-studio',
  'convert-image': '/image-converter',
  'resize-image': '/image-converter',
  'crop-image': '/image-converter',
  'image-converter': '/image-converter',
  'image-tools': '/image-tools',
  'compress-image': '/tools/image-size-reducer',
  'image-compressor': '/tools/image-size-reducer',
  'image-size-reducer': '/tools/image-size-reducer',
  'img-size-reducer': '/tools/image-size-reducer',
  'reduce-image-size': '/tools/image-size-reducer',
};

async function ToolContent({ params }: { params: Promise<{ tool: string }> }) {
  const { tool } = await params;
  const normalized = tool.trim().toLowerCase().replace(/_/g, '-');
  if (STANDALONE_REDIRECTS[normalized]) {
    permanentRedirect(STANDALONE_REDIRECTS[normalized]);
  }
  const canonical = resolveCanonicalToolSlug(tool);
  if (!canonical) {
    notFound();
  }
  if (STANDALONE_REDIRECTS[canonical]) {
    permanentRedirect(STANDALONE_REDIRECTS[canonical]);
  }
  if (canonical !== tool) {
    permanentRedirect(`/pdf/${canonical}`);
  }

  return (
    <ToolClientView toolId={canonical as PdfToolId}>
      <ToolSeoSection profileId={canonical} />
    </ToolClientView>
  );
}

export default function IndividualToolPage({
  params,
}: {
  params: Promise<{ tool: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0F172A]" />}>
      <ToolContent params={params} />
    </Suspense>
  );
}
