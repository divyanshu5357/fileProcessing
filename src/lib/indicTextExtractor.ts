import type { IFontAttributesProperties } from 'docx';

export interface ProcessedTextItem {
  str: string;
  left: number;
  right: number;
  top: number;
  bottom: number;
  width: number;
  height: number;
  fontSize: number;
  fontFamily: string;
  isBold: boolean;
  isItalic: boolean;
}

export interface IndicQualityAnalysis {
  needsOcr: boolean;
  hasDevanagari: boolean;
  reason?: string;
}

const DEVANAGARI_COMBINING_START_RE =
  /^[\u0900-\u0903\u093A-\u094F\u0951-\u0957\u0962-\u0963\u09BC\u09CD\u200C\u200D]/;
const DEVANAGARI_ANY_RE = /[\u0900-\u097F]/g;
const LEGACY_INDIC_FONT_RE =
  /kruti|devlys|chanakya|walkman|shusha|kundli|aps-?dv|dv-?tt|agra\b|subak|suvigya/i;

/**
 * Reorders visual-order Devanagari leading short-i matra (U+093F ि) back to logical Unicode order
 * after the consonant cluster, collapses stray split gaps before combining marks, and NFC-normalizes.
 */
export function normalizeDevanagariVisualOrder(input: string): string {
  if (!input) return input;
  let out = input;

  // Move visual-left 'ि' (when not already preceded by consonant/halant/nukta) after its consonant cluster
  const visualShortIRe =
    /(?<![\u0915-\u0939\u0958-\u095F\u094D\u093C])\u093F([\u0915-\u0939\u0958-\u095F]\u093C?(?:\u094D[\u0915-\u0939\u0958-\u095F]\u093C?)*)/g;
  out = out.replace(visualShortIRe, '$1\u093F');

  // Remove accidental whitespace between Devanagari base letters/virama and following dependent vowel signs
  out = out.replace(
    /([\u0904-\u0939\u0958-\u0961])\s+([\u0900-\u0903\u093A-\u094F\u0951-\u0957\u0962-\u0963\u09BC])/g,
    '$1$2'
  );
  out = out.replace(/\u094D\s+([\u0915-\u0939\u0958-\u095F])/g, '\u094D$1');

  return out.normalize('NFC');
}

/**
 * Determines whether a space character belongs between two horizontally adjacent PDF text items.
 * Prevents breaking Hindi/Devanagari words at glyph/kerning splits.
 */
export function needsSpaceBetweenPdfItems(
  prev: Pick<ProcessedTextItem, 'str' | 'right' | 'fontSize'>,
  curr: Pick<ProcessedTextItem, 'str' | 'left' | 'fontSize'>
): boolean {
  if (!prev.str || !curr.str) return false;
  if (/\s$/.test(prev.str) || /^\s/.test(curr.str)) return false;

  // Never split combining matras, anusvara, visarga, halant, or ZWNJ/ZWJ from preceding base glyph
  if (DEVANAGARI_COMBINING_START_RE.test(curr.str)) return false;
  if (/[\u094D\u093F\u200C\u200D]$/.test(prev.str)) return false;

  const gap = curr.left - prev.right;
  const minFont = Math.max(6, Math.min(prev.fontSize || 12, curr.fontSize || 12));
  return gap > Math.max(1.1, minFont * 0.16);
}

/**
 * Merges adjacent same-line spans cleanly using horizontal gap heuristics and applies Devanagari visual fixes.
 */
export function mergePdfLineRuns(items: ProcessedTextItem[]): ProcessedTextItem[] {
  if (items.length === 0) return [];

  const merged: ProcessedTextItem[] = [];
  for (let i = 0; i < items.length; i++) {
    const curr = items[i];
    const cleanCurrStr = curr.str.trim();
    if (!cleanCurrStr) continue;

    if (merged.length === 0) {
      merged.push({ ...curr, str: cleanCurrStr });
      continue;
    }

    const prev = merged[merged.length - 1];
    const addSpace = needsSpaceBetweenPdfItems(prev, { ...curr, str: cleanCurrStr });
    const sameFormatting =
      prev.isBold === curr.isBold &&
      prev.isItalic === curr.isItalic &&
      Math.abs(prev.fontSize - curr.fontSize) <= 1.2;

    if (sameFormatting || !addSpace) {
      prev.str = normalizeDevanagariVisualOrder(
        `${prev.str}${addSpace ? ' ' : ''}${cleanCurrStr}`
      );
      prev.right = Math.max(prev.right, curr.right);
      prev.width = prev.right - prev.left;
      prev.top = Math.min(prev.top, curr.top);
      prev.bottom = Math.max(prev.bottom, curr.bottom);
    } else {
      merged.push({
        ...curr,
        str: normalizeDevanagariVisualOrder(cleanCurrStr),
      });
    }
  }

  return merged.map((m) => ({
    ...m,
    str: normalizeDevanagariVisualOrder(m.str),
  }));
}

