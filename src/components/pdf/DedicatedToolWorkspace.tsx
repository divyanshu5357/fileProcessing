'use client';

import React, { useState, useCallback } from 'react';
import {
  ToolDefinition,
  UploadedFileItem,
  ConversionResultItem,
  PdfToolId,
} from '@/types/document';
import { ALL_PDF_TOOLS, getToolById } from '@/lib/toolRegistry';
import { getToolSeoProfile } from '@/lib/seoData';
import { DocumentUploader } from './DocumentUploader';
import { ToolSettingsPanels } from './ToolSettingsPanels';
import { ProcessingStatus } from './ProcessingStatus';
import { DownloadResults } from './DownloadResults';
import { Button } from '../ui/Button';
import {
  imagesToPdf,
  renderPdfPagesToImages,
  pdfToDocx,
  pdfToExcel,
  pdfToPptx,
  pdfToPdfA,
  mergePdfDocuments,
  splitPdfDocument,
  compressPdfDocument,
  rotatePdfPages,
  deletePdfPages,
  organizePdfPages,
  extractPdfImages,
  watermarkPdf,
  addPageNumbers,
  pdfToPlainText,
  signPdfDocument,
  cropPdfDocument,
  flattenPdfDocument,
  grayscalePdfDocument,
  protectPdfDocument,
  unlockPdfDocument,
  parsePageRangeString,
} from '@/lib/pdfEngine';
import { PDFDocument } from 'pdf-lib';
import { docxToPdf, excelToPdf, pptxToPdf, htmlToPdf } from '@/lib/documentEngine';
import { compressImage } from '@/lib/imageProcessing';
import { normalizeImageCompressSettings } from '../images/ImageCompressControls';
import { createZip, downloadBlob } from '@/lib/utils';
import { useGuestProductQuota } from '@/hooks/useGuestProductQuota';
import { GuestQuotaBanner } from '@/components/common/GuestQuotaBanner';
import {
  ArrowLeft,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  FileCheck,
  Eye,
} from 'lucide-react';
import { PdfEditorWorkspace } from '../editor/PdfEditorWorkspace';
import { PdfAssemblerWorkspace } from '../assembler/PdfAssemblerWorkspace';
import { PdfPreviewer } from '../common/PdfPreviewer';
import { fileTransferService } from '@/lib/fileTransferService';

interface DedicatedToolWorkspaceProps {
  toolId: PdfToolId;
  seoProfileId?: string;
  onBack: () => void;
  onSelectOtherTool?: (toolId: PdfToolId) => void;
}

export function DedicatedToolWorkspace({
  toolId,
  seoProfileId,
  onBack,
  onSelectOtherTool,
}: DedicatedToolWorkspaceProps) {
  if (toolId === 'pdf-editor') {
    return <PdfEditorWorkspace onBackToTools={onBack} />;
  }

  if (toolId === 'pdf-assembler') {
    return <PdfAssemblerWorkspace onBackToTools={onBack} />;
  }

  return (
    <StandardPdfToolWorkspace
      key={toolId}
      toolId={toolId}
      seoProfileId={seoProfileId}
      onBack={onBack}
      onSelectOtherTool={onSelectOtherTool}
    />
  );
}

