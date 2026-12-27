import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ALL_PDF_TOOLS, getToolById } from '@/lib/toolRegistry';
import { PdfToolId } from '@/types/document';
import { buildToolPageMetadata, STANDALONE_TOOL_IDS } from '@/lib/seoData';
import { ToolSeoSection } from '@/components/seo/ToolSeoSection';
import ToolClientView from '@/app/pdf/[tool]/ToolClientView';

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_PDF_TOOLS.filter((t) => !STANDALONE_TOOL_IDS.has(t.id)).map((t) => ({
    tool: t.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tool: string }>;
}): Promise<Metadata> {
  const { tool } = await params;
  const toolDef = getToolById(tool as PdfToolId);
  if (!toolDef || STANDALONE_TOOL_IDS.has(toolDef.id)) {
    return {
      title: 'PDF Tool | Gyanvatsala',
      description: 'Privacy-first online PDF processing with zero server uploads.',
      robots: { index: false, follow: false },
    };
  }

  return buildToolPageMetadata(toolDef.id);
}

async function RootToolContent({ params }: { params: Promise<{ tool: string }> }) {
  const { tool } = await params;
  const toolDef = getToolById(tool as PdfToolId);
  if (!toolDef || STANDALONE_TOOL_IDS.has(toolDef.id)) {
    notFound();
  }

  return (
    <ToolClientView toolId={toolDef.id}>
      <ToolSeoSection profileId={toolDef.id} />
    </ToolClientView>
  );
}

export default function RootToolPage({
  params,
}: {
  params: Promise<{ tool: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0F172A]" />}>
      <RootToolContent params={params} />
    </Suspense>
  );
}