export function joinPdfLineItems(items: ProcessedTextItem[]): string {
  if (items.length === 0) return '';
  let line = items[0].str.trim();
  for (let i = 1; i < items.length; i++) {
    const prev = { ...items[i - 1], str: line };
    const curr = { ...items[i], str: items[i].str.trim() };
    if (!curr.str) continue;
    line += (needsSpaceBetweenPdfItems(prev, curr) ? ' ' : '') + curr.str;
  }
  return normalizeDevanagariVisualOrder(line);
}

/**
 * Detects PDF pages whose Devanagari/Hindi text layer is corrupted due to broken subset font
 * ToUnicode CMap conjunct collisions (e.g., È/ğ/Į/Ĥ/Ĩ/Ǒ/è/×/å/ɮ inside Hindi words) or legacy ASCII Indic fonts.
 */
export function analyzeIndicExtractionQuality(
  items: ProcessedTextItem[],
  rawFontNames: string[]
): IndicQualityAnalysis {
  if (rawFontNames.some((fn) => LEGACY_INDIC_FONT_RE.test(fn))) {
    return { needsOcr: true, hasDevanagari: true, reason: 'legacy-indic-font' };
  }

  const combined = joinPdfLineItems(items);
  const devanagariCount = (combined.match(DEVANAGARI_ANY_RE) || []).length;
  const puaCount = (combined.match(/[\uE000-\uF8FF]/g) || []).length;
  const replacementCount = (combined.match(/\uFFFD/g) || []).length;

  if (puaCount >= 3) {
    return { needsOcr: true, hasDevanagari: devanagariCount > 0, reason: 'pua-glyphs' };
  }
  if (replacementCount >= 2 || (devanagariCount > 0 && replacementCount >= 1)) {
    return { needsOcr: true, hasDevanagari: devanagariCount > 0, reason: 'replacement-glyphs' };
  }

  if (devanagariCount >= 3) {
    // Latin-1 Supplement / Latin Extended-A/B / IPA / Spacing Modifier mojibake mixed into Devanagari text
    const mojibakeChars = combined.match(/[\u00C0-\u02FF]/g) || [];
    const mojibakeAdjacentToIndic =
      /[\u0900-\u097F]\s*[\u00C0-\u02FF\[]|[\u00C0-\u02FF\[]\s*[\u0900-\u097F]/.test(combined);
    if (mojibakeChars.length >= 2 || mojibakeAdjacentToIndic) {
      return { needsOcr: true, hasDevanagari: true, reason: 'corrupted-tounicode-cmap' };
    }

    // Stray single lowercase Latin letters or brackets embedded inside Hindi tokens (e.g. "उ q र", "यह d क", "[ नवासी")
    const strayLatinInsideHindi =
      combined.match(/[\u0900-\u097F]\s+[a-z\[]\s+[\u0900-\u097F]|[\u0900-\u097F][a-z\[]+[\u0900-\u097F]/g) || [];
    if (strayLatinInsideHindi.length >= 1) {
      return { needsOcr: true, hasDevanagari: true, reason: 'broken-ligature-placeholders' };
    }

    // Remaining orphan Devanagari dependent matras even after visual reordering
    const orphanMatras = combined.match(/(?:^|\s)[\u093E-\u094D\u0901-\u0903]/g) || [];
    if (orphanMatras.length >= 2) {
      return { needsOcr: true, hasDevanagari: true, reason: 'orphan-matras' };
    }
  }

  return { needsOcr: false, hasDevanagari: devanagariCount > 0 };
}

/**
 * Returns a Devanagari/Complex-Script safe Word font specification when Hindi Unicode text is present.
 */
export function resolveDocxRunFont(
  text: string,
  baseFamily: string
): string | IFontAttributesProperties {
  if (/[\u0900-\u097F]/.test(text)) {
    return {
      ascii: baseFamily,
      hAnsi: baseFamily,
      cs: 'Nirmala UI',
      eastAsia: baseFamily,
      hint: 'cs',
    };
  }
  return baseFamily;
}

export interface OcrWorkerSession {
  recognizePage: (
    page: {
      rotate?: number;
      getViewport: (opts: { scale: number; rotation: number }) => { width: number; height: number };
      render: (opts: { canvasContext: CanvasRenderingContext2D; viewport: unknown }) => { promise: Promise<void> };
    },
    onStatus?: (msg: string) => void
  ) => Promise<ProcessedTextItem[] | null>;
  terminate: () => Promise<void>;
}

/**
 * Initializes a single client-side Tesseract WASM worker session (`hin+eng` or `eng`) reused across pages.
 * Runs 100% locally in the user's browser; dynamic import keeps main bundle weight at 0 KB when unused.
 */
export async function createOcrWorkerSession(
  languages: string[] = ['hin', 'eng'],
  onStatus?: (msg: string) => void
): Promise<OcrWorkerSession | null> {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return null;
  }

  try {
    onStatus?.('Loading client-side Hindi & English OCR engine...');
    const { createWorker } = await import('tesseract.js');
    const worker = await createWorker(languages, undefined, {
      workerPath: '/tesseract/worker.min.js',
      workerBlobURL: false,
      logger: (m) => {
        if (m.status === 'recognizing text' && typeof m.progress === 'number') {
          onStatus?.(`Extracting Unicode text via local OCR (${Math.round(m.progress * 100)}%)...`);
        }
      },
    });

    return {
      async recognizePage(page, pageStatusCb) {
        try {
          const ocrScale = 2.6;
          const viewport = page.getViewport({ scale: ocrScale, rotation: page.rotate || 0 });
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(viewport.width);
          canvas.height = Math.round(viewport.height);
          const ctx = canvas.getContext('2d');
          if (!ctx) return null;

          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          await page.render({ canvasContext: ctx, viewport }).promise;

          pageStatusCb?.('Reading Hindi & English characters from page...');
          const { data } = await worker.recognize(canvas, undefined, {
            blocks: true,
            text: true,
          });

          const extracted: ProcessedTextItem[] = [];
          const blocks = data.blocks || [];

          for (const block of blocks) {
            for (const para of block.paragraphs || []) {
              for (const line of para.lines || []) {
                const words = (line.words || []).filter(
                  (w) => w.text && w.text.trim().length > 0
                );
                if (words.length === 0) continue;

                for (const word of words) {
                  const text = word.text.trim().normalize('NFC');
                  if (!text) continue;
                  const left = word.bbox.x0 / ocrScale;
                  const right = word.bbox.x1 / ocrScale;
                  const top = word.bbox.y0 / ocrScale;
                  const bottom = word.bbox.y1 / ocrScale;
                  const height = Math.max(8, bottom - top);
                  // Calibrate visual bounding box to Word pt font size (~0.82 * pixel box height)
                  const fontSize = Math.max(9.5, Math.min(28, height * 0.82));

                  extracted.push({
                    str: text,
                    left,
                    right,
                    top,
                    bottom,
                    width: Math.max(2, right - left),
                    height,
                    fontSize,
                    fontFamily: /[\u0900-\u097F]/.test(text) ? 'Nirmala UI' : 'Calibri',
                    isBold: false,
                    isItalic: false,
                  });
                }
              }
            }
          }

          // Fallback to plain line split if Tesseract returned text without block boxes
          if (extracted.length === 0 && data.text?.trim()) {
            const rawLines = data.text
              .split(/\r?\n/)
              .map((l) => l.trim().normalize('NFC'))
              .filter(Boolean);
            rawLines.forEach((lineText, idx) => {
              const top = 42 + idx * 18;
              extracted.push({
                str: lineText,
                left: 42,
                right: 42 + Math.min(480, lineText.length * 6),
                top,
                bottom: top + 14,
                width: Math.min(480, lineText.length * 6),
                height: 14,
                fontSize: 11,
                fontFamily: /[\u0900-\u097F]/.test(lineText) ? 'Nirmala UI' : 'Calibri',
                isBold: false,
                isItalic: false,
              });
            });
          }

          return extracted.length > 0 ? extracted : null;
        } catch (err) {
          console.warn('Page OCR recognition failed:', err);
          return null;
        }
      },
      async terminate() {
        await worker.terminate();
      },
    };
  } catch (err) {
    console.warn('Failed to initialize client-side OCR worker:', err);
    return null;
  }
}