function StandardPdfToolWorkspace({
  toolId,
  seoProfileId,
  onBack,
}: DedicatedToolWorkspaceProps) {
  const tool = getToolById(toolId) || ALL_PDF_TOOLS[0];
  const seoProfile = getToolSeoProfile(seoProfileId || tool.id);
  const quota = useGuestProductQuota(tool.id);

  // Files in workspace
  const [files, setFiles] = useState<UploadedFileItem[]>([]);
  const [results, setResults] = useState<ConversionResultItem[]>([]);
  const [previewFileIndex, setPreviewFileIndex] = useState<number>(0);

  // Processing state
  const [isProcessing, setIsProcessing] = useState(false);
  const [progressPercent, setProgressPercent] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Extra result data
  const [validationReport, setValidationReport] = useState<any | null>(null);
  const [excelPreviewRows, setExcelPreviewRows] = useState<(string | number)[][]>([]);

  // Default settings based on tool
  const getDefaultSettingsForTool = (currentToolId: PdfToolId): Record<string, any> => {
    const baseSettings: Record<string, any> = {
      pageSize: 'a4',
      orientation: 'auto',
      margin: 'normal',
      imageFit: 'fit',
      combineIntoOne: true,
      quality: 90,
      dpi: 150,
      format: 'image/jpeg',
      pageRange: 'all',
      customPages: '',
      conformance: 'pdfa-1b',
      text: 'CONFIDENTIAL',
      opacity: 0.3,
      fontSize: 48,
      rotation: 45,
      position: 'center',
      splitMode: 'all-pages',
      pageRanges: '',
      rotationAngle: 90,
      applyTo: 'all',
      compressionLevel: seoProfileId?.startsWith('compress-pdf-under-') ? 'extreme' : 'recommended',
      showGridLines: true,
      fitToPage: true,
      slideAspect: '16:9',
      includeSlideNumbers: true,
      sourceType: 'file',
      pastedHtml: '',
      startNumber: 1,
      ocrFallback: true,
      ocrMode: 'auto',
    };

    if (currentToolId === 'page-numbers') {
      return {
        ...baseSettings,
        format: 'page-x-of-y',
        position: 'bottom-center',
        fontSize: 10,
        startNumber: 1,
        margin: 25,
      };
    }

    if (currentToolId === 'watermark-pdf') {
      return {
        ...baseSettings,
        text: 'CONFIDENTIAL',
        position: 'center',
        fontSize: 48,
        opacity: 0.3,
        rotation: 45,
      };
    }

    if (currentToolId === 'pdf-to-jpg') {
      return {
        ...baseSettings,
        format: 'image/jpeg',
        dpi: 150,
        quality: 90,
        pageRange: 'all',
      };
    }

    if (currentToolId === 'sign-pdf') {
      return {
        ...baseSettings,
        signatureText: 'John Doe',
        signerTitle: '',
        includeDate: true,
        position: 'bottom-right',
        pageSelection: 'last',
        color: '#1e3a8a',
        fontSize: 24,
      };
    }

    if (currentToolId === 'crop-pdf') {
      return {
        ...baseSettings,
        marginTop: 20,
        marginRight: 20,
        marginBottom: 20,
        marginLeft: 20,
        unit: 'pt',
        pageRange: '',
      };
    }

    if (currentToolId === 'flatten-pdf') {
      return {
        ...baseSettings,
        flattenForms: true,
        stripAnnotations: true,
        cleanMetadata: true,
      };
    }

    if (currentToolId === 'grayscale-pdf') {
      return {
        ...baseSettings,
        dpi: quota.memoryProfile.tier === 'guest' ? 100 : 150,
        contrastBoost: 1.05,
        quality: 85,
      };
    }

    if (currentToolId === 'compress-image') {
      return {
        ...baseSettings,
        ...normalizeImageCompressSettings({}),
      };
    }

    if (currentToolId === 'delete-pdf-pages') {
      return {
        ...baseSettings,
        pagesToDeleteText: '1',
      };
    }

    if (currentToolId === 'organize-pdf') {
      return {
        ...baseSettings,
        reverseOrder: true,
        pageOrderText: '',
      };
    }

    if (currentToolId === 'protect-pdf') {
      return {
        ...baseSettings,
        userPassword: '',
        ownerPassword: '',
        allowPrinting: true,
        allowCopying: false,
      };
    }

    if (currentToolId === 'unlock-pdf') {
      return {
        ...baseSettings,
        unlockPassword: '',
      };
    }

    return baseSettings;
  };

  const [settings, setSettings] = useState<any>(() => getDefaultSettingsForTool(tool.id));

  // Reset settings whenever active tool changes
  React.useEffect(() => {
    setSettings(getDefaultSettingsForTool(tool.id));
    setResults([]);
    setErrorMessage(null);
    setStatusMessage('');
    setProgressPercent(0);
  }, [tool.id]);

  // Automatically load any pending file passed from the main Workspace
  React.useEffect(() => {
    const pending = fileTransferService.consumePendingFile();
    if (pending && pending.file) {
      const pendingItem: UploadedFileItem = {
        id: `${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
        file: pending.file,
        name: pending.file.name,
        size: pending.file.size,
        type: pending.file.type || 'application/octet-stream',
        rotation: 0,
      };
      setFiles([pendingItem]);
    }
  }, []);

  const handleAddFiles = (newFiles: File[]) => {
    const maxBytes = quota.memoryProfile.maxFileSizeMb * 1024 * 1024;
    const validFiles: File[] = [];
    for (const file of newFiles) {
      if (file.size > maxBytes) {
        setErrorMessage(
          `"${file.name}" exceeds the ${quota.memoryProfile.maxFileSizeMb} MB standard file limit. Upgrade to Premium for files up to 100 MB.`
        );
        continue;
      }
      validFiles.push(file);
    }

    const availableSlots = Math.max(0, quota.memoryProfile.maxBatchFiles - files.length);
    if (validFiles.length > availableSlots) {
      setErrorMessage(
        `Up to ${quota.memoryProfile.maxBatchFiles} files can be processed per batch.`
      );
    }

    const accepted = validFiles.slice(0, availableSlots);
    if (accepted.length === 0) return;

    const items: UploadedFileItem[] = accepted.map((file) => ({
      id: `${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      file,
      name: file.name,
      size: file.size,
      type: file.type || 'application/octet-stream',
      rotation: 0,
    }));
    setFiles((prev) => [...prev, ...items]);
    setErrorMessage(null);
  };

  const handleRemoveFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const handleClearFiles = () => {
    results.forEach((r) => URL.revokeObjectURL(r.url));
    setFiles([]);
    setResults([]);
    setErrorMessage(null);
  };

  React.useEffect(() => {
    return () => {
      results.forEach((r) => URL.revokeObjectURL(r.url));
    };
  }, [results]);

  const handleRotateFile = (id: string) => {
    setFiles((prev) =>
      prev.map((f) => (f.id === id ? { ...f, rotation: ((f.rotation || 0) + 90) % 360 } : f))
    );
  };

  const handleMoveFile = (id: string, direction: 'up' | 'down') => {
    const idx = files.findIndex((f) => f.id === id);
    if (idx === -1) return;
    const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= files.length) return;

    const copy = [...files];
    const temp = copy[idx];
    copy[idx] = copy[targetIdx];
    copy[targetIdx] = temp;
    setFiles(copy);
  };

  // MAIN CONVERSION HANDLER
  const handleExecuteConversion = async () => {
    if (files.length === 0 && !(tool.id === 'html-to-pdf' && settings.sourceType === 'html' && settings.pastedHtml)) {
      setErrorMessage('Please select or upload at least one file to convert.');
      return;
    }

    results.forEach((r) => URL.revokeObjectURL(r.url));
    setIsProcessing(true);
    setProgressPercent(10);
    setStatusMessage('Initializing conversion engine...');
    setErrorMessage(null);
    setValidationReport(null);
    setExcelPreviewRows([]);

    try {
      const generatedResults: ConversionResultItem[] = [];

      // 1. JPG TO PDF
      if (tool.id === 'jpg-to-pdf') {
        setStatusMessage('Embedding images into PDF pages...');
        setProgressPercent(40);

        const pdfBlob = await imagesToPdf(
          files.map((f) => ({ blob: f.file, name: f.name, rotation: f.rotation })),
          settings
        );

        const url = URL.createObjectURL(pdfBlob);
        generatedResults.push({
          id: `res_${Date.now()}`,
          name: files.length > 1 ? `converted_images.pdf` : `${files[0].name.replace(/\.[^/.]+$/, '')}.pdf`,
          originalName: files[0].name,
          blob: pdfBlob,
          url,
          size: pdfBlob.size,
          format: 'application/pdf',
          pageCount: files.length,
        });
      }

      // 2. WORD TO PDF
      else if (tool.id === 'word-to-pdf') {
        for (let i = 0; i < files.length; i++) {
          const fileItem = files[i];
          const pdfBlob = await docxToPdf(fileItem.file, settings, (p, msg) => {
            setProgressPercent(Math.round(20 + (p * 0.7)));
            setStatusMessage(`[${fileItem.name}] ${msg}`);
          });

          const url = URL.createObjectURL(pdfBlob);
          generatedResults.push({
            id: `res_${Date.now()}_${i}`,
            name: `${fileItem.name.replace(/\.[^/.]+$/, '')}.pdf`,
            originalName: fileItem.name,
            blob: pdfBlob,
            url,
            size: pdfBlob.size,
            format: 'application/pdf',
          });
        }
      }

      // 3. EXCEL TO PDF
      else if (tool.id === 'excel-to-pdf') {
        for (let i = 0; i < files.length; i++) {
          const fileItem = files[i];
          const pdfBlob = await excelToPdf(fileItem.file, settings, (p, msg) => {
            setProgressPercent(Math.round(20 + (p * 0.7)));
            setStatusMessage(`[${fileItem.name}] ${msg}`);
          });

          const url = URL.createObjectURL(pdfBlob);
          generatedResults.push({
            id: `res_${Date.now()}_${i}`,
            name: `${fileItem.name.replace(/\.[^/.]+$/, '')}.pdf`,
            originalName: fileItem.name,
            blob: pdfBlob,
            url,
            size: pdfBlob.size,
            format: 'application/pdf',
          });
        }
      }

      // 4. POWERPOINT TO PDF
      else if (tool.id === 'powerpoint-to-pdf') {
        for (let i = 0; i < files.length; i++) {
          const fileItem = files[i];
          const pdfBlob = await pptxToPdf(fileItem.file, settings, (p, msg) => {
            setProgressPercent(Math.round(20 + (p * 0.7)));
            setStatusMessage(`[${fileItem.name}] ${msg}`);
          });

          const url = URL.createObjectURL(pdfBlob);
          generatedResults.push({
            id: `res_${Date.now()}_${i}`,
            name: `${fileItem.name.replace(/\.[^/.]+$/, '')}.pdf`,
            originalName: fileItem.name,
            blob: pdfBlob,
            url,
            size: pdfBlob.size,
            format: 'application/pdf',
          });
        }
      }

      // 5. HTML TO PDF
      else if (tool.id === 'html-to-pdf') {
        const source = settings.sourceType === 'html' ? settings.pastedHtml : files[0].file;
        const pdfBlob = await htmlToPdf(source, settings, (p, msg) => {
          setProgressPercent(p);
          setStatusMessage(msg);
        });

        const url = URL.createObjectURL(pdfBlob);
        generatedResults.push({
          id: `res_${Date.now()}`,
          name: files[0] ? `${files[0].name.replace(/\.[^/.]+$/, '')}.pdf` : 'html_document.pdf',
          originalName: files[0] ? files[0].name : 'pasted_html.html',
          blob: pdfBlob,
          url,
          size: pdfBlob.size,
          format: 'application/pdf',
        });
      }

      // 6. PDF TO JPG / PNG
      else if (tool.id === 'pdf-to-jpg') {
        for (let fIdx = 0; fIdx < files.length; fIdx++) {
          const fileItem = files[fIdx];
          const pageImages = await renderPdfPagesToImages(
            fileItem.file,
            settings,
            (curr, tot) => {
              setProgressPercent(Math.round((curr / tot) * 90));
              setStatusMessage(`Rendering page ${curr} of ${tot}...`);
            }
          );

          const ext = settings.format === 'image/png' ? 'png' : 'jpg';
          pageImages.forEach((img) => {
            const url = URL.createObjectURL(img.blob);
            generatedResults.push({
              id: `res_${Date.now()}_${img.pageNumber}`,
              name: `${fileItem.name.replace(/\.[^/.]+$/, '')}_page_${img.pageNumber}.${ext}`,
              originalName: fileItem.name,
              blob: img.blob,
              url,
              size: img.blob.size,
              format: settings.format,
              pageCount: 1,
            });
          });
        }
      }

      // 7. PDF TO WORD (DOCX)
      else if (tool.id === 'pdf-to-word') {
        for (let i = 0; i < files.length; i++) {
          const fileItem = files[i];
          const { blob, isScanned, wordCount, pageCount } = await pdfToDocx(
            fileItem.file,
            settings,
            (p, msg) => {
              setProgressPercent(p);
              setStatusMessage(`[${fileItem.name}] ${msg}`);
            }
          );

          const url = URL.createObjectURL(blob);
          generatedResults.push({
            id: `res_${Date.now()}_${i}`,
            name: `${fileItem.name.replace(/\.[^/.]+$/, '')}.docx`,
            originalName: fileItem.name,
            blob,
            url,
            size: blob.size,
            format: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            pageCount,
            details: { isScanned, wordCount },
          });
        }
      }

      // 8. PDF TO EXCEL (XLSX)
      else if (tool.id === 'pdf-to-excel') {
        for (let i = 0; i < files.length; i++) {
          const fileItem = files[i];
          const { blob, tableRows, sheetCount } = await pdfToExcel(
            fileItem.file,
            settings,
            (p, msg) => {
              setProgressPercent(p);
              setStatusMessage(`[${fileItem.name}] ${msg}`);
            }
          );

          setExcelPreviewRows(tableRows);
          const url = URL.createObjectURL(blob);
          generatedResults.push({
            id: `res_${Date.now()}_${i}`,
            name: `${fileItem.name.replace(/\.[^/.]+$/, '')}.xlsx`,
            originalName: fileItem.name,
            blob,
            url,
            size: blob.size,
            format: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            pageCount: sheetCount,
          });
        }
      }

      // 9. PDF TO POWERPOINT (PPTX)
      else if (tool.id === 'pdf-to-powerpoint') {
        for (let i = 0; i < files.length; i++) {
          const fileItem = files[i];
          const pptxBlob = await pdfToPptx(fileItem.file, settings, (p, msg) => {
            setProgressPercent(p);
            setStatusMessage(`[${fileItem.name}] ${msg}`);
          });

          const url = URL.createObjectURL(pptxBlob);
          generatedResults.push({
            id: `res_${Date.now()}_${i}`,
            name: `${fileItem.name.replace(/\.[^/.]+$/, '')}.pptx`,
            originalName: fileItem.name,
            blob: pptxBlob,
            url,
            size: pptxBlob.size,
            format: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
          });
        }
      }

      // 10. PDF TO PDF/A
      else if (tool.id === 'pdf-to-pdfa') {
        for (let i = 0; i < files.length; i++) {
          const fileItem = files[i];
          setStatusMessage(`Applying ISO 19005 archival standards to ${fileItem.name}...`);
          setProgressPercent(60);

          const { blob, validationReport } = await pdfToPdfA(fileItem.file, settings);
          setValidationReport(validationReport);

          const url = URL.createObjectURL(blob);
          generatedResults.push({
            id: `res_${Date.now()}_${i}`,
            name: `${fileItem.name.replace(/\.[^/.]+$/, '')}_pdfa.pdf`,
            originalName: fileItem.name,
            blob,
            url,
            size: blob.size,
            format: 'application/pdf',
          });
        }
      }

      // 11. MERGE PDF
      else if (tool.id === 'merge-pdf') {
        const mergedBlob = await mergePdfDocuments(
          files.map((f) => ({ blob: f.file, name: f.name })),
          (p, msg) => {
            setProgressPercent(p);
            setStatusMessage(msg);
          }
        );

        const url = URL.createObjectURL(mergedBlob);
        generatedResults.push({
          id: `res_${Date.now()}`,
          name: 'merged_document.pdf',
          originalName: files.map((f) => f.name).join(', '),
          blob: mergedBlob,
          url,
          size: mergedBlob.size,
          format: 'application/pdf',
        });
      }

      // 12. SPLIT PDF
      else if (tool.id === 'split-pdf') {
        for (const fileItem of files) {
          const splitSettings = {
            splitMode: settings.splitMode || 'all-pages',
            pageRanges: settings.pageRanges || '',
            everyN: Number(settings.everyN) || 1,
          };
          const splitResults = await splitPdfDocument(fileItem.file, splitSettings, (p, msg) => {
            setProgressPercent(p);
            setStatusMessage(msg);
          });

          splitResults.forEach((sr, idx) => {
            const url = URL.createObjectURL(sr.blob);
            generatedResults.push({
              id: `res_${Date.now()}_${idx}`,
              name: `${fileItem.name.replace(/\.[^/.]+$/, '')}_${sr.filename}`,
              originalName: fileItem.name,
              blob: sr.blob,
              url,
              size: sr.blob.size,
              format: 'application/pdf',
            });
          });
        }
      }

      // 13. COMPRESS PDF
      else if (tool.id === 'compress-pdf') {
        for (let i = 0; i < files.length; i++) {
          const fileItem = files[i];
          setStatusMessage(`Compressing stream objects for ${fileItem.name}...`);
          setProgressPercent(60);

          const { blob } = await compressPdfDocument(fileItem.file, settings);
          const url = URL.createObjectURL(blob);

          generatedResults.push({
            id: `res_${Date.now()}_${i}`,
            name: `${fileItem.name.replace(/\.[^/.]+$/, '')}_compressed.pdf`,
            originalName: fileItem.name,
            blob,
            url,
            size: blob.size,
            format: 'application/pdf',
          });
        }
      }

      // 14. ROTATE PDF
      else if (tool.id === 'rotate-pdf') {
        for (let i = 0; i < files.length; i++) {
          const fileItem = files[i];
          setStatusMessage(`Rotating pages of ${fileItem.name}...`);
          setProgressPercent(70);

          const rotateSettings = {
            rotationAngle: Number(settings.rotationAngle) || 90,
            applyTo: settings.applyTo || 'all',
            customPages: settings.customPages || '',
          };
          const rotatedBlob = await rotatePdfPages(fileItem.file, rotateSettings as any);
          const url = URL.createObjectURL(rotatedBlob);

          generatedResults.push({
            id: `res_${Date.now()}_${i}`,
            name: `${fileItem.name.replace(/\.[^/.]+$/, '')}_rotated.pdf`,
            originalName: fileItem.name,
            blob: rotatedBlob,
            url,
            size: rotatedBlob.size,
            format: 'application/pdf',
          });
        }
      }

      // 15. DELETE PDF PAGES
      else if (tool.id === 'delete-pdf-pages') {
        for (let i = 0; i < files.length; i++) {
          const fileItem = files[i];
          const srcDoc = await PDFDocument.load(await fileItem.file.arrayBuffer(), {
            ignoreEncryption: true,
          });
          const totalPages = srcDoc.getPageCount();
          const textInput = String(settings.pagesToDeleteText || '').trim();
          const pagesToDelete = textInput
            ? parsePageRangeString(textInput, totalPages)
            : (Array.isArray(settings.pagesToDelete) ? settings.pagesToDelete : [1])
                .map((p: any) => Number(p))
                .filter((p: number) => !isNaN(p) && p >= 1 && p <= totalPages);
          const newBlob = await deletePdfPages(
            fileItem.file,
            pagesToDelete.length > 0 ? pagesToDelete : [1]
          );
          const url = URL.createObjectURL(newBlob);

          generatedResults.push({
            id: `res_${Date.now()}_${i}`,
            name: `${fileItem.name.replace(/\.[^/.]+$/, '')}_pages_removed.pdf`,
            originalName: fileItem.name,
            blob: newBlob,
            url,
            size: newBlob.size,
            format: 'application/pdf',
          });
        }
      }

      // 15.5 ORGANIZE PDF PAGES
      else if (tool.id === 'organize-pdf') {
        for (let i = 0; i < files.length; i++) {
          const fileItem = files[i];
          setStatusMessage(`Reordering pages in ${fileItem.name}...`);
          const srcDoc = await PDFDocument.load(await fileItem.file.arrayBuffer(), {
            ignoreEncryption: true,
          });
          const totalPages = srcDoc.getPageCount();
          let newOrder: number[];
          const customOrder = String(settings.pageOrderText || '').trim();
          if (!settings.reverseOrder && customOrder) {
            newOrder = parsePageRangeString(customOrder, totalPages);
            if (newOrder.length === 0) {
              throw new Error(`Invalid page order. Enter page numbers between 1 and ${totalPages}.`);
            }
          } else {
            newOrder = Array.from({ length: totalPages }, (_, idx) => totalPages - idx);
          }

          const organizedBlob = await organizePdfPages(fileItem.file, newOrder);
          const url = URL.createObjectURL(organizedBlob);
          generatedResults.push({
            id: `res_${Date.now()}_${i}`,
            name: `${fileItem.name.replace(/\.[^/.]+$/, '')}_organized.pdf`,
            originalName: fileItem.name,
            blob: organizedBlob,
            url,
            size: organizedBlob.size,
            format: 'application/pdf',
          });
        }
      }

      // 15.6 PROTECT PDF WITH PASSWORD
      else if (tool.id === 'protect-pdf') {
        const userPw = String(settings.userPassword || '');
        if (!userPw.trim()) {
          throw new Error('Please enter a Document Open Password in Conversion Settings.');
        }
        for (let i = 0; i < files.length; i++) {
          const fileItem = files[i];
          setStatusMessage(`Encrypting ${fileItem.name} with 128-bit password protection...`);
          setProgressPercent(Math.round(((i + 0.4) / files.length) * 100));
          const protectedBlob = await protectPdfDocument(fileItem.file, {
            userPassword: userPw,
            ownerPassword: String(settings.ownerPassword || ''),
            allowPrinting: settings.allowPrinting !== false,
            allowCopying: Boolean(settings.allowCopying),
          });
          const url = URL.createObjectURL(protectedBlob);
          generatedResults.push({
            id: `res_${Date.now()}_${i}`,
            name: `${fileItem.name.replace(/\.[^/.]+$/, '')}_protected.pdf`,
            originalName: fileItem.name,
            blob: protectedBlob,
            url,
            size: protectedBlob.size,
            format: 'application/pdf',
          });
        }
      }

      // 15.7 UNLOCK PDF
      else if (tool.id === 'unlock-pdf') {
        const unlockPw = String(settings.unlockPassword || '');
        for (let i = 0; i < files.length; i++) {
          const fileItem = files[i];
          setStatusMessage(`Unlocking ${fileItem.name}...`);
          const unlockedBlob = await unlockPdfDocument(
            fileItem.file,
            unlockPw,
            (pct) => setProgressPercent(pct)
          );
          const url = URL.createObjectURL(unlockedBlob);
          generatedResults.push({
            id: `res_${Date.now()}_${i}`,
            name: `${fileItem.name.replace(/\.[^/.]+$/, '')}_unlocked.pdf`,
            originalName: fileItem.name,
            blob: unlockedBlob,
            url,
            size: unlockedBlob.size,
            format: 'application/pdf',
          });
        }
      }

      // 16. EXTRACT IMAGES FROM PDF
      else if (tool.id === 'extract-images') {
        for (const fileItem of files) {
          const imgs = await extractPdfImages(fileItem.file, (p, msg) => {
            setProgressPercent(p);
            setStatusMessage(msg);
          });

          imgs.forEach((im, idx) => {
            const url = URL.createObjectURL(im.blob);
            generatedResults.push({
              id: `res_${Date.now()}_${idx}`,
              name: `${fileItem.name.replace(/\.[^/.]+$/, '')}_${im.filename}`,
              originalName: fileItem.name,
              blob: im.blob,
              url,
              size: im.blob.size,
              format: 'image/png',
            });
          });
        }
      }

      // 17. WATERMARK PDF
      else if (tool.id === 'watermark-pdf') {
        for (let i = 0; i < files.length; i++) {
          const fileItem = files[i];
          setStatusMessage(`Stamping watermark on ${fileItem.name}...`);
          setProgressPercent(70);

          const watermarkSettings = {
            type: 'text' as const,
            text: settings.text || 'CONFIDENTIAL',
            fontSize: Number(settings.fontSize) >= 12 ? Number(settings.fontSize) : 48,
            opacity: typeof settings.opacity === 'number' && !isNaN(settings.opacity) ? settings.opacity : 0.3,
            rotation: typeof settings.rotation === 'number' && !isNaN(settings.rotation) ? settings.rotation : (settings.position === 'center' ? 45 : 0),
            color: settings.color || '#dc2626',
            position: settings.position || 'center',
          };

          const watermarkedBlob = await watermarkPdf(fileItem.file, watermarkSettings);
          const url = URL.createObjectURL(watermarkedBlob);

          generatedResults.push({
            id: `res_${Date.now()}_${i}`,
            name: `${fileItem.name.replace(/\.[^/.]+$/, '')}_watermarked.pdf`,
            originalName: fileItem.name,
            blob: watermarkedBlob,
            url,
            size: watermarkedBlob.size,
            format: 'application/pdf',
          });
        }
      }

      // 18. PAGE NUMBERS
      else if (tool.id === 'page-numbers') {
        for (let i = 0; i < files.length; i++) {
          const fileItem = files[i];
          setStatusMessage(`Adding page numbers to ${fileItem.name}...`);
          setProgressPercent(70);

          const pageNumberSettings = {
            format: (settings.format && ['page-x-of-y', 'page-x', 'x-of-y', 'x'].includes(settings.format))
              ? settings.format
              : 'page-x-of-y',
            position: (settings.position && settings.position !== 'center') ? settings.position : 'bottom-center',
            fontSize: Number(settings.fontSize) >= 6 && Number(settings.fontSize) <= 36 ? Number(settings.fontSize) : 10,
            startNumber: Number(settings.startNumber) >= 0 ? Math.floor(Number(settings.startNumber)) : 1,
            margin: typeof settings.margin === 'number' && !isNaN(settings.margin)
              ? settings.margin
              : (settings.margin === 'small' ? 15 : (settings.margin === 'wide' ? 40 : 25)),
          };

          const numberedBlob = await addPageNumbers(fileItem.file, pageNumberSettings);
          const url = URL.createObjectURL(numberedBlob);

          generatedResults.push({
            id: `res_${Date.now()}_${i}`,
            name: `${fileItem.name.replace(/\.[^/.]+$/, '')}_numbered.pdf`,
            originalName: fileItem.name,
            blob: numberedBlob,
            url,
            size: numberedBlob.size,
            format: 'application/pdf',
          });
        }
      }

      // 19. PDF TO TEXT
      else if (tool.id === 'pdf-to-text') {
        for (let i = 0; i < files.length; i++) {
          const fileItem = files[i];
          setStatusMessage(`Extracting plaintext from ${fileItem.name}...`);
          setProgressPercent(70);

          const { blob } = await pdfToPlainText(fileItem.file, settings);
          const url = URL.createObjectURL(blob);

          generatedResults.push({
            id: `res_${Date.now()}_${i}`,
            name: `${fileItem.name.replace(/\.[^/.]+$/, '')}.txt`,
            originalName: fileItem.name,
            blob,
            url,
            size: blob.size,
            format: 'text/plain',
          });
        }
      }

      // 20. SIGN PDF
      else if (tool.id === 'sign-pdf') {
        for (let i = 0; i < files.length; i++) {
          const fileItem = files[i];
          setStatusMessage(`Signing ${fileItem.name}...`);
          setProgressPercent(Math.round(((i + 1) / files.length) * 85));

          const signedBlob = await signPdfDocument(fileItem.file, settings as any);
          const url = URL.createObjectURL(signedBlob);

          generatedResults.push({
            id: `res_${Date.now()}_${i}`,
            name: `${fileItem.name.replace(/\.[^/.]+$/, '')}_signed.pdf`,
            originalName: fileItem.name,
            blob: signedBlob,
            url,
            size: signedBlob.size,
            format: 'application/pdf',
          });
        }
      }

      // 21. CROP PDF MARGINS
      else if (tool.id === 'crop-pdf') {
        for (let i = 0; i < files.length; i++) {
          const fileItem = files[i];
          setStatusMessage(`Cropping margins of ${fileItem.name}...`);
          setProgressPercent(Math.round(((i + 1) / files.length) * 85));

          const croppedBlob = await cropPdfDocument(fileItem.file, settings as any);
          const url = URL.createObjectURL(croppedBlob);

          generatedResults.push({
            id: `res_${Date.now()}_${i}`,
            name: `${fileItem.name.replace(/\.[^/.]+$/, '')}_cropped.pdf`,
            originalName: fileItem.name,
            blob: croppedBlob,
            url,
            size: croppedBlob.size,
            format: 'application/pdf',
          });
        }
      }

      // 22. FLATTEN PDF
      else if (tool.id === 'flatten-pdf') {
        for (let i = 0; i < files.length; i++) {
          const fileItem = files[i];
          setStatusMessage(`Flattening layers in ${fileItem.name}...`);
          setProgressPercent(Math.round(((i + 1) / files.length) * 85));

          const flatBlob = await flattenPdfDocument(fileItem.file, settings as any);
          const url = URL.createObjectURL(flatBlob);

          generatedResults.push({
            id: `res_${Date.now()}_${i}`,
            name: `${fileItem.name.replace(/\.[^/.]+$/, '')}_flattened.pdf`,
            originalName: fileItem.name,
            blob: flatBlob,
            url,
            size: flatBlob.size,
            format: 'application/pdf',
          });
        }
      }

      // 23. GRAYSCALE PDF
      else if (tool.id === 'grayscale-pdf') {
        for (let i = 0; i < files.length; i++) {
          const fileItem = files[i];
          setStatusMessage(`Converting ${fileItem.name} to grayscale...`);
          const grayBlob = await grayscalePdfDocument(
            fileItem.file,
            settings as any,
            (pct) => setProgressPercent(pct)
          );
          const url = URL.createObjectURL(grayBlob);

          generatedResults.push({
            id: `res_${Date.now()}_${i}`,
            name: `${fileItem.name.replace(/\.[^/.]+$/, '')}_grayscale.pdf`,
            originalName: fileItem.name,
            blob: grayBlob,
            url,
            size: grayBlob.size,
            format: 'application/pdf',
          });
        }
      }

      // 24. IMAGE SIZE REDUCER (DESIRED KB/MB OR STANDALONE PERCENTAGE)
      else if (tool.id === 'compress-image') {
        const normalized = normalizeImageCompressSettings(settings);
        for (let i = 0; i < files.length; i++) {
          const fileItem = files[i];
          setStatusMessage(
            normalized.compressionMode === 'percentage'
              ? `Compressing ${fileItem.name} at ${normalized.percentage}%...`
              : `Reducing ${fileItem.name} to ~${normalized.desiredSizeValue} ${normalized.desiredSizeUnit}...`
          );
          setProgressPercent(Math.round(((i + 0.3) / files.length) * 100));

          const compRes = await compressImage(fileItem.file, normalized);
          const url = URL.createObjectURL(compRes.blob);
          const chosenType =
            normalized.format === 'original' ? fileItem.file.type : normalized.format;
          const outExt = chosenType.includes('webp')
            ? 'webp'
            : chosenType.includes('png')
              ? 'png'
              : 'jpg';
          const outMime = chosenType.includes('webp')
            ? 'image/webp'
            : chosenType.includes('png')
              ? 'image/png'
              : 'image/jpeg';

          generatedResults.push({
            id: `res_${Date.now()}_${i}`,
            name: `${fileItem.name.replace(/\.[^/.]+$/, '')}_reduced.${outExt}`,
            originalName: fileItem.name,
            blob: compRes.blob,
            url,
            size: compRes.size,
            format: outMime,
          });
          setProgressPercent(Math.round(((i + 1) / files.length) * 100));
        }
      }

      // Default fallback
      else {
        // Generic fallback
        if (files[0]) {
          const url = URL.createObjectURL(files[0].file);
          generatedResults.push({
            id: `res_${Date.now()}`,
            name: `converted_${files[0].name}`,
            originalName: files[0].name,
            blob: files[0].file,
            url,
            size: files[0].size,
            format: files[0].type,
          });
        }
      }

      setProgressPercent(100);
      setStatusMessage('Conversion completed successfully!');
      setResults(generatedResults);
    } catch (err: any) {
      console.error('Conversion execution error:', err);
      setErrorMessage(err.message || 'An unexpected error occurred during document conversion.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownloadZip = async () => {
    if (results.length === 0) return;
    const items = results.map((r) => ({ name: r.name, blob: r.blob }));
    const zipBlob = await createZip(items);
    downloadBlob(zipBlob, `${tool.id}_results_${Date.now()}.zip`);
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8 flex flex-col gap-8">
      {/* Breadcrumb & Navigation */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-bold text-[#2563EB] dark:text-[#60A5FA] hover:underline cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to All Tools
        </button>

        <div className="flex items-center gap-2 text-xs text-[#475569] dark:text-[#CBD5E1]">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
          <span className="font-semibold text-emerald-800 dark:text-emerald-300">
            100% In-Browser • 0 Server Uploads
          </span>
        </div>
      </div>

      <GuestQuotaBanner quota={quota} productName={tool.name} />

      {/* Tool Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 bg-white dark:bg-[#111827] border border-[#CBD5E1] dark:border-[#334155] rounded-2xl shadow-xs transition-colors">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 flex items-center justify-center text-[#2563EB] dark:text-[#60A5FA] shrink-0 shadow-xs">
            <Sparkles className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] dark:text-[#F8FAFC] tracking-tight">
                {seoProfile.h1}
              </h1>
              {tool.badge && (
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-[#2563EB] dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                  {tool.badge}
                </span>
              )}
            </div>
            <p className="text-xs sm:text-sm text-[#334155] dark:text-[#CBD5E1] mt-1 font-normal">
              {tool.shortDesc}
            </p>
          </div>
        </div>

        {/* Action Trigger Button if files loaded and not converted yet */}
        {results.length === 0 && (
          <Button
            variant="primary"
            size="lg"
            isLoading={isProcessing}
            disabled={files.length === 0 && !(tool.id === 'html-to-pdf' && settings.sourceType === 'html')}
            onClick={handleExecuteConversion}
            className="font-bold shadow-md shrink-0 gap-2"
          >
            <span>Convert Now</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        )}
      </div>

      {/* If conversion results already generated: Display Results */}
      {results.length > 0 ? (
        <DownloadResults
          results={results}
          productId={tool.id}
          sourceTotalBytes={files.reduce((sum, f) => sum + (f.size || 0), 0)}
          onReset={() => {
            setResults([]);
            setValidationReport(null);
            setExcelPreviewRows([]);
          }}
          onDownloadZip={handleDownloadZip}
          validationReport={validationReport}
          excelPreviewRows={excelPreviewRows}
        />
      ) : (
        /* Workspace Form: Upload + Settings + Processing */
        <div className="flex flex-col gap-6">
          {/* 1. Upload Section */}
          <DocumentUploader
            files={files}
            onAddFiles={handleAddFiles}
            onRemoveFile={handleRemoveFile}
            onClearFiles={handleClearFiles}
            onRotateFile={handleRotateFile}
            onMoveFile={handleMoveFile}
            accept={tool.accept}
            multiple={true}
            toolName={tool.name}
            allowRotation={tool.id === 'jpg-to-pdf'}
            allowReorder={tool.id === 'jpg-to-pdf' || tool.id === 'merge-pdf'}
          />

          {/* Live Document Preview Before Conversion */}
          {files.length > 0 &&
            (files[previewFileIndex]?.file.type === 'application/pdf' ||
              files[previewFileIndex]?.name.toLowerCase().endsWith('.pdf')) && (
              <div className="flex flex-col gap-2 p-5 bg-white dark:bg-[#111827] border border-[#CBD5E1] dark:border-[#334155] rounded-2xl shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
                  <span className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC] flex items-center gap-1.5">
                    <Eye className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA]" />
                    Live Document Preview: {files[previewFileIndex]?.name}
                  </span>
                  {files.length > 1 && (
                    <div className="flex items-center gap-1 text-xs">
                      <span className="text-[#64748B] dark:text-[#94A3B8] text-[11px] mr-1">Previewing file:</span>
                      {files.map((f, idx) => (
                        <button
                          key={f.id}
                          onClick={() => setPreviewFileIndex(idx)}
                          className={`px-2 py-0.5 rounded text-[11px] font-bold transition cursor-pointer ${
                            idx === previewFileIndex
                              ? 'bg-blue-600 text-white'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                          }`}
                        >
                          {idx + 1}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <PdfPreviewer file={files[previewFileIndex]?.file || null} maxHeight="500px" />
              </div>
            )}

          {/* 2. Tool Settings Section */}
          <ToolSettingsPanels
            toolId={tool.id}
            settings={settings}
            onChange={setSettings}
          />

          {/* 3. Processing Status Section */}
          <ProcessingStatus
            isProcessing={isProcessing}
            progressPercent={progressPercent}
            statusMessage={statusMessage}
            currentFileName={files[0]?.name}
            errorMessage={errorMessage}
          />

          {/* Bottom Primary Action Bar */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#CBD5E1] dark:border-[#334155]">
            <Button
              variant="secondary"
              onClick={onBack}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              size="lg"
              isLoading={isProcessing}
              disabled={files.length === 0 && !(tool.id === 'html-to-pdf' && settings.sourceType === 'html')}
              onClick={handleExecuteConversion}
              className="font-bold px-8 shadow-sm gap-2"
            >
              <span>Convert Now</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
