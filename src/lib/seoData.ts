import type { Metadata } from 'next';
import { ALL_PDF_TOOLS } from '@/lib/toolRegistry';

export interface ToolFaqItem {
  question: string;
  answer: string;
}

export interface ToolHowToStep {
  name: string;
  text: string;
}

export interface ToolUseCaseItem {
  title: string;
  badge: string;
  description: string;
  href: string;
}

export interface ToolSeoProfile {
  id: string;
  route: string;
  canonicalUrl: string;
  breadcrumbParent: { name: string; href: string };
  seoTitle: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  overviewHeading?: string;
  useCasesHeading?: string;
  useCases?: ToolUseCaseItem[];
  keywords: string[];
  alternateNames: string[];
  overview: string;
  highlights: string[];
  howToTitle: string;
  howToSteps: ToolHowToStep[];
  faqs: ToolFaqItem[];
  relatedLinks: { label: string; href: string; tag: string }[];
}

export const SITE_BASE_URL = 'https://www.gyanvatsala.in';

/**
 * Tool IDs whose canonical pages are standalone hubs (`/tools/...`, `/scan-studio`, `/image-converter`)
 * rather than `/pdf/[tool]`. Excluded from `/pdf/[tool]` static params, sitemap, and IndexNow.
 */
export const STANDALONE_TOOL_IDS = new Set([
  'pdf-editor',
  'pdf-assembler',
  'scan-studio',
  'compress-image',
  'resize-image',
  'crop-image',
  'convert-image',
]);

export const GLOBAL_SEARCH_KEYWORDS: string[] = [
  // Exact Brand & Brand + Intent cluster
  'Gyanvatsala',
  'Gyanvatsala PDF editor',
  'pdf editor online gyanvatsala',
  'gyanvatsala.in',
  'Gyanvatsala image to PDF',
  'Gyanvatsala image size reducer',
  'Gyanvatsala Scan Studio',
  'gyanvatsala document workspace',
  // PDF Editing cluster
  'PDF editor',
  'free online PDF editor',
  'edit PDF online',
  'edit PDF text free',
  'modify PDF online',
  'PDF text editor',
  'add signature to PDF',
  'annotate PDF online',
  'fill and sign PDF',
  'edit PDF without watermark',
  'pdf editer',
  'eddit pdf',
  'pdf editr',
  // Image to PDF / IMG to PDF cluster
  'image to PDF',
  'img to PDF',
  'JPG to PDF',
  'JPEG to PDF',
  'PNG to PDF',
  'photo to PDF converter',
  'convert image to PDF online free',
  'combine images into one PDF',
  'picture to PDF',
  'imge to pdf',
  'img to pfd',
  'image to pfd',
  'jpg to pfd',
  'pic to pdf',
  // Image Size Reducer / Compression cluster
  'image size reducer',
  'img size reducer',
  'reduce image size',
  'reduce image size in KB',
  'reduce photo size KB',
  'image size reducer 20KB',
  'image size reducer 50KB',
  'image size reducer 100KB',
  'MB to KB image converter',
  'compress image online',
  'photo compressor',
  'compress JPG PNG WebP',
  'resize image for online form',
  'img size reduser',
  'image size reduser',
  'compres image',
  'imge compressor',
  'reduce img size',
  // PDF Utilities & Office Conversion cluster
  'compress PDF',
  'reduce PDF size in KB',
  'compres pdf',
  'merge PDF',
  'marge pdf',
  'combine PDF files',
  'split PDF',
  'spilt pdf',
  'PDF to Word converter',
  'Word to PDF converter',
  'wrod to pdf',
  'make PDF look scanned',
  'Scan Studio',
  'zero upload PDF tools',
  'private browser PDF editor',
  'compress pdf under 100kb',
  'compress pdf for ssc upsc',
  'resize photo and signature for government exam',
  'ssc photo 20kb to 50kb',
  'signature resizer 10kb to 20kb',
  'Divyanshu Pratap Singh',
  'ssc cgl photo and signature resize 20kb 50kb',
  'compress pdf under 200kb for upsc daf otr',
  'neet passport photo maker with name and date',
];

const RELATED_DEFAULTS: { label: string; href: string; tag: string }[] = [
  { label: 'Image Size Reducer (KB to MB)', href: '/tools/image-size-reducer', tag: 'KB / MB' },
  { label: 'Reduce Image Size in KB', href: '/reduce-image-size-in-kb', tag: '20–100KB' },
  { label: 'KB to MB Photo Converter', href: '/kb-to-mb-converter', tag: 'KB ↔ MB' },
  { label: 'Compress JPG Online Free', href: '/compress-jpg', tag: 'JPG' },
  { label: 'Compress PNG Online Free', href: '/compress-png', tag: 'PNG' },
  { label: 'Gov Exam Photo & Sign Resizer', href: '/resize-image-for-gov-exam', tag: '20–50KB' },
  { label: 'SSC CGL Photo & Signature Resizer', href: '/resize-photo-signature-for-ssc-cgl', tag: 'SSC OTR' },
  { label: 'Compress PDF Under 100KB', href: '/compress-pdf-under-100kb', tag: '<100KB' },
];

const IMAGE_REDUCER_USE_CASES: ToolUseCaseItem[] = [
  {
    title: 'Exam & Passport Photo Compression (20KB–50KB)',
    badge: 'SSC / UPSC / NEET',
    description:
      'Resize and compress candidate passport photos to strict 20KB–50KB baseline JPG limits without blurring faces or dates.',
    href: '/resize-image-for-gov-exam',
  },
  {
    title: 'KB to MB & MB to KB Photo Conversion',
    badge: 'Exact Size',
    description:
      'Convert oversized camera JPEGs or PNG screenshots from MB down to exact KB limits—or target specific MB caps for portals and email.',
    href: '/kb-to-mb-converter',
  },
  {
    title: 'Online Form Signatures & Thumbprints (10KB–20KB)',
    badge: '10KB–20KB',
    description:
      'Keep ink strokes sharp against clean white backgrounds while hitting ultra-small signature file size caps for IBPS and SSC forms.',
    href: '/resize-photo-signature-for-ssc-cgl',
  },
  {
    title: 'Web, E-Commerce & Document Portal Uploads',
    badge: 'JPG / PNG / WebP',
    description:
      'Shrink product galleries, Aadhaar/mark-sheet scans, and blog images in JPG, PNG, or WebP cleanly in browser memory.',
    href: '/compress-jpg',
  },
];

const IMAGE_REDUCER_RELATED: { label: string; href: string; tag: string }[] = [
  { label: 'Image Size Reducer Hub', href: '/tools/image-size-reducer', tag: 'All Formats' },
  { label: 'Reduce Image Size in KB', href: '/reduce-image-size-in-kb', tag: '20–100KB' },
  { label: 'KB to MB Converter Photo', href: '/kb-to-mb-converter', tag: 'KB ↔ MB' },
  { label: 'Compress JPG Online', href: '/compress-jpg', tag: 'JPG' },
  { label: 'Compress PNG Online', href: '/compress-png', tag: 'PNG' },
  { label: 'Gov Exam Photo & Sign Resizer', href: '/resize-image-for-gov-exam', tag: '20–50KB' },
  { label: 'SSC CGL Photo & Sign Resizer', href: '/resize-photo-signature-for-ssc-cgl', tag: 'SSC' },
  { label: 'NEET Photo Maker (Name & Date)', href: '/neet-passport-photo-maker-with-name-and-date', tag: 'NEET' },
];

export const TOOL_SEO_PROFILES: Record<string, ToolSeoProfile> = {
  'pdf-editor': {
    id: 'pdf-editor',
    route: '/tools/pdf-editor',
    canonicalUrl: `${SITE_BASE_URL}/tools/pdf-editor`,
    breadcrumbParent: { name: 'PDF Tools', href: '/pdf' },
    seoTitle: 'Free Online PDF Editor – No Watermark, No Sign-Up',
    metaDescription:
      'Edit PDF text in place, move lines smoothly with snap guides, whiteout text, insert images, shapes, and signatures online for free with zero server uploads.',
    h1: 'Free Online PDF Editor — Edit PDF Text, Layout & Signatures',
    subtitle:
      'Edit existing PDF text, drag and align rows cleanly with smart snap guides, insert images, highlight, whiteout, and export instantly in your browser.',
    keywords: [
      'PDF editor',
      'free online PDF editor',
      'edit PDF online',
      'edit PDF text free',
      'modify PDF document',
      'PDF text editor no watermark',
      'add image to PDF',
      'sign PDF online',
      'whiteout PDF online',
      'Acrobat alternative free',
      'Sejda alternative private',
      'pdf editer',
      'eddit pdf',
      'pdf editr online',
      'edite pdf',
    ],
    alternateNames: [
      'Online PDF Editor',
      'PDF Editer',
      'Edit PDF Text Tool',
      'Free PDF Modifier',
      'Eddit PDF Online',
    ],
    overview:
      'Gyanvatsala’s Online PDF Editor loads your document directly inside your browser’s memory so sensitive resumes, contracts, invoices, and certificates never leave your device. Click any text row to edit wording, change typography, drag lines smoothly with temporary alignment snap guides, cover outdated entries cleanly, or stamp signatures and images at exact coordinates.',
    highlights: [
      'Direct in-place PDF text editing, font sizing, bold/italic styling, and color changes',
      'Free mouse row movement with temporary dotted horizontal & vertical alignment snap guides',
      'Whiteout tool, signature pad, shapes, callouts, and precise image placement',
      '100% private WebAssembly & Canvas rendering — zero file uploads to third-party servers',
    ],
    howToTitle: 'How to Edit a PDF Online for Free',
    howToSteps: [
      {
        name: 'Upload Your PDF File',
        text: 'Drag and drop any PDF file from your computer or phone into the browser workspace.',
      },
      {
        name: 'Edit Text, Images, or Layout',
        text: 'Click text lines to rewrite content, drag rows with smart alignment guides, or insert signatures and whiteouts.',
      },
      {
        name: 'Export Your Edited PDF',
        text: 'Click Export PDF to save a crisp, high-resolution PDF directly to your device with zero watermarks.',
      },
    ],
    faqs: [
      {
        question: 'Can I edit PDF text online without downloading software?',
        answer:
          'Yes. Gyanvatsala’s PDF Editor runs completely in Chrome, Safari, Edge, or Firefox so you can change PDF text, move rows, add signatures, and download immediately without installing desktop software.',
      },
      {
        question: 'Are my confidential PDF files uploaded to a server when editing?',
        answer:
          'No. All PDF parsing, font editing, annotations, and final PDF generation happen locally inside your browser RAM using WebAssembly and Canvas.',
      },
      {
        question: 'How do I align moved text rows straight in the PDF editor?',
        answer:
          'Simply drag any text block freely with your mouse cursor. Temporary dotted blue alignment snap guides automatically appear when edges or centers match surrounding rows or page margins.',
      },
    ],
    relatedLinks: RELATED_DEFAULTS,
  },

  'jpg-to-pdf': {
    id: 'jpg-to-pdf',
    route: '/pdf/jpg-to-pdf',
    canonicalUrl: `${SITE_BASE_URL}/pdf/jpg-to-pdf`,
    breadcrumbParent: { name: 'PDF Tools', href: '/pdf' },
    seoTitle: 'JPG to PDF Converter Online Free – No Watermark, No Sign-Up',
    metaDescription:
      'Convert IMG, JPG, JPEG, PNG, WebP, or BMP photos into one clean PDF document online free. Control A4/Letter size, margins, orientation & order in-browser.',
    h1: 'Image to PDF Converter — IMG, JPG & PNG to PDF',
    subtitle:
      'Turn single photos or multi-page image batches (JPG, PNG, WebP, BMP) into one cleanly formatted A4 or Letter PDF directly inside your browser.',
    keywords: [
      'img to pdf',
      'image to pdf',
      'jpg to pdf',
      'jpeg to pdf',
      'png to pdf',
      'photo to pdf converter',
      'convert image to pdf free',
      'combine jpg into pdf',
      'multiple images to pdf',
      'pictures to pdf',
      'a4 jpg to pdf',
      'imge to pdf',
      'img to pfd',
      'image to pfd',
      'jpg to pfd',
      'pic to pdf',
      'photos to pdf online',
    ],
    alternateNames: [
      'IMG to PDF',
      'JPG to PDF Converter',
      'PNG to PDF',
      'Imge to PDF',
      'Photo to PDF',
      'Image to PFD',
    ],
    overview:
      'Whether you need to bundle ID proofs, receipts, homework scans, or portfolio graphics into a shareable document, Gyanvatsala converts JPG, JPEG, PNG, WebP, and BMP images to PDF in seconds. Reorder thumbnails, set A4, Letter, or Fit-to-Image sizing, adjust page margins, and keep every pixel private on your device.',
    highlights: [
      'Supports JPG, JPEG, PNG, WebP, and BMP images in multi-file batches',
      'Choose A4, US Letter, or Auto-Fit page size with portrait/landscape control',
      'Combine all images into one single PDF or export individual PDFs in a ZIP',
      'Zero uploads, zero ads clutter, and no artificial quality distortion',
    ],
    howToTitle: 'How to Convert Images (IMG / JPG / PNG) to PDF',
    howToSteps: [
      {
        name: 'Select or Drop Images',
        text: 'Add one or more JPG, PNG, WebP, or BMP photos into the converter.',
      },
      {
        name: 'Choose Page Size & Margin Settings',
        text: 'Pick A4, Letter, or Fit page dimensions, orientation, and normal or borderless margins.',
      },
      {
        name: 'Convert & Download PDF',
        text: 'Click Convert Now to combine your images into a clean, print-ready PDF instantly.',
      },
    ],
    faqs: [
      {
        question: 'Can I convert multiple JPG and PNG images into one PDF?',
        answer:
          'Yes. Add as many supported images as your batch allows, keep "Combine into one PDF" enabled, and download a single ordered PDF containing every image.',
      },
      {
        question: 'Does Image to PDF work for IMG files from mobile cameras and screenshots?',
        answer:
          'Yes. Photos saved as JPG, JPEG, PNG, or WebP from Android, iPhone, Windows, or macOS convert smoothly with selectable margins and A4/Letter scaling.',
      },
      {
        question: 'Can I reduce image size before converting to PDF?',
        answer:
          'Yes! Use our Image Size Reducer to shrink photo file size in KB first, or compress the exported PDF afterwards with our Compress PDF tool.',
      },
    ],
    relatedLinks: RELATED_DEFAULTS,
  },

  'image-size-reducer': {
    id: 'image-size-reducer',
    route: '/tools/image-size-reducer',
    canonicalUrl: `${SITE_BASE_URL}/tools/image-size-reducer`,
    breadcrumbParent: { name: 'Image Tools', href: '/image-tools' },
    seoTitle: 'Image Size Reducer & KB to MB Converter – Free, No Signup',
    metaDescription:
      'Free, fast online Image Size Reducer and KB to MB photo converter. Reduce JPG, PNG & WebP image size to 20KB, 50KB, or 100KB in your browser—no signup, zero uploads.',
    h1: 'Image Size Reducer — Reduce Image Size in KB & Convert KB to MB',
    subtitle:
      'Reduce JPG, PNG, and WebP image size to 20KB, 50KB, 100KB, or convert MB to KB cleanly in your browser—free, fast, no signup, and zero server uploads.',
    overviewHeading: 'Why Use Our Free Browser Image Size Reducer',
    useCasesHeading: 'Popular Image Size Reduction & KB-to-MB Use Cases',
    useCases: IMAGE_REDUCER_USE_CASES,
    keywords: [
      'image size reducer',
      'size reducer image',
      'image reducer',
      'kb to mb converter photo',
      'kb to mb converter image',
      'reduce image size in kb',
      'reduce image size',
      'img size reducer',
      'photo size reducer',
      'compress image to 50kb',
      'compress image to 20kb',
      'compress image to 100kb',
      'reduce jpg size kb',
      'mb to kb image converter',
      'reduce photo size without losing quality',
      'compress jpg',
      'compress png',
    ],
    alternateNames: [
      'Image Size Reducer',
      'Size Reducer Image Tool',
      'KB to MB Converter Photo',
      'Image Reducer Online Free',
      'MB to KB Photo Converter',
    ],
    overview:
      'Whether you need to shrink a 4 MB phone photo under 50 KB for an exam portal or balance high-resolution JPG, PNG, and WebP images for fast uploads, Gyanvatsala’s Image Size Reducer and KB-to-MB converter runs iterative compression locally in your browser with zero account signup and instant before-and-after previews.',
    highlights: [
      'One-click KB & MB targets: 10KB, 20KB, 50KB, 100KB, 200KB, 500KB, and 1MB presets',
      'Supports JPG, JPEG, PNG, and WebP with live byte savings comparison before download',
      'Free, fast, and no signup required — processes up to batch queues in browser RAM',
      '100% private client-side engine keeps passport photos, signatures, and IDs offline',
    ],
    howToTitle: 'How to Reduce Image Size in KB or Convert KB to MB',
    howToSteps: [
      {
        name: 'Drop JPG, PNG, or WebP Photos',
        text: 'Select or drag one or more images from your phone or computer—no signup needed.',
      },
      {
        name: 'Pick Target KB / MB Size or Quality %',
        text: 'Choose 20KB, 50KB, 100KB, 1MB, enter any custom size, or pick a quality percentage.',
      },
      {
        name: 'Download Optimized Photo Instantly',
        text: 'Verify exact reduced file size and download clean, watermark-free images.',
      },
    ],
    faqs: [
      {
        question: 'How does the KB to MB and MB to KB photo converter work?',
        answer:
          'Switch between KB and MB directly inside Desired File Size or tap a preset like 20KB, 50KB, 100KB, 500KB, or 1MB. Our browser compressor automatically adjusts quality and pixel dimensions to match your chosen byte cap.',
      },
      {
        question: 'How can I compress a photo to 20KB, 50KB, or 100KB for online forms?',
        answer:
          'Upload your JPG or PNG photo, click the 20KB, 50KB, or 100KB preset (or enter an exact KB number), leave output format as JPEG, and click Reduce Size Now. Your output downloads ready for SSC, UPSC, IBPS, and university portals.',
      },
      {
        question: 'Will reducing image size cause visible quality loss or blurriness?',
        answer:
          'No unnecessary blur is introduced. Instead of blindly crushing quality, the compressor runs an iterative search with smart downscaling so facial features, text, and signatures remain crisp right up to your target KB size.',
      },
      {
        question: 'Which image formats are supported and do I need an account?',
        answer:
          'You can upload and convert JPG, JPEG, PNG, and WebP images directly in Chrome, Safari, Edge, or mobile browsers—completely free with zero signup and zero watermarks.',
      },
      {
        question: 'Are passport photos and personal documents uploaded to any server?',
        answer:
          'Never. All compression and KB/MB scaling run 100% locally in your browser Web Worker and Canvas memory, so your photos never leave your device.',
      },
    ],
    relatedLinks: IMAGE_REDUCER_RELATED,
  },

  'reduce-image-size-in-kb': {
    id: 'reduce-image-size-in-kb',
    route: '/reduce-image-size-in-kb',
    canonicalUrl: `${SITE_BASE_URL}/reduce-image-size-in-kb`,
    breadcrumbParent: { name: 'Image Size Reducer', href: '/tools/image-size-reducer' },
    seoTitle: 'Reduce Image Size in KB – Free Image Size Reducer (KB to MB, No Signup)',
    metaDescription:
      'Reduce image size in KB free, fast, and privately in your browser. Use our online Image Size Reducer & KB to MB tool to shrink JPG, PNG & WebP photos to 20KB, 50KB, or 100KB without signup.',
    h1: 'Reduce Image Size in KB Online — 20KB, 50KB & 100KB Image Reducer',
    subtitle:
      'Shrink heavy MB photos down to exact KB sizes in seconds for forms, portals, and websites. Works in your browser with JPG, PNG & WebP—free and no signup required.',
    overviewHeading: 'Why Reduce Image Size in KB with Gyanvatsala',
    useCasesHeading: 'Common KB Photo & Form Compression Use Cases',
    useCases: IMAGE_REDUCER_USE_CASES,
    keywords: [
      'reduce image size in kb',
      'reduce image size',
      'image size reducer',
      'size reducer image',
      'image reducer in kb',
      'kb to mb converter photo',
      'reduce photo to 50kb',
      'reduce photo to 20kb',
    ],
    alternateNames: ['Reduce Image Size in KB', 'KB Photo Compressor', 'Image Reducer KB'],
    overview:
      'Most government job portals, college admission forms, and KYC verifications reject images larger than 50KB or 100KB. This dedicated Reduce Image Size in KB tool automatically hits exact KB targets locally inside your browser without uploading IDs or waiting on servers.',
    highlights: [
      'Pre-tuned 50KB target default with instant 10KB, 20KB, 100KB & custom KB presets',
      'Preserves sharp passport faces and legible scanned text during MB-to-KB reduction',
      'Supports JPG, JPEG, PNG, and WebP free in browser with no signup or watermarks',
    ],
    howToTitle: 'How to Reduce Image Size in KB in 3 Steps',
    howToSteps: [
      {
        name: 'Select JPG, PNG, or WebP Image',
        text: 'Drop your large camera photo or scanned image into the upload zone.',
      },
      {
        name: 'Choose Exact KB Limit (20KB, 50KB, 100KB)',
        text: 'Use the 50KB default or enter any exact target KB value required by your form.',
      },
      {
        name: 'Download Ready-to-Upload Photo',
        text: 'Verify the exact compressed KB byte count and save cleanly with zero watermarks.',
      },
    ],
    faqs: [
      {
        question: 'How can I reduce an image size to 20KB, 50KB, or 100KB accurately?',
        answer:
          'Choose 20KB, 50KB, or 100KB from the quick target buttons—or type any custom KB number—and keep JPEG selected. The binary search encoder compresses to just under your exact byte budget.',
      },
      {
        question: 'Can I convert an image between MB and KB here as well?',
        answer:
          'Yes! Switch the KB / MB unit toggle anytime to reduce multi-MB photos down into KB or adjust smaller files smoothly.',
      },
      {
        question: 'Will reducing an image in KB ruin photo clarity?',
        answer:
          'Our iterative algorithm balances JPEG/WebP quality and maximum pixel dimension so images stay sharp and readable without heavy artifacts.',
      },
      {
        question: 'Is this KB image reducer free and available without signup?',
        answer:
          'Yes, it runs 100% free in your web browser with no signup, daily login walls, or watermarks.',
      },
    ],
    relatedLinks: IMAGE_REDUCER_RELATED,
  },

  'kb-to-mb-converter': {
    id: 'kb-to-mb-converter',
    route: '/kb-to-mb-converter',
    canonicalUrl: `${SITE_BASE_URL}/kb-to-mb-converter`,
    breadcrumbParent: { name: 'Image Size Reducer', href: '/tools/image-size-reducer' },
    seoTitle: 'KB to MB Converter Photo & Image Size Reducer – Free, No Signup',
    metaDescription:
      'Free online KB to MB converter for photos and images. Convert or reduce JPG, PNG & WebP images between KB and MB (20KB, 100KB, 500KB, 1MB) fast in your browser with zero signup.',
    h1: 'KB to MB Converter for Photos & Images — Fast Image Size Reducer',
    subtitle:
      'Easily switch photo file sizes between KB and MB (10KB–500KB, 1MB+) for portals, documents, and high-res uploads—free, fast, and 100% private in your browser.',
    overviewHeading: 'Smart KB to MB Photo & Image Size Converter',
    useCasesHeading: 'KB to MB & MB to KB Image Conversion Use Cases',
    useCases: IMAGE_REDUCER_USE_CASES,
    keywords: [
      'kb to mb converter photo',
      'kb to mb converter image',
      'kb to mb converter',
      'image size reducer',
      'mb to kb photo converter',
      'convert photo size kb to mb',
      'reduce image size in kb',
    ],
    alternateNames: ['KB to MB Converter Photo', 'KB to MB Converter Image', 'MB to KB Image Converter'],
    overview:
      'Portals often enforce minimum or maximum thresholds expressed in KB or MB (such as 100 KB minimum, 1 MB maximum, or 20KB–50KB for photos). Our KB to MB image converter lets you toggle effortlessly between KB and MB units for JPG, PNG, and WebP photos in seconds.',
    highlights: [
      'Instant KB ↔ MB unit switcher alongside 20KB, 50KB, 100KB, 500KB, and 1MB presets',
      'Shrink heavy MB camera files down to KB or optimize photos under a strict MB cap',
      'No signup, zero server uploads, and works across JPG, JPEG, PNG, and WebP',
    ],
    howToTitle: 'How to Use the KB to MB Photo Converter',
    howToSteps: [
      {
        name: 'Upload JPG, PNG, or WebP Photo',
        text: 'Add one or multiple photos directly from mobile or desktop without signing up.',
      },
      {
        name: 'Select KB or MB Target Size',
        text: 'Toggle between KB and MB units and set 50KB, 100KB, 500KB, 1MB, or custom size.',
      },
      {
        name: 'Export Your Converted Image',
        text: 'Check the exact output size and download individually or as a batch ZIP.',
      },
    ],
    faqs: [
      {
        question: 'How does KB to MB and MB to KB photo conversion work?',
        answer:
          'One megabyte (1 MB) equals 1,024 kilobytes (KB). Toggle the KB / MB selector in Desired File Size to compress large multi-MB photos down to KB or optimize larger assets within a specific MB limit.',
      },
      {
        question: 'Can I convert an image to exact 20KB, 50KB, 100KB, or 1MB?',
        answer:
          'Yes! Use the one-click presets or type any decimal MB (like 0.5 MB) or integer KB target to optimize JPG, PNG, and WebP files.',
      },
      {
        question: 'Does changing file size from MB to KB reduce image quality?',
        answer:
          'Smart binary quality tuning avoids harsh blockiness while keeping text, faces, and ID numbers clear inside the requested file-size budget.',
      },
      {
        question: 'Do I need to install an app or create an account?',
        answer:
          'No app or signup is needed—Gyanvatsala’s KB to MB converter works instantly in Chrome, Edge, Safari, and Android/iOS browsers.',
      },
    ],
    relatedLinks: IMAGE_REDUCER_RELATED,
  },

  'compress-jpg': {
    id: 'compress-jpg',
    route: '/compress-jpg',
    canonicalUrl: `${SITE_BASE_URL}/compress-jpg`,
    breadcrumbParent: { name: 'Image Size Reducer', href: '/tools/image-size-reducer' },
    seoTitle: 'Compress JPG Online Free – Image Size Reducer (KB to MB, No Signup)',
    metaDescription:
      'Compress JPG & JPEG photos online free, fast, and with no signup. Reduce JPG image size to 20KB, 50KB, or 100KB or convert KB to MB in your browser with JPG, PNG & WebP support.',
    h1: 'Compress JPG & JPEG Online — Free JPG Image Size Reducer in KB & MB',
    subtitle:
      'Reduce JPG file size cleanly by exact KB/MB target or quality percentage (90%, 80%, 70%) directly in your browser—free, fast, and zero uploads.',
    overviewHeading: 'Fast Baseline JPG Compression Without Quality Loss',
    useCasesHeading: 'Popular JPG Compression Use Cases',
    useCases: IMAGE_REDUCER_USE_CASES,
    keywords: [
      'compress jpg',
      'jpg size reducer',
      'reduce jpg size in kb',
      'image size reducer',
      'compress jpeg online free',
      'kb to mb converter photo',
      'jpg compressor 50kb',
    ],
    alternateNames: ['Compress JPG Online', 'JPG Image Size Reducer', 'JPEG Compressor in KB'],
    overview:
      'Pre-set to output standard baseline `.jpg` files accepted everywhere—from government exam forms and passport uploads to email attachments and fast websites—our browser JPG compressor shrinks heavy images while preserving natural color and sharp text.',
    highlights: [
      'Pre-configured `.jpg` baseline output ideal for SSC, UPSC, university & web portals',
      'Dual control: exact KB / MB file-size target OR quick 90%–50% quality percentage',
      'Free, fast, no signup, and processes locally in your browser without uploading photos',
    ],
    howToTitle: 'How to Compress JPG Images Online Free',
    howToSteps: [
      {
        name: 'Add JPG, PNG, or WebP Files',
        text: 'Drag your photos into the browser dropzone—also converts PNG/WebP cleanly to JPG.',
      },
      {
        name: 'Choose Target KB / MB or Percentage',
        text: 'Pick 20KB, 50KB, 100KB, 1MB, or select percentage compression with `.jpg` pre-selected.',
      },
      {
        name: 'Save Compressed JPG',
        text: 'Compare Before vs. After KB savings and download clean JPG files instantly.',
      },
    ],
    faqs: [
      {
        question: 'How do I compress a JPG photo to 20KB, 50KB, or 100KB?',
        answer:
          'Select 20KB, 50KB, or 100KB in Desired File Size (with JPEG already pre-selected) and click Reduce Size Now. Your JPG downloads right under that KB cap.',
      },
      {
        question: 'Can I compress PNG or WebP images directly into a smaller JPG?',
        answer:
          'Yes! Drop any PNG or WebP screenshot and it automatically converts to standard baseline JPG for massive byte reductions.',
      },
      {
        question: 'How much quality loss happens when compressing JPG files?',
        answer:
          'Our iterative encoder keeps quality high (often 75%–90% at 100KB) and only trims redundant pixels/metadata if required to fit tiny KB limits.',
      },
      {
        question: 'Is there any daily signup wall or watermark on compressed JPGs?',
        answer:
          'No signup and zero watermarks—every compressed JPG exports clean from your browser.',
      },
    ],
    relatedLinks: IMAGE_REDUCER_RELATED,
  },

  'compress-png': {
    id: 'compress-png',
    route: '/compress-png',
    canonicalUrl: `${SITE_BASE_URL}/compress-png`,
    breadcrumbParent: { name: 'Image Size Reducer', href: '/tools/image-size-reducer' },
    seoTitle: 'Compress PNG Online Free – Image Size Reducer (KB to MB, No Signup)',
    metaDescription:
      'Compress PNG images online free, fast, and privately in your browser. Reduce PNG file size in KB or convert KB to MB while keeping transparent graphics crisp—no signup.',
    h1: 'Compress PNG Images Online — Reduce PNG Size in KB & MB Free',
    subtitle:
      'Shrink heavy PNG screenshots, UI assets, and transparent graphics in KB or MB cleanly in your browser—free, fast, no signup, with optional JPG/WebP export.',
    overviewHeading: 'Clean In-Browser PNG Size Reduction',
    useCasesHeading: 'PNG Compression & Optimization Use Cases',
    useCases: IMAGE_REDUCER_USE_CASES,
    keywords: [
      'compress png',
      'png compressor online',
      'reduce png size in kb',
      'image size reducer',
      'png size reducer',
      'kb to mb converter image',
      'compress png without losing quality',
    ],
    alternateNames: ['Compress PNG Online', 'PNG Size Reducer', 'PNG Optimizer in KB'],
    overview:
      'Uncompressed PNG screenshots and scanned documents quickly balloon into multiple megabytes. Pre-configured with PNG format output and exact KB/MB sizing, this page helps you trim PNG file weights cleanly in your browser—or switch output to WebP/JPG when ultra-low KB targets are required.',
    highlights: [
      'Pre-selected `.png` format preserves crisp edges on screenshots, charts, and logos',
      'Iterative canvas refinement ensures even strict KB / MB caps are satisfied cleanly',
      'Works 100% inside your browser—free, fast, no signup, and zero server uploads',
    ],
    howToTitle: 'How to Compress PNG Files Without Uploading',
    howToSteps: [
      {
        name: 'Drop PNG Screenshots or Graphics',
        text: 'Select one or multiple PNG images directly in your browser.',
      },
      {
        name: 'Set KB/MB Budget or Quality Percentage',
        text: 'Target 100KB, 500KB, 1MB, or 80% scaling—with PNG pre-selected as output.',
      },
      {
        name: 'Download Optimized PNGs',
        text: 'Preview exact Before/After sizes and save single PNGs or a combined ZIP.',
      },
    ],
    faqs: [
      {
        question: 'How do I reduce a large PNG screenshot from MB down to KB?',
        answer:
          'Enter your target KB (such as 100KB or 200KB) or pick Max Dimension (e.g. 1200px). For maximum savings on screenshots that do not require transparency, you can also switch Output Format to WebP or JPEG.',
      },
      {
        question: 'Does PNG compression keep text and UI screenshots readable?',
        answer:
          'Yes. Gyanvatsala tunes dimension scaling carefully so sharp typography, receipts, and charts remain readable cleanly.',
      },
      {
        question: 'Can I convert between PNG, JPG, and WebP while reducing size?',
        answer:
          'Yes—simply switch the Output Format dropdown between PNG, JPEG, WebP, or Original anytime before downloading.',
      },
      {
        question: 'Is this PNG compressor free without account registration?',
        answer:
          'Yes. All core compression works free in your browser with no signup and zero file uploads.',
      },
    ],
    relatedLinks: IMAGE_REDUCER_RELATED,
  },

  'resize-image-for-gov-exam': {
    id: 'resize-image-for-gov-exam',
    route: '/resize-image-for-gov-exam',
    canonicalUrl: `${SITE_BASE_URL}/resize-image-for-gov-exam`,
    breadcrumbParent: { name: 'Image Tools', href: '/tools/image-size-reducer' },
    seoTitle: 'Resize Photo & Signature for SSC, UPSC, IBPS (20KB–50KB) Free',
    metaDescription:
      'Resize passport size photos to 20KB–50KB and signatures to 10KB–20KB in standard JPG for SSC, UPSC, IBPS, RRB, and NEET/JEE online forms privately in-browser.',
    h1: 'Resize Photo & Signature for Government Exam Forms',
    subtitle:
      'Convert passport photos to 20KB–50KB and signatures to 10KB–20KB in clean JPG for SSC, UPSC, IBPS & NTA portals — 100% locally in your browser with zero server uploads.',
    keywords: [
      'resize photo and signature for government exam',
      'reduce image size 20kb to 50kb ssc',
      'signature resizer 10kb to 20kb',
      'upsc ibps rrb photo size converter',
      'passport photo reducer kb',
      'neet jee photo resizer',
    ],
    alternateNames: [
      'SSC Photo & Signature Resizer',
      'UPSC Image Size Converter 20KB–50KB',
      'Exam Form Photo KB Reducer',
    ],
    overview:
      'Indian exam portals (SSC CGL/CHSL, UPSC CSE, IBPS, RRB, NEET, JEE, and state PSC websites) enforce strict file-weight caps—commonly 20KB to 50KB for passport photos and 10KB to 20KB for white-paper signatures—in standard JPG format. Gyanvatsala runs binary KB optimization right in your browser so your personal photos stay private on your device.',
    highlights: [
      'Dedicated 10KB, 20KB, 50KB, and custom KB presets tuned for SSC, UPSC, IBPS & NTA',
      'Automatic conversion from PNG/WebP camera screenshots to portal-ready JPG',
      'Percentage scaling and custom KB precision with live file-size verification',
      '100% client-side browser processing — zero watermarks and zero server uploads',
    ],
    howToTitle: 'How to Resize Exam Photos & Signatures in 3 Steps',
    howToSteps: [
      {
        name: 'Select Passport Photo or Signature',
        text: 'Upload your passport photo or scanned signature in JPG, PNG, or WebP from phone or PC.',
      },
      {
        name: 'Pick Exam KB Limit (10KB–50KB)',
        text: 'Choose 20KB or 50KB (or enter 40KB) for passport photos, or pick 10KB–20KB for signatures.',
      },
      {
        name: 'Download Baseline Exam JPG',
        text: 'Click Compress & Reduce Now and save a crisp watermark-free JPG ready for portal upload.',
      },
    ],
    faqs: [
      {
        question: 'What photo and signature size is required for SSC, UPSC, and IBPS exams?',
        answer:
          'Most Indian portals (SSC, UPSC, IBPS, RRB) require passport photos between 20KB and 50KB in JPG format, and scanned signatures between 10KB and 20KB.',
      },
      {
        question: 'How do I resize a passport photo to 20KB–50KB without pixelation?',
        answer:
          'Select 40KB or 50KB as your desired target size and keep JPG format active. Gyanvatsala iteratively selects the highest JPEG quality that stays strictly inside the KB boundary.',
      },
      {
        question: 'Can I resize my scanned signature to 10KB–20KB from mobile?',
        answer:
          'Yes! Select the 10KB or 20KB preset (or enter 15KB in custom Desired Size) directly from Chrome or Safari on your phone.',
      },
      {
        question: 'Does this tool convert PNG/WebP screenshots into JPG for govt websites?',
        answer:
          'Yes. Setting Output Format to JPEG automatically converts PNG and WebP files into clean JPGs required by NIC and NTA forms.',
      },
      {
        question: 'Are my personal IDs or passport photos uploaded to any cloud server?',
        answer:
          'Never. Compression runs inside your own browser RAM with zero server uploads, protecting sensitive student identity records.',
      },
    ],
    relatedLinks: RELATED_DEFAULTS,
  },

  'compress-pdf': {
    id: 'compress-pdf',
    route: '/pdf/compress-pdf',
    canonicalUrl: `${SITE_BASE_URL}/pdf/compress-pdf`,
    breadcrumbParent: { name: 'PDF Tools', href: '/pdf' },
    seoTitle: 'Compress PDF Online Free – No Watermark, No Sign-Up',
    metaDescription:
      'Reduce PDF file size online without losing readability. Shrink large PDF documents in KB/MB for SSC, UPSC, email, and college portals cleanly with zero server uploads.',
    h1: 'Compress PDF — Reduce PDF File Size Online',
    subtitle:
      'Shrink oversized PDFs for email attachments, SSC/UPSC exam portals, and academic uploads in seconds while keeping pages legible and completely private.',
    keywords: [
      'compress pdf',
      'reduce pdf file size',
      'pdf size reducer',
      'compress pdf under 100kb',
      'compress pdf to 100kb',
      'compress pdf to 200kb',
      'shrink pdf online free',
      'pdf compressor',
      'compres pdf',
      'comress pdf',
      'reduce pdf size online',
    ],
    alternateNames: [
      'PDF Compressor',
      'PDF Size Reducer',
      'Compress PDF Under 100KB',
      'Shrink PDF Free',
    ],
    overview:
      'Large scanned PDFs and image-heavy reports quickly exceed portal and email attachment limits. Gyanvatsala’s Compress PDF engine optimizes embedded image resolution, object streams, and compression ratios directly in your browser.',
    highlights: [
      'Recommended and Extreme compression profiles for tight KB/MB upload caps',
      'Preserves sharp page dimensions and readable certificate text',
      'Zero watermarks & 100% browser-local processing for mark sheets, resumes, and tax PDFs',
    ],
    howToTitle: 'How to Reduce PDF File Size Online',
    howToSteps: [
      { name: 'Upload Large PDF', text: 'Drop any oversized PDF document or mark sheet into the workspace.' },
      { name: 'Choose Compression Profile', text: 'Pick Recommended or Extreme compression depending on your MB/KB portal goal.' },
      { name: 'Download Smaller PDF', text: 'Run compression and save your lightweight watermark-free PDF instantly.' },
    ],
    faqs: [
      {
        question: 'How much smaller will my compressed PDF be?',
        answer:
          'PDFs containing embedded scans or photos often shrink by 40% to 80% depending on image density and chosen compression preset.',
      },
      {
        question: 'Can I compress mark sheet or certificate PDFs under 100KB or 200KB?',
        answer:
          'Yes! Select Extreme Compression in settings (or use our dedicated Compress PDF Under 100KB page) to shrink heavy scans for strict portal upload caps.',
      },
      {
        question: 'Are compressed PDFs safe for official exam and university submissions?',
        answer:
          'Yes. Files never leave your computer during local compression and exports carry zero added watermarks.',
      },
      {
        question: 'Will QR codes or stamps on my certificate remain scannable?',
        answer:
          'Recommended mode preserves crisp clarity for stamps and QR codes while still dramatically cutting redundant PDF stream bloat.',
      },
      {
        question: 'Does Compress PDF work on mobile phones without installing an app?',
        answer:
          'Yes. It runs directly in mobile browsers on Android and iOS with zero sign-up required.',
      },
    ],
    relatedLinks: RELATED_DEFAULTS,
  },

  'compress-pdf-under-100kb': {
    id: 'compress-pdf-under-100kb',
    route: '/compress-pdf-under-100kb',
    canonicalUrl: `${SITE_BASE_URL}/compress-pdf-under-100kb`,
    breadcrumbParent: { name: 'PDF Tools', href: '/pdf/compress-pdf' },
    seoTitle: 'Compress PDF Under 100KB Free – SSC, UPSC & College Portals',
    metaDescription:
      'Reduce PDF file size under 100KB cleanly without losing text readability. Built for SSC, UPSC, IBPS, NTA & university portal document uploads with zero server uploads.',
    h1: 'Compress PDF Under 100KB Online Free',
    subtitle:
      'Shrink mark sheets, caste/income certificates & exam portal PDFs under 100KB cleanly for SSC, UPSC, IBPS & college portals — 100% private in-browser processing.',
    keywords: [
      'compress pdf under 100kb',
      'reduce pdf size to 100kb for ssc upsc',
      'pdf compressor 100kb online free',
      'compress certificate pdf for college admission',
      'compress marksheet pdf 100kb',
    ],
    alternateNames: [
      'Compress PDF to 100KB',
      'SSC PDF Compressor 100KB',
      'UPSC PDF Size Reducer',
    ],
    overview:
      'Competitive exam websites and university admission portals across India frequently reject mark sheets, domicile certificates, or category certificates larger than 100KB or 200KB. Gyanvatsala shrinks scanned PDFs directly inside your browser while maintaining clear readability and zero watermarks.',
    highlights: [
      'Pre-selected Extreme Compression mode tuned for tight 100KB–200KB exam portal rules',
      'Preserves readable roll numbers, seals, and signatures cleanly',
      'Works completely offline in-browser—no uploads of sensitive Aadhaar or PAN PDFs',
      'Instant file preview and zero promotional watermarks',
    ],
    howToTitle: 'How to Compress a PDF Under 100KB in 3 Steps',
    howToSteps: [
      {
        name: 'Upload Your Mark Sheet or Certificate PDF',
        text: 'Select or drag your scanned PDF document directly from your phone or computer.',
      },
      {
        name: 'Keep Extreme Compression Selected',
        text: 'Our high-efficiency profile targets maximum KB savings suited for 100KB portal limits.',
      },
      {
        name: 'Download & Upload to Portal',
        text: 'Click Convert Now and download your lightweight watermark-free PDF instantly.',
      },
    ],
    faqs: [
      {
        question: 'How do I compress a PDF under 100KB for SSC, UPSC, or IBPS forms?',
        answer:
          'Upload your PDF above with Extreme Compression active and run compression. Because everything runs locally in your browser, you get a smaller PDF ready for portal upload in seconds.',
      },
      {
        question: 'Will my mark sheets or caste/income certificates become blurry?',
        answer:
          'Gyanvatsala balances downsampling and PDF stream optimization so important numbers, names, and stamps stay legible for verification.',
      },
      {
        question: 'Are Aadhaar cards, PAN PDFs, or admit cards uploaded to a server?',
        answer:
          'No. Compression executes locally in browser memory—files stay on your device with zero cloud uploads.',
      },
      {
        question: 'What if a multi-page certificate PDF is still over 100KB?',
        answer:
          'Consider splitting extra blank pages with Split PDF first, or extracting key pages and converting via Image Size Reducer (set exact 90KB) followed by JPG to PDF.',
      },
      {
        question: 'Does Gyanvatsala add any watermark to the compressed PDF?',
        answer:
          'Never. Every file exported from Gyanvatsala.in is 100% watermark-free and registration-free.',
      },
    ],
    relatedLinks: RELATED_DEFAULTS,
  },

  'merge-pdf': {
    id: 'merge-pdf',
    route: '/pdf/merge-pdf',
    canonicalUrl: `${SITE_BASE_URL}/pdf/merge-pdf`,
    breadcrumbParent: { name: 'PDF Tools', href: '/pdf' },
    seoTitle: 'Merge PDF Online Free – No Watermark, No Sign-Up',
    metaDescription:
      'Merge multiple PDF documents, 10th/12th mark sheets, and certificates into one clean PDF online free in your browser with zero uploads or watermarks.',
    h1: 'Merge PDF — Combine Multiple PDF Files Into One',
    subtitle:
      'Join invoices, 10th/12th mark sheets, certificates, and ID proofs into a single seamlessly ordered PDF right inside your browser.',
    keywords: [
      'merge pdf',
      'combine pdf files',
      'combine certificates into one pdf',
      'join pdf online free',
      'pdf combiner',
      'merge two pdfs',
      'merge marksheet pdf',
      'marge pdf',
      'merg pdf',
      'combain pdf',
    ],
    alternateNames: ['Combine PDF', 'Marge PDF', 'Join PDF Files', 'PDF Combiner'],
    overview:
      'Quickly combine two or dozens of PDF mark sheets, certificates, and reports into one structured document without uploading confidential records to third-party clouds.',
    highlights: [
      'Drag-and-drop sequence ordering before merging',
      'Preserves vector text, links, and original page orientation',
      'Zero watermarks & instant browser-local assembly',
    ],
    howToTitle: 'How to Merge PDF Files Together',
    howToSteps: [
      { name: 'Add Multiple PDFs', text: 'Select or drag all certificates or PDF files you want to combine.' },
      { name: 'Arrange File Order', text: 'Order files cleanly from 10th mark sheet / cover page to last.' },
      { name: 'Merge & Download', text: 'Click Convert Now to download one clean combined PDF file.' },
    ],
    faqs: [
      {
        question: 'How can I combine 10th, 12th mark sheets and certificates into one PDF?',
        answer:
          'Add all your certificate PDF files into the queue in your preferred sequence and click Convert Now to download one combined document ready for college counseling or HR portals.',
      },
      {
        question: 'Can I rearrange pages across multiple PDFs while merging?',
        answer:
          'Yes! For page-level drag-and-drop and alternating interleaving across PDFs, also try our Visual PDF Assembler.',
      },
      {
        question: 'Is there a watermark added when combining multiple PDFs?',
        answer:
          'No. Gyanvatsala.in never stamps watermarks onto merged certificates or official documents.',
      },
      {
        question: 'What if my merged PDF exceeds 1MB or 100KB?',
        answer:
          'Pass your downloaded merged PDF into our Compress PDF Under 100KB tool right after merging to shrink total file size cleanly.',
      },
      {
        question: 'Do merged files leave my device?',
        answer:
          'No. PDF merging executes privately inside your web browser memory via WebAssembly.',
      },
    ],
    relatedLinks: RELATED_DEFAULTS,
  },

  'split-pdf': {
    id: 'split-pdf',
    route: '/pdf/split-pdf',
    canonicalUrl: `${SITE_BASE_URL}/pdf/split-pdf`,
    breadcrumbParent: { name: 'PDF Tools', href: '/pdf' },
    seoTitle: 'Split PDF Pages Online Free — Extract Page Ranges Instantly',
    metaDescription:
      'Split PDF files by page range or extract every page into separate PDF documents online free with zero uploads.',
    h1: 'Split PDF — Separate Pages & Extract Ranges',
    subtitle:
      'Extract exact page ranges or split multi-page PDF files into standalone pages quickly inside your browser.',
    keywords: [
      'split pdf',
      'extract pdf pages',
      'separate pdf pages',
      'cut pdf online',
      'spilt pdf',
      'split pfd',
    ],
    alternateNames: ['Extract PDF Pages', 'Spilt PDF', 'Separate PDF Pages'],
    overview:
      'Break large manuals, e-books, or multi-document scans into clean individual pages or custom page ranges without uploading private data.',
    highlights: [
      'Extract specific page ranges (e.g., 1-5, 8, 10-12) or split every page individually',
      'Download clean PDF outputs or bundled ZIP archive',
      '100% browser-based privacy',
    ],
    howToTitle: 'How to Split a PDF Online',
    howToSteps: [
      { name: 'Load PDF', text: 'Select the multi-page PDF document from your device.' },
      { name: 'Specify Page Ranges', text: 'Choose Split All Pages or enter exact page ranges.' },
      { name: 'Download Extracted PDFs', text: 'Export separated pages immediately with zero server uploads.' },
    ],
    faqs: [
      {
        question: 'Can I extract just specific pages like pages 2 to 5?',
        answer:
          'Yes. Enter custom page ranges like 2-5 or single page numbers to extract only what you need.',
      },
    ],
    relatedLinks: RELATED_DEFAULTS,
  },

  'pdf-to-word': {
    id: 'pdf-to-word',
    route: '/pdf/pdf-to-word',
    canonicalUrl: `${SITE_BASE_URL}/pdf/pdf-to-word`,
    breadcrumbParent: { name: 'PDF Tools', href: '/pdf' },
    seoTitle: 'PDF to Word Converter Free — Convert PDF to Editable DOCX',
    metaDescription:
      'Convert PDF to editable Microsoft Word (DOCX) online free while preserving paragraphs, fonts, and data tables cleanly in-browser.',
    h1: 'PDF to Word Converter — Export Editable DOCX',
    subtitle:
      'Extract text, headings, and tables from PDF documents into editable Microsoft Word DOCX files right inside your browser.',
    keywords: [
      'pdf to word',
      'convert pdf to word',
      'pdf to docx online free',
      'pdf to doc',
      'pdf to wrod',
      'editable word from pdf',
    ],
    alternateNames: ['PDF to DOCX', 'PDF to Wrod', 'Convert PDF to Word Free'],
    overview:
      'Turn static PDFs into editable Word documents without uploading contracts or resumes to remote servers.',
    highlights: [
      'Reconstructs headings, body paragraphs, and tabular structures cleanly into DOCX',
      'Fast in-browser parsing and ZIP/DOCX download',
      'Zero uploads and zero watermarks',
    ],
    howToTitle: 'How to Convert PDF to Word DOCX',
    howToSteps: [
      { name: 'Upload PDF', text: 'Choose the PDF file you want to convert into Microsoft Word.' },
      { name: 'Start Conversion', text: 'Click Convert Now to extract structure and generate DOCX.' },
      { name: 'Open in Word or Google Docs', text: 'Download your editable .docx file cleanly.' },
    ],
    faqs: [
      {
        question: 'Can I edit the resulting DOCX file in Microsoft Word or Google Docs?',
        answer:
          'Yes. The generated file is standard Office Open XML (.docx), compatible with Microsoft Word, Google Docs, and LibreOffice Writer.',
      },
    ],
    relatedLinks: RELATED_DEFAULTS,
  },

  'word-to-pdf': {
    id: 'word-to-pdf',
    route: '/pdf/word-to-pdf',
    canonicalUrl: `${SITE_BASE_URL}/pdf/word-to-pdf`,
    breadcrumbParent: { name: 'PDF Tools', href: '/pdf' },
    seoTitle: 'Word to PDF Converter Free — Convert DOCX to PDF Online',
    metaDescription:
      'Convert Word (DOC, DOCX) documents into clean, printable PDF files online free directly in your browser.',
    h1: 'Word to PDF Converter — DOCX & DOC to PDF',
    subtitle:
      'Convert Microsoft Word resumes, letters, and reports into consistent cross-device PDF files cleanly in your browser.',
    keywords: [
      'word to pdf',
      'docx to pdf',
      'doc to pdf',
      'convert word to pdf online',
      'wrod to pdf',
      'word to pfd',
    ],
    alternateNames: ['DOCX to PDF', 'DOC to PDF', 'Wrod to PDF'],
    overview:
      'Ensure your formatting stays locked before sharing resumes or official letters by converting DOCX files into crisp PDF documents privately.',
    highlights: [
      'Preserves typography, headings, lists, and clean A4 pagination',
      'Zero external document retention — 100% browser processing',
    ],
    howToTitle: 'How to Convert Word DOCX to PDF',
    howToSteps: [
      { name: 'Upload Word File', text: 'Drop your .docx or .doc file into the converter.' },
      { name: 'Convert to PDF', text: 'Click Convert Now to render your formatted PDF pages.' },
      { name: 'Save PDF', text: 'Download your ready-to-share PDF document.' },
    ],
    faqs: [
      {
        question: 'Does Word to PDF work without Microsoft Office installed?',
        answer:
          'Yes. Our browser converter parses DOCX formatting directly without requiring Word or Office 365.',
      },
    ],
    relatedLinks: RELATED_DEFAULTS,
  },

  'pdf-to-jpg': {
    id: 'pdf-to-jpg',
    route: '/pdf/pdf-to-jpg',
    canonicalUrl: `${SITE_BASE_URL}/pdf/pdf-to-jpg`,
    breadcrumbParent: { name: 'PDF Tools', href: '/pdf' },
    seoTitle: 'PDF to JPG Converter Free (300 DPI) – No Watermark, No Sign-Up',
    metaDescription:
      'Convert every page of a PDF into high-resolution JPG or PNG images online free in your browser.',
    h1: 'PDF to JPG / PNG Converter — Export High-DPI Images',
    subtitle:
      'Render PDF pages as sharp JPG or PNG images with selectable DPI resolution and instant ZIP download.',
    keywords: [
      'pdf to jpg',
      'pdf to png',
      'pdf to image',
      'pdf to img',
      'convert pdf pages to jpg',
      'pdf to jpeg free',
    ],
    alternateNames: ['PDF to Image', 'PDF to IMG', 'PDF to PNG'],
    overview:
      'Convert slides, flyers, certificates, or PDF pages into high-resolution images for presentations and social sharing.',
    highlights: [
      'Export crisp JPG or lossless PNG files at customizable DPI',
      'Download individual page images or a single ZIP archive',
    ],
    howToTitle: 'How to Convert PDF Pages to JPG or PNG',
    howToSteps: [
      { name: 'Select PDF', text: 'Upload the PDF file whose pages you want as images.' },
      { name: 'Pick JPG or PNG & DPI', text: 'Choose image format and quality resolution.' },
      { name: 'Download Images', text: 'Save individual rendered pages or one bundled ZIP.' },
    ],
    faqs: [
      {
        question: 'Can I choose PNG instead of JPG?',
        answer: 'Yes, you can select JPEG or lossless PNG format before running conversion.',
      },
      {
        question: 'How sharp is the resolution when converting PDF pages to JPG?',
        answer:
          'You can select high-DPI output (up to 300 DPI) so mark sheet text, QR codes, and charts remain clear when shared or printed.',
      },
      {
        question: 'Can I convert a multi-page PDF into separate JPG files at once?',
        answer:
          'Yes. Every page renders into its own high-resolution image, downloadable individually or bundled inside a single ZIP file.',
      },
      {
        question: 'Does PDF to JPG work on mobile without an app?',
        answer:
          'Yes. All page rendering runs inside Chrome, Safari, or Edge right in your browser without uploads or installations.',
      },
      {
        question: 'Can I compress the extracted JPG under 100KB afterwards?',
        answer:
          'Yes! Use our Image Size Reducer or Gov Exam Resizer right after exporting to shrink any extracted page to 20KB, 50KB, or 100KB.',
      },
    ],
    relatedLinks: RELATED_DEFAULTS,
  },

  'pdf-assembler': {
    id: 'pdf-assembler',
    route: '/tools/pdf-assembler',
    canonicalUrl: `${SITE_BASE_URL}/tools/pdf-assembler`,
    breadcrumbParent: { name: 'PDF Tools', href: '/pdf' },
    seoTitle: 'Visual PDF Assembler — Reorder, Rotate & Merge PDF Pages',
    metaDescription:
      'Combine PDFs and visually drag, reorder, rotate, duplicate, or delete individual pages inside an interactive page grid.',
    h1: 'Visual PDF Assembler — Reorder, Rotate & Combine Pages',
    subtitle:
      'See thumbnails of every page across multiple PDFs and visually sort, rotate, remove, or merge them cleanly.',
    keywords: [
      'pdf assembler',
      'reorder pdf pages',
      'organize pdf pages online',
      'rearrange pdf',
      'combine and sort pdf pages',
    ],
    alternateNames: ['PDF Page Organizer', 'Rearrange PDF Pages'],
    overview:
      'Inspect multi-document binders side by side, drag thumbnails into the exact order you want, fix rotated scans, and export one clean PDF.',
    highlights: [
      'Visual thumbnail binder across multiple uploaded PDFs and images',
      'Rotate 90/180 degrees, duplicate, delete, and interleave pages',
    ],
    howToTitle: 'How to Visually Reorder & Assemble PDFs',
    howToSteps: [
      { name: 'Add PDFs or Images', text: 'Load one or several documents into the assembler canvas.' },
      { name: 'Drag & Organize Pages', text: 'Reorder, rotate, or delete individual thumbnails effortlessly.' },
      { name: 'Export Combined PDF', text: 'Save your newly ordered PDF in seconds.' },
    ],
    faqs: [
      {
        question: 'Can I mix images and PDF pages together?',
        answer: 'Yes! You can drop PDFs alongside JPG/PNG images and arrange every page in sequence.',
      },
    ],
    relatedLinks: RELATED_DEFAULTS,
  },

  'canvas-editor': {
    id: 'canvas-editor',
    route: '/tools/canvas-editor',
    canonicalUrl: `${SITE_BASE_URL}/tools/canvas-editor`,
    breadcrumbParent: { name: 'PDF Tools', href: '/pdf' },
    seoTitle: 'Document Layout Canvas Editor — Snap Alignment & Text Blocks',
    metaDescription:
      'Interactive A4 document layout editor with draggable text rows, magnetic snap alignment guides, inline formatting, and keyboard nudging.',
    h1: 'Interactive Document Canvas Editor with Smart Snap Guides',
    subtitle:
      'Drag text rows freely across an A4 layout canvas with temporary dotted alignment guides, inline formatting, and 1px/10px keyboard nudging.',
    keywords: [
      'document canvas editor',
      'snap alignment text editor',
      'resume layout editor',
      'drag text row alignment guides',
    ],
    alternateNames: ['A4 Document Canvas Editor', 'Smart Snap Text Editor'],
    overview:
      'Design and refine structured resume and document rows visually on an A4 canvas with smooth pointer-captured dragging and smart dotted snap alignment guides.',
    highlights: [
      'Magnetic snapping to sibling block edges, centers, and page centerlines',
      'Floating contextual formatting bar with bold, italic, size, color, and duplicate',
    ],
    howToTitle: 'How to Arrange Document Rows on Canvas',
    howToSteps: [
      { name: 'Click Any Text Block', text: 'Select a row to reveal formatting controls and bounds.' },
      { name: 'Drag or Nudge Position', text: 'Move freely with mouse pointer while temporary blue snap guides align rows.' },
      { name: 'Double-Click to Edit Text', text: 'Edit inline wording or add and duplicate rows instantly.' },
    ],
    faqs: [
      {
        question: 'Do the dotted alignment lines show up in exported output?',
        answer: 'No, snap alignment guides are temporary visual helpers visible only while dragging.',
      },
    ],
    relatedLinks: RELATED_DEFAULTS,
  },

  'resize-photo-signature-for-ssc-cgl': {
    id: 'resize-photo-signature-for-ssc-cgl',
    route: '/resize-photo-signature-for-ssc-cgl',
    canonicalUrl: `${SITE_BASE_URL}/resize-photo-signature-for-ssc-cgl`,
    breadcrumbParent: { name: 'Gov Exam Image Resizer', href: '/resize-image-for-gov-exam' },
    seoTitle: 'Resize Photo & Signature for SSC CGL, CHSL, MTS (20KB–50KB) Free',
    metaDescription:
      'Resize passport photo (3.5 cm x 4.5 cm, 20KB–50KB baseline JPG) and signature (4.0 cm x 2.0 cm, 10KB–20KB) for SSC CGL, CHSL, MTS, GD, and OTR privately in-browser.',
    h1: 'Resize Photo & Signature for SSC CGL, CHSL & MTS Forms',
    subtitle:
      'Pre-tuned to SSC official notice specs: 3.5 cm x 4.5 cm passport photo (20KB–50KB) and 4.0 cm x 2.0 cm signature (10KB–20KB) in standard baseline JPG — zero watermarks & zero server uploads.',
    keywords: [
      'resize photo and signature for ssc cgl',
      'ssc cgl photo size 20kb to 50kb',
      'ssc chsl signature size 10kb to 20kb',
      'ssc otr photo resizer 3.5 x 4.5 cm',
      'ssc mts gd image size reducer',
    ],
    alternateNames: [
      'SSC CGL Photo Resizer 20KB–50KB',
      'SSC Signature Compressor 10KB–20KB',
      'SSC OTR Image Converter',
    ],
    overview:
      'Staff Selection Commission (SSC OTR, CGL, CHSL, MTS, CPO, and GD Constable) portals strictly reject photographs outside 20KB–50KB (~3.5 cm width x 4.5 cm height) or blurred signatures outside 10KB–20KB (~4.0 cm x 2.0 cm) in baseline JPEG format. Gyanvatsala processes your photos completely locally in browser RAM so sensitive candidate files stay private and never carry watermarks.',
    highlights: [
      'Official SSC CGL / CHSL dimensions & weights: 20KB–50KB Photo & 10KB–20KB Signature',
      'Exports baseline JPG compatible with SSC OTR (`ssc.gov.in`) without rejection',
      'Instant PNG/WebP screenshot conversion to clean white-background JPG',
      'Zero sign-up, zero watermarks, and 100% browser-local privacy',
    ],
    howToTitle: 'How to Prepare SSC CGL Photo & Signature in 3 Steps',
    howToSteps: [
      {
        name: 'Select SSC Photo or White-Paper Signature',
        text: 'Upload your straight-facing photo or black-ink signature image from mobile or desktop.',
      },
      {
        name: 'Pick SSC Target Size (20KB–50KB or 10KB–20KB)',
        text: 'Click 50 KB or type 40 KB for your SSC photograph, or choose 10 KB–20 KB for your signature.',
      },
      {
        name: 'Download SSC-Ready Baseline JPG',
        text: 'Click Compress & Reduce Now and upload directly to ssc.gov.in OTR or application forms.',
      },
    ],
    faqs: [
      {
        question: 'What is the official SSC CGL / CHSL photo size and dimensions?',
        answer:
          'SSC forms require a recent color photograph in JPG/JPEG format sized between 20KB and 50KB, with standard 3.5 cm (width) x 4.5 cm (height) proportions, plain light background, and clearly visible ears and eyes.',
      },
      {
        question: 'What is the exact SSC signature size limit?',
        answer:
          'SSC requires a clear horizontal signature (black or dark blue ink on plain white paper) measuring roughly 4.0 cm x 2.0 cm in JPG/JPEG format strictly between 10KB and 20KB.',
      },
      {
        question: 'Why does ssc.gov.in reject my compressed photo even under 50KB?',
        answer:
          'Common reasons are PNG/WebP extension instead of .jpg, excessive dimension shrinkage making facial features blurry, or very low (<20KB) file size. Set target size around 35KB–45KB and keep output format set to JPEG.',
      },
      {
        question: 'Should spectacles or caps be worn in the SSC CGL photo?',
        answer:
          'No. SSC official guidelines instruct applicants to avoid caps, dark glasses, and spectacles (even clear-lens glasses can cause glare rejection).',
      },
      {
        question: 'Are my SSC candidate photos stored on your servers?',
        answer:
          'Never. Processing happens purely inside your local browser memory via HTML5 Canvas with zero external file uploads.',
      },
    ],
    relatedLinks: RELATED_DEFAULTS,
  },

  'compress-pdf-under-200kb-for-upsc': {
    id: 'compress-pdf-under-200kb-for-upsc',
    route: '/compress-pdf-under-200kb-for-upsc',
    canonicalUrl: `${SITE_BASE_URL}/compress-pdf-under-200kb-for-upsc`,
    breadcrumbParent: { name: 'Compress PDF Tools', href: '/pdf/compress-pdf' },
    seoTitle: 'Compress PDF Under 200KB for UPSC DAF, CSE & OTR Online Free',
    metaDescription:
      'Compress 10th matriculation, degree, caste/EWS certificates & ID proof PDFs strictly under 200KB for UPSC CSE Prelims, Mains DAF, NDA & CDS portals cleanly in-browser.',
    h1: 'Compress PDF Under 200KB for UPSC OTR, Prelims & DAF',
    subtitle:
      'Keep UPSC age-proof (10th mark sheet), degree & category certificates under 200KB–300KB with readable seals and zero watermarks — 100% locally in your browser.',
    keywords: [
      'compress pdf under 200kb for upsc',
      'upsc daf pdf compressor 200kb',
      'upsc otr document pdf size reducer',
      'compress upsc certificate pdf readable',
      'upsc cse nda cds pdf compressor free',
    ],
    alternateNames: [
      'UPSC DAF PDF Compressor <200KB',
      'UPSC OTR Certificate PDF Reducer',
      'Compress PDF Under 200KB India',
    ],
    overview:
      'UPSC OTR (One Time Registration), CSE Mains DAF-I/II, NDA, CDS, and ESE portals enforce strict PDF upload thresholds (typically between 20KB and 300KB per certificate, making <200KB the ideal safe target) and forbid password-locked or unreadable scans. Gyanvatsala shrinks heavy scanned certificates directly in browser WebAssembly while retaining crisp serial numbers and official stamps.',
    highlights: [
      'Extreme PDF compression profile calibrated to land safely under UPSC 200KB–300KB caps',
      'Preserves legible matriculation dates, degree seals, and certificate numbers',
      '100% private in-browser execution — sensitive Aadhaar, PAN & UPSC DAF docs never leave your PC',
      'Zero watermarks and zero sign-up walls',
    ],
    howToTitle: 'How to Compress UPSC Certificate PDFs Under 200KB',
    howToSteps: [
      {
        name: 'Add Your Scanned UPSC Certificate PDF',
        text: 'Drop your 10th certificate, graduation degree, caste/EWS certificate, or photo ID PDF.',
      },
      {
        name: 'Run Extreme Compression Profile',
        text: 'Pre-selected Extreme Compression compacts embedded image streams while preserving readable typography.',
      },
      {
        name: 'Verify Preview & Download PDF',
        text: 'Inspect final byte size and readability cleanly before uploading to upsconline.nic.in.',
      },
    ],
    faqs: [
      {
        question: 'What is the maximum PDF file size allowed on UPSC OTR and DAF portals?',
        answer:
          'Depending on the specific UPSC examination portal (CSE Prelims ID, Mains DAF-I/II certificates, CDS/NDA), supporting PDFs generally must be between 20KB and 300KB (with <200KB ensuring smooth upload without validation timeout).',
      },
      {
        question: 'Why does upsconline.nic.in reject my compressed PDF?',
        answer:
          'Ensure the file has zero password protection (use Unlock PDF first if needed), stays cleanly within 20KB–300KB, and avoid scanning at blurry resolutions below 100 DPI.',
      },
      {
        question: 'Will my 10th matriculation DOB and roll number stay readable under 200KB?',
        answer:
          'Yes. Compacting redundant PDF metadata streams and tuning image compression keeps dates, signatures, and registrar stamps clearly legible.',
      },
      {
        question: 'What if a multi-page UPSC DAF certificate stays larger than 200KB?',
        answer:
          'Remove unneeded cover sheets using Split PDF first, or extract pages as grayscale images before recombining via JPG to PDF.',
      },
      {
        question: 'Is uploading confidential UPSC DAF documents here safe?',
        answer:
          'Yes. Gyanvatsala processes the PDF locally inside your browser sandbox with zero external cloud transmission.',
      },
    ],
    relatedLinks: RELATED_DEFAULTS,
  },

  'neet-passport-photo-maker-with-name-and-date': {
    id: 'neet-passport-photo-maker-with-name-and-date',
    route: '/neet-passport-photo-maker-with-name-and-date',
    canonicalUrl: `${SITE_BASE_URL}/neet-passport-photo-maker-with-name-and-date`,
    breadcrumbParent: { name: 'Gov Exam Image Resizer', href: '/resize-image-for-gov-exam' },
    seoTitle: 'NEET UG Passport Photo Maker with Name & Date (10KB–200KB JPG) Free',
    metaDescription:
      'Add Candidate Name & Date of Photograph on a white bottom strip and compress NEET UG / NTA passport photos strictly between 10KB and 200KB in JPG format — free & private.',
    h1: 'NEET Passport Photo Maker with Name & Date',
    subtitle:
      'Stamp your Name & Date of Photograph (DOP) on a clean white strip and resize to 10KB–200KB baseline JPG for NTA NEET UG & JEE portals — 100% locally in your browser.',
    keywords: [
      'neet passport photo maker with name and date',
      'add name and date on photo for neet',
      'neet ug photo size 10kb to 200kb jpg',
      'nta neet passport photo strip generator',
      'exam photo date stamper free online',
    ],
    alternateNames: [
      'NEET Photo with Name & Date Generator',
      'NTA NEET UG Photo Resizer 10KB–200KB',
      'Add Date on Passport Photo Free',
    ],
    overview:
      'NTA NEET UG application guidelines recommend a clear white-background color photograph (80% visible face, ears visible, no mask or goggles) carrying a clean white bottom caption strip with Candidate Name and Date of Photograph (DOP), saved strictly in JPG format between 10KB and 200KB for passport size (or 10KB–200KB for 4"x6" postcard upload). Gyanvatsala stamps your Name and DOP bar cleanly and compresses to exact KB limits right inside your browser.',
    highlights: [
      'Instant bottom white slate strip stamping Candidate Name & DOP date cleanly',
      'Precision KB targetting calibrated for NTA NEET UG passport (10KB–200KB JPG) limits',
      'Automatically outputs standard baseline JPEG compatible with exams.nta.ac.in',
      'Zero watermarks, zero sign-up, and 100% in-browser privacy for student photos',
    ],
    howToTitle: 'How to Add Name & Date on NEET Passport Photo',
    howToSteps: [
      {
        name: 'Enter Candidate Name & Photo Date (DOP)',
        text: 'Type your full name (uppercase) and Date of Photograph cleanly inside the Name & Date Strip box above.',
      },
      {
        name: 'Upload Your White-Background Portrait',
        text: 'Select or drag your passport photo (or 4x6 postcard photo) in JPG, PNG, or WebP format.',
      },
      {
        name: 'Pick Target KB (10KB–200KB) & Download JPG',
        text: 'Keep 100 KB (well inside NTA 10KB–200KB range) or set custom KB and click Compress & Reduce Now.',
      },
    ],
    faqs: [
      {
        question: 'What are the official NEET UG passport photo requirements?',
        answer:
          'NTA requires a recent color passport photograph (taken against a white background showing ~80% face with both ears visible) in JPG/JPEG format sized between 10KB and 200KB, typically featuring a clear white bottom slate with Candidate Name and Date of taking the photograph.',
      },
      {
        question: 'Does the postcard size (4" x 6") photo for NEET also use 10KB–200KB?',
        answer:
          'Yes! NTA normally specifies 10KB–200KB in JPG/JPEG for both passport (3.5 cm x 4.5 cm) and postcard (4 inch x 6 inch) photographs, with white background and name/date clarity.',
      },
      {
        question: 'Can I still use a photo without Name & Date if my current NEET notice makes it optional?',
        answer:
          'Yes—simply uncheck "Enable Strip" or leave Name/Date fields blank above to resize cleanly between 10KB and 200KB JPG without adding text.',
      },
      {
        question: 'What date format should I write under DOP on exam photos?',
        answer:
          'Use clear DD-MM-YYYY formatting (matching your application submission window) in dark bold text on a plain white strip.',
      },
      {
        question: 'Are NEET candidate photos stored online after generation?',
        answer:
          'No. Canvas caption stamping and JPEG compression run exclusively in your local browser RAM with zero server uploads.',
      },
    ],
    relatedLinks: RELATED_DEFAULTS,
  },
  'scan-studio': {
    id: 'scan-studio',
    route: '/scan-studio',
    canonicalUrl: `${SITE_BASE_URL}/scan-studio`,
    breadcrumbParent: { name: 'All Tools', href: '/pdf' },
    seoTitle: 'Scan Studio — Make PDF Look Scanned Online Free (No Watermark)',
    metaDescription:
      'Make clean digital PDFs and images look physically scanned with realistic paper grain, subtle rotational tilt, photocopier contrast, and noise locally in your browser.',
    h1: 'Scan Studio — Make PDF & Images Look Scanned Online',
    subtitle:
      'Transform born-digital PDFs and certificates into realistic analog scanner output with adjustable skew, toner grain, and paper warmth—100% offline in your browser.',
    keywords: [
      'make PDF look scanned',
      'look scanned online',
      'scan effect generator',
      'photocopier effect PDF',
      'scan pdf online free',
      'scanner simulator',
      'realistic scan PDF',
      'Gyanvatsala Scan Studio',
    ],
    alternateNames: ['LookScanned Alternative', 'Make PDF Look Scanned', 'Scan Effect PDF Generator'],
    overview:
      'Scan Studio FX replicates flatbed scanner optics right inside your browser canvas without printing and re-scanning paper. Adjust rotational jitter, paper texture warmth, border shadow, contrast, and DPI resolution for multi-page PDFs with zero server uploads.',
    highlights: [
      'Realistic flatbed scanner paper texture, edge vignetting, and subtle page tilt',
      'Export multi-page scanned PDFs or high-res PNG/JPG page archives privately',
      'Works 100% client-side in WebAssembly—your confidential agreements never leave your device',
    ],
    howToTitle: 'How to Make a PDF Look Scanned Without Printing',
    howToSteps: [
      {
        name: 'Upload PDF or Document Images',
        text: 'Drop your digital PDF, signed contract, or document image into Scan Studio.',
      },
      {
        name: 'Tune Scanner Optics & Tilt',
        text: 'Customize paper texture, subtle rotational skew, contrast, and toner noise live.',
      },
      {
        name: 'Export Scanned PDF',
        text: 'Generate and download your realistic scanned PDF directly without watermarks.',
      },
    ],
    faqs: [
      {
        question: 'How can I make a PDF look scanned without using a printer?',
        answer:
          'Upload your PDF to Gyanvatsala Scan Studio, choose a scanner preset or fine-tune tilt and paper grain, and export a realistic scanned PDF in seconds.',
      },
      {
        question: 'Is Scan Studio safe for confidential legal or financial documents?',
        answer:
          'Yes. Rendering, rotation, noise filters, and PDF re-assembly execute exclusively inside your local browser memory with zero file uploads.',
      },
      {
        question: 'Can I customize page tilt, blur, and black-and-white photocopier look?',
        answer:
          'Yes. You can toggle grayscale photocopier mode, adjust DPI clarity, tweak contrast/brightness, and randomize slight page rotation per page.',
      },
      {
        question: 'Does Gyanvatsala add any watermark to scanned PDFs?',
        answer:
          'No. Every scanned PDF downloaded from Scan Studio is completely clean and watermark-free.',
      },
    ],
    relatedLinks: RELATED_DEFAULTS,
  },
  'image-converter': {
    id: 'image-converter',
    route: '/image-converter',
    canonicalUrl: `${SITE_BASE_URL}/image-converter`,
    breadcrumbParent: { name: 'All Tools', href: '/workspace' },
    seoTitle: 'Online Image Converter — WebP, PNG, JPG, SVG & Resize Studio',
    metaDescription:
      'Convert images between JPG, PNG, WebP, BMP, and SVG or convert images to PDF online for free. Batch resize, crop, and optimize privately in your browser.',
    h1: 'Online Image Converter, Resizer & Cropper — JPG, PNG, WebP & PDF',
    subtitle:
      'Fast batch image format converter, pixel dimension resizer, and PDF creator running locally inside your browser without uploading photos.',
    keywords: [
      'image converter',
      'convert image online',
      'webp to png',
      'png to jpg',
      'jpg to webp',
      'resize image pixels',
      'crop image online',
      'batch image converter',
      'Gyanvatsala',
    ],
    alternateNames: ['Convert Image Online', 'WebP PNG JPG Converter', 'Batch Image Converter'],
    overview:
      'Convert transparent PNGs, modern WebP assets, and mobile JPEGs across formats in batches or turn multiple images into PDF documents cleanly using hardware-accelerated HTML5 Canvas.',
    highlights: [
      'Convert between JPG, PNG, WebP, BMP, and SVG in a single batch workflow',
      'Pair format conversion with KB compression or pixel resizing for web and portals',
      'Zero server uploads—instant browser conversion with full color fidelity',
    ],
    howToTitle: 'How to Convert & Resize Images Online Free',
    howToSteps: [
      {
        name: 'Choose Format or Conversion Card',
        text: 'Select Image Converter, Image Size Reducer, or JPG to PDF from the hub.',
      },
      {
        name: 'Select Photos or Batch Images',
        text: 'Load one or more JPG, PNG, WebP, or SVG files directly from your device.',
      },
      {
        name: 'Convert & Download Instantly',
        text: 'Export individual converted images or bundle multiple outputs into a ZIP archive.',
      },
    ],
    faqs: [
      {
        question: 'Can I convert WebP or PNG photos to baseline JPG for upload forms?',
        answer:
          'Yes. Gyanvatsala converts WebP and PNG files into universal baseline JPEG format compatible with all Indian government and job portals.',
      },
      {
        question: 'Does batch image conversion upload my photos to a server?',
        answer:
          'No. All image decoding and encoding runs locally inside your browser canvas.',
      },
      {
        question: 'How do I shrink an image below 50KB or 20KB after converting?',
        answer:
          'Open our Image Size Reducer tool linked directly from the hub and enter your exact KB target.',
      },
    ],
    relatedLinks: RELATED_DEFAULTS,
  },
  'image-tools': {
    id: 'image-tools',
    route: '/image-tools',
    canonicalUrl: `${SITE_BASE_URL}/image-tools`,
    breadcrumbParent: { name: 'All Tools', href: '/workspace' },
    seoTitle: 'Image Studio — Passport Photo Maker, EXIF Remover, Crop & Compress',
    metaDescription:
      'Free online Image Studio to compress photos in KB, crop passport photos for India/US visas, inspect and strip EXIF GPS metadata, resize, and rotate privately.',
    h1: 'Image Studio — Compress KB, Passport Photo Maker, Crop & EXIF Privacy',
    subtitle:
      'All-in-one browser image workbench for passport photos, EXIF GPS metadata removal, batch pixel resizing, cropping, and exact KB compression.',
    keywords: [
      'image tools',
      'passport photo maker online',
      'exif remover',
      'remove GPS metadata from photo',
      'crop passport photo',
      'image resizer online',
      'batch image compressor',
      'Gyanvatsala',
    ],
    alternateNames: ['Gyanvatsala Image Studio', 'Passport Photo & EXIF Tool', 'Browser Image Editor'],
    overview:
      'Edit and prepare photos locally in one lightweight workspace: switch between KB compression, passport size templates, EXIF camera/location stripping, rotation, screenshot beautification, and bulk ZIP exports.',
    highlights: [
      'Built-in passport size presets and custom millimeter/inch crop templates',
      'EXIF Privacy Inspector strips camera serial, timestamp, and GPS location tags',
      '100% browser-based processing—personal photos never leave your device',
    ],
    howToTitle: 'How to Edit, Crop & Clean Images in Image Studio',
    howToSteps: [
      {
        name: 'Drop Your Image Queue',
        text: 'Drag one or multiple photos onto the dropzone inside Image Studio.',
      },
      {
        name: 'Pick Resize, Passport, Crop, or EXIF Tool',
        text: 'Choose the adjustment tab in the right sidebar to preview edits live.',
      },
      {
        name: 'Download Clean Output',
        text: 'Export single edited images, multi-file ZIP archives, or combined PDFs.',
      },
    ],
    faqs: [
      {
        question: 'Can I remove GPS location and EXIF metadata before sharing photos?',
        answer:
          'Yes. Use the Metadata panel inside Image Studio to inspect existing EXIF tags and export a clean photo with location data stripped.',
      },
      {
        question: 'Does Image Studio include Indian passport and exam photo templates?',
        answer:
          'Yes. Switch to the Passport panel or use our dedicated Gov Exam Photo & Signature Resizer presets.',
      },
      {
        question: 'Are photos uploaded to any cloud server during editing?',
        answer:
          'Never. Every crop, resize, compress, and metadata strip runs completely offline in browser memory.',
      },
    ],
    relatedLinks: RELATED_DEFAULTS,
  },
};

// Build fallback SEO profiles for every remaining tool in ALL_PDF_TOOLS cleanly
for (const tool of ALL_PDF_TOOLS) {
  if (!TOOL_SEO_PROFILES[tool.id]) {
    const cleanSlug = tool.id;
    const altSlugTypo = cleanSlug.replace('-', ' ');
    TOOL_SEO_PROFILES[tool.id] = {
      id: tool.id,
      route: `/pdf/${tool.id}`,
      canonicalUrl: `${SITE_BASE_URL}/pdf/${tool.id}`,
      breadcrumbParent: { name: 'PDF Tools', href: '/pdf' },
      seoTitle: `${tool.name} Online Free — Private Browser Tool`,
      metaDescription: `${tool.shortDesc} Free, fast, and 100% private in-browser ${tool.name} with zero server uploads.`,
      h1: `${tool.name} — Free Online & Private`,
      subtitle: `${tool.shortDesc} Runs 100% inside your browser without uploading files to external servers.`,
      keywords: [
        tool.name,
        `${tool.name} online`,
        `free ${tool.name}`,
        altSlugTypo,
        `${tool.fromFormat.toLowerCase()} to ${tool.toFormat.toLowerCase()}`,
        'private PDF tool',
        'zero upload PDF converter',
        'Gyanvatsala',
      ],
      alternateNames: [tool.name, `${tool.name} Free`, altSlugTypo],
      overview: `Use Gyanvatsala’s ${tool.name} tool directly inside your web browser to process ${tool.fromFormat} files into ${tool.toFormat} cleanly without sending confidential documents to remote servers.`,
      highlights: [
        `Supports ${tool.fromFormat} input and outputs clean ${tool.toFormat}`,
        'Instant client-side WebAssembly execution with zero file upload delays',
        'Clean results without intrusive watermarks',
      ],
      howToTitle: `How to Use ${tool.name} Online`,
      howToSteps: [
        { name: `Upload ${tool.fromFormat} File`, text: `Drag and drop your ${tool.fromFormat} file into the tool dropzone.` },
        { name: 'Adjust Tool Options', text: 'Select any page range, visual formatting, or quality preferences.' },
        { name: `Download ${tool.toFormat}`, text: 'Click Convert Now and download your output immediately.' },
      ],
      faqs: [
        {
          question: `Is ${tool.name} free and safe for confidential files?`,
          answer: `Yes. Gyanvatsala executes ${tool.name} directly in your browser memory so your documents are never transmitted to external servers.`,
        },
        {
          question: `What file formats work with ${tool.name}?`,
          answer: `This tool accepts ${tool.fromFormat} files and outputs ${tool.toFormat} directly in your browser.`,
        },
      ],
      relatedLinks: RELATED_DEFAULTS,
    };
  }
}

export const TOOL_SLUG_ALIASES: Record<string, string> = {
  // Image to PDF / IMG to PDF & common typos
  'img-to-pdf': 'jpg-to-pdf',
  'image-to-pdf': 'jpg-to-pdf',
  'images-to-pdf': 'jpg-to-pdf',
  'png-to-pdf': 'jpg-to-pdf',
  'jpeg-to-pdf': 'jpg-to-pdf',
  'photo-to-pdf': 'jpg-to-pdf',
  'photos-to-pdf': 'jpg-to-pdf',
  'pic-to-pdf': 'jpg-to-pdf',
  'picture-to-pdf': 'jpg-to-pdf',
  'imge-to-pdf': 'jpg-to-pdf',
  'img-to-pfd': 'jpg-to-pdf',
  'image-to-pfd': 'jpg-to-pdf',
  'jpg-to-pfd': 'jpg-to-pdf',
  'png-to-pfd': 'jpg-to-pdf',
  // PDF to Image variants
  'pdf-to-png': 'pdf-to-jpg',
  'pdf-to-img': 'pdf-to-jpg',
  'pdf-to-image': 'pdf-to-jpg',
  'pdf-to-images': 'pdf-to-jpg',
  'pdf-to-jpeg': 'pdf-to-jpg',
  // PDF Editor & typos
  'edit-pdf': 'pdf-editor',
  'pdf-editer': 'pdf-editor',
  'pdf-editr': 'pdf-editor',
  'eddit-pdf': 'pdf-editor',
  'edite-pdf': 'pdf-editor',
  'pdf-modifier': 'pdf-editor',
  // Compress / Merge / Split & short aliases / typos
  'compress': 'compress-pdf',
  'reduce-pdf': 'compress-pdf',
  'reduce-pdf-size': 'compress-pdf',
  'pdf-size-reducer': 'compress-pdf',
  'pdf-compressor': 'compress-pdf',
  'compres-pdf': 'compress-pdf',
  'comress-pdf': 'compress-pdf',
  'compress-pfd': 'compress-pdf',
  'merge': 'merge-pdf',
  'combine-pdf': 'merge-pdf',
  'join-pdf': 'merge-pdf',
  'marge-pdf': 'merge-pdf',
  'merg-pdf': 'merge-pdf',
  'merge-pfd': 'merge-pdf',
  'combain-pdf': 'merge-pdf',
  'split': 'split-pdf',
  'spilt-pdf': 'split-pdf',
  'splt-pdf': 'split-pdf',
  'extract-pdf-pages': 'split-pdf',
  'separate-pdf': 'split-pdf',
  'rotate': 'rotate-pdf',
  'edit': 'pdf-editor',
  'editor': 'pdf-editor',
  'pdfeditor': 'pdf-editor',
  'assembler': 'pdf-assembler',
  // Word / Excel / PPT & short aliases / typos
  'word': 'pdf-to-word',
  'docx': 'pdf-to-word',
  'pdf-to-docx': 'pdf-to-word',
  'pdf-to-doc': 'pdf-to-word',
  'pdf-to-wrod': 'pdf-to-word',
  'docx-to-pdf': 'word-to-pdf',
  'doc-to-pdf': 'word-to-pdf',
  'wrod-to-pdf': 'word-to-pdf',
  'word-to-pfd': 'word-to-pdf',
  'excel': 'pdf-to-excel',
  'xlsx': 'pdf-to-excel',
  'xlsx-to-pdf': 'excel-to-pdf',
  'xls-to-pdf': 'excel-to-pdf',
  'csv-to-pdf': 'excel-to-pdf',
  'pdf-to-xlsx': 'pdf-to-excel',
  'powerpoint': 'pdf-to-powerpoint',
  'ppt': 'pdf-to-powerpoint',
  'pptx': 'pdf-to-powerpoint',
  'pptx-to-pdf': 'powerpoint-to-pdf',
  'ppt-to-pdf': 'powerpoint-to-pdf',
  'pdf-to-pptx': 'pdf-to-powerpoint',
  'jpg': 'pdf-to-jpg',
  'png': 'pdf-to-jpg',
  'html': 'html-to-pdf',
  // Signature / Watermark / Lock / Rotate / Page Numbers / Utilities
  'sign': 'sign-pdf',
  'esign': 'sign-pdf',
  'esign-pdf': 'sign-pdf',
  'signature-pdf': 'sign-pdf',
  'add-signature-pdf': 'sign-pdf',
  'watermark': 'watermark-pdf',
  'watermak-pdf': 'watermark-pdf',
  'wartermark-pdf': 'watermark-pdf',
  'numbers': 'page-numbers',
  'page-number': 'page-numbers',
  'pagenumbers': 'page-numbers',
  'add-page-numbers': 'page-numbers',
  'protect': 'protect-pdf',
  'lock': 'protect-pdf',
  'encrypt': 'protect-pdf',
  'password': 'protect-pdf',
  'password-pdf': 'protect-pdf',
  'encrypt-pdf': 'protect-pdf',
  'lock-pdf': 'protect-pdf',
  'unlock': 'unlock-pdf',
  'decrypt': 'unlock-pdf',
  'unprotect': 'unlock-pdf',
  'remove-pdf-password': 'unlock-pdf',
  'decrypt-pdf': 'unlock-pdf',
  'delete': 'delete-pdf-pages',
  'delete-pages': 'delete-pdf-pages',
  'remove-pages': 'delete-pdf-pages',
  'remove-pdf-pages': 'delete-pdf-pages',
  'organize': 'organize-pdf',
  'reorder': 'organize-pdf',
  'rearrange': 'organize-pdf',
  'rearrange-pdf': 'organize-pdf',
  'reorder-pdf': 'organize-pdf',
  'extract': 'extract-images',
  'images': 'extract-images',
  'crop': 'crop-pdf',
  'flatten': 'flatten-pdf',
  'grayscale': 'grayscale-pdf',
  'greyscale': 'grayscale-pdf',
  'text': 'pdf-to-text',
  'txt': 'pdf-to-text',
  'pdf-to-txt': 'pdf-to-text',
  'pdfa': 'pdf-to-pdfa',
  'image-compressor': 'compress-image',
};

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[] = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const temp = dp[j];
      if (a[i - 1] === b[j - 1]) {
        dp[j] = prev;
      } else {
        dp[j] = 1 + Math.min(prev, dp[j], dp[j - 1]);
      }
      prev = temp;
    }
  }
  return dp[n];
}

/**
 * Resolves a slug inside `/pdf/[tool]` from known aliases or close spelling typos (edit distance <= 2).
 */
export function resolveCanonicalToolSlug(slug: string): string | null {
  const normalized = slug.trim().toLowerCase().replace(/_/g, '-');
  if (normalized === 'compress-image') {
    return 'compress-image';
  }
  if (ALL_PDF_TOOLS.some((t) => t.id === normalized)) {
    return normalized;
  }
  if (TOOL_SLUG_ALIASES[normalized]) {
    return TOOL_SLUG_ALIASES[normalized];
  }

  let bestId: string | null = null;
  let bestDist = Infinity;
  for (const tool of ALL_PDF_TOOLS) {
    const dist = levenshtein(normalized, tool.id);
    if (dist <= 2 && dist < bestDist) {
      bestDist = dist;
      bestId = tool.id;
    }
  }
  if (bestId) return bestId;

  for (const [alias, canonical] of Object.entries(TOOL_SLUG_ALIASES)) {
    const dist = levenshtein(normalized, alias);
    if (dist <= 2 && dist < bestDist) {
      bestDist = dist;
      bestId = canonical;
    }
  }
  return bestId;
}

const CLIENT_SEARCH_SYNONYMS: Record<string, string[]> = {
  'pdf-editor': ['edit pdf', 'pdf editer', 'eddit', 'text editor', 'modify', 'whiteout', 'annotate'],
  'jpg-to-pdf': ['img to pdf', 'imge to pdf', 'image to pdf', 'png to pdf', 'photo to pdf', 'pic to pdf', 'pfd'],
  'compress-image': ['img size reducer', 'image size reducer', 'reduce size', 'kb', 'mb to kb', 'reduser', 'compres', 'photo size', '50kb', '20kb', '100kb'],
  'resize-image': ['dimensions', 'width height', 'px', 'scale photo', 'resizer'],
  'compress-pdf': ['compres pdf', 'reduce pdf', 'shrink pdf', 'pdf size reducer', 'kb', 'mb'],
  'merge-pdf': ['marge pdf', 'combine pdf', 'join pdf', 'merg'],
  'split-pdf': ['spilt pdf', 'cut pdf', 'extract pages', 'separate'],
  'pdf-to-word': ['docx', 'doc', 'pdf to wrod'],
  'word-to-pdf': ['docx to pdf', 'wrod to pdf', 'doc to pdf'],
  'sign-pdf': ['signature', 'esign', 'sign'],
  'scan-studio': ['look scanned', 'photocopier', 'scanner effect', 'scan pdf'],
};

/**
 * Typo-tolerant query matcher for workspace & tool hub search inputs.
 */
export function matchesSeoQuery(toolId: string, textFields: string[], rawQuery: string): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;

  const extraTerms = [
    ...(CLIENT_SEARCH_SYNONYMS[toolId] || []),
    ...(TOOL_SEO_PROFILES[toolId]?.keywords || []),
    ...(TOOL_SEO_PROFILES[toolId]?.alternateNames || []),
  ];
  const haystack = [...textFields, ...extraTerms].join(' ').toLowerCase();
  if (haystack.includes(q)) return true;

  const queryTokens = q.split(/\s+/).filter(Boolean);
  const haystackWords = Array.from(new Set(haystack.split(/[^a-z0-9]+/).filter((w) => w.length >= 3)));

  return queryTokens.every((token) => {
    if (haystack.includes(token)) return true;
    if (token.length < 4) return false;
    const maxDist = token.length >= 7 ? 2 : 1;
    return haystackWords.some(
      (word) => Math.abs(word.length - token.length) <= maxDist && levenshtein(token, word) <= maxDist
    );
  });
}

export function getToolSeoProfile(id: string): ToolSeoProfile {
  if (id === 'compress-image') {
    return TOOL_SEO_PROFILES['image-size-reducer'];
  }
  return TOOL_SEO_PROFILES[id] || TOOL_SEO_PROFILES['pdf-editor'];
}

export function buildToolPageMetadata(profileId: string): Metadata {
  const seo = getToolSeoProfile(profileId);
  return {
    title: seo.seoTitle,
    description: seo.metaDescription,
    keywords: seo.keywords,
    authors: [{ name: 'Divyanshu Pratap Singh', url: 'https://github.com/divyanshu5357' }],
    alternates: {
      canonical: seo.canonicalUrl,
    },
    openGraph: {
      type: 'website',
      title: `${seo.seoTitle} | Gyanvatsala`,
      description: seo.metaDescription,
      url: seo.canonicalUrl,
      siteName: 'Gyanvatsala',
      images: [
        {
          url: 'https://www.gyanvatsala.in/opengraph-image',
          width: 1200,
          height: 630,
          alt: `${seo.h1} — Gyanvatsala`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${seo.seoTitle} | Gyanvatsala`,
      description: seo.metaDescription,
      images: ['https://www.gyanvatsala.in/twitter-image'],
    },
  };
}

/**
 * Returns the single canonical route URL for any internal tool ID.
 */
export function getCanonicalToolHref(toolId: string): string {
  switch (toolId) {
    case 'pdf-editor':
      return '/tools/pdf-editor';
    case 'pdf-assembler':
      return '/tools/pdf-assembler';
    case 'compress-image':
    case 'image-size-reducer':
      return '/tools/image-size-reducer';
    case 'scan-studio':
      return '/scan-studio';
    case 'canvas-editor':
      return '/tools/canvas-editor';
    case 'convert-image':
    case 'resize-image':
    case 'crop-image':
      return '/image-converter';
    case 'image-tools':
      return '/image-tools';
    default:
      return `/pdf/${toolId}`;
  }
}

const WORK_INTENT_ROUTES: { route: string; label: string; patterns: string[] }[] = [
  {
    route: '/compress-pdf-under-100kb',
    label: 'Compress PDF Under 100KB (SSC / UPSC / Exams)',
    patterns: ['compress pdf under 100kb', 'pdf under 100kb', '100kb pdf', 'compress pdf 100kb', 'ssc pdf', 'ibps pdf'],
  },
  {
    route: '/compress-pdf-under-200kb-for-upsc',
    label: 'Compress PDF Under 200KB for UPSC',
    patterns: ['compress pdf under 200kb', 'compress pdf 200kb', 'upsc pdf', '200kb pdf'],
  },
  {
    route: '/resize-photo-signature-for-ssc-cgl',
    label: 'Resize Photo & Signature for SSC CGL',
    patterns: ['ssc cgl photo', 'ssc photo', 'ssc signature', 'resize photo signature for ssc'],
  },
  {
    route: '/neet-passport-photo-maker-with-name-and-date',
    label: 'NEET Passport Photo Maker with Name & Date',
    patterns: ['neet photo', 'neet passport', 'name and date photo', 'passport photo name date'],
  },
  {
    route: '/resize-image-for-gov-exam',
    label: 'Gov Exam Photo & Signature Resizer (20KB–50KB)',
    patterns: ['gov exam photo', 'govt exam photo', 'signature resizer', 'exam photo resizer', '10kb to 20kb', '20kb to 50kb'],
  },
  {
    route: '/tools/pdf-editor',
    label: 'Free Online PDF Editor Without Watermark',
    patterns: ['pdf editor', 'edit pdf', 'online pdf editor', 'free pdf editor', 'pdf editer', 'eddit pdf', 'modify pdf', 'annotate pdf', 'pdf text editor'],
  },
  {
    route: '/kb-to-mb-converter',
    label: 'KB to MB Converter Photo & Image',
    patterns: ['kb to mb', 'kb to mb converter', 'kb to mb photo', 'kb to mb image', 'mb to kb', 'mb to kb converter'],
  },
  {
    route: '/reduce-image-size-in-kb',
    label: 'Reduce Image Size in KB (20KB–100KB)',
    patterns: ['reduce image size in kb', 'reduce photo size in kb', 'reduce img size in kb'],
  },
  {
    route: '/compress-jpg',
    label: 'Compress JPG & JPEG Images Online Free',
    patterns: ['compress jpg', 'compress jpeg', 'jpg compressor', 'jpg size reducer'],
  },
  {
    route: '/compress-png',
    label: 'Compress PNG Images Online Free',
    patterns: ['compress png', 'png compressor', 'png size reducer'],
  },
  {
    route: '/tools/image-size-reducer',
    label: 'Image Size Reducer in KB & MB (20KB–100KB)',
    patterns: ['image size reducer', 'size reducer image', 'image reducer', 'img size reducer', 'reduce image size', 'reduce photo size', 'compress image', 'image compressor', 'kb reducer', 'img size reduser', '50kb photo', '20kb photo', '100kb photo'],
  },
  {
    route: '/pdf/jpg-to-pdf',
    label: 'Image / JPG to PDF Converter',
    patterns: ['image to pdf', 'img to pdf', 'jpg to pdf', 'jpeg to pdf', 'png to pdf', 'photo to pdf', 'pic to pdf', 'pictures to pdf', 'imge to pdf'],
  },
  {
    route: '/pdf/pdf-to-jpg',
    label: 'PDF to JPG / Images Converter',
    patterns: ['pdf to jpg', 'pdf to jpeg', 'pdf to png', 'pdf to image', 'pdf to images', 'pdf to img'],
  },
  {
    route: '/pdf/pdf-to-word',
    label: 'PDF to Word (.docx) Converter',
    patterns: ['pdf to word', 'pdf to docx', 'pdf to doc', 'pdf to wrod'],
  },
  {
    route: '/pdf/word-to-pdf',
    label: 'Word to PDF Converter',
    patterns: ['word to pdf', 'docx to pdf', 'doc to pdf', 'wrod to pdf'],
  },
  {
    route: '/pdf/compress-pdf',
    label: 'Compress PDF File Size',
    patterns: ['compress pdf', 'compres pdf', 'reduce pdf', 'shrink pdf', 'pdf compressor', 'pdf size reducer'],
  },
  {
    route: '/pdf/merge-pdf',
    label: 'Merge & Combine PDFs',
    patterns: ['merge pdf', 'combine pdf', 'join pdf', 'marge pdf'],
  },
  {
    route: '/pdf/split-pdf',
    label: 'Split & Extract PDF Pages',
    patterns: ['split pdf', 'spilt pdf', 'cut pdf', 'separate pdf', 'extract pdf pages'],
  },
  {
    route: '/tools/pdf-assembler',
    label: 'Visual PDF Assembler (Reorder Pages)',
    patterns: ['pdf assembler', 'assemble pdf', 'reorder pdf', 'organize pdf pages', 'rearrange pdf'],
  },
  {
    route: '/scan-studio',
    label: 'Scan Studio — Make PDF Look Scanned',
    patterns: ['scan studio', 'look scanned', 'make pdf look scanned', 'scan pdf', 'photocopier effect', 'scanner effect'],
  },
  {
    route: '/pdf/protect-pdf',
    label: 'Protect PDF with Password',
    patterns: ['protect pdf', 'lock pdf', 'password pdf', 'encrypt pdf'],
  },
  {
    route: '/pdf/unlock-pdf',
    label: 'Unlock PDF (Remove Password)',
    patterns: ['unlock pdf', 'remove pdf password', 'decrypt pdf'],
  },
  {
    route: '/pdf/sign-pdf',
    label: 'Sign PDF Online Free',
    patterns: ['sign pdf', 'esign pdf', 'signature pdf', 'add signature to pdf'],
  },
  {
    route: '/pdf/watermark-pdf',
    label: 'Add Watermark to PDF',
    patterns: ['watermark pdf', 'add watermark'],
  },
  {
    route: '/pdf/rotate-pdf',
    label: 'Rotate PDF Pages',
    patterns: ['rotate pdf'],
  },
  {
    route: '/pdf/excel-to-pdf',
    label: 'Excel to PDF Converter',
    patterns: ['excel to pdf', 'xlsx to pdf', 'xls to pdf', 'csv to pdf'],
  },
  {
    route: '/pdf/pdf-to-excel',
    label: 'PDF to Excel Converter',
    patterns: ['pdf to excel', 'pdf to xlsx'],
  },
  {
    route: '/pdf/powerpoint-to-pdf',
    label: 'PowerPoint to PDF Converter',
    patterns: ['powerpoint to pdf', 'ppt to pdf', 'pptx to pdf'],
  },
  {
    route: '/pdf/pdf-to-powerpoint',
    label: 'PDF to PowerPoint Converter',
    patterns: ['pdf to powerpoint', 'pdf to ppt', 'pdf to pptx'],
  },
  {
    route: '/pdf/delete-pdf-pages',
    label: 'Delete PDF Pages',
    patterns: ['delete pdf pages', 'remove pdf pages', 'delete pages'],
  },
  {
    route: '/pdf/page-numbers',
    label: 'Add Page Numbers to PDF',
    patterns: ['page numbers', 'add page numbers'],
  },
  {
    route: '/pdf/extract-images',
    label: 'Extract Images from PDF',
    patterns: ['extract images', 'extract pdf images'],
  },
  {
    route: '/image-converter',
    label: 'Image Converter, Resize & Crop Studio',
    patterns: ['image converter', 'convert image', 'webp to png', 'png to jpg', 'heic to jpg', 'resize image', 'crop image'],
  },
  {
    route: '/tools/canvas-editor',
    label: 'Canvas Document & Resume Editor',
    patterns: ['canvas editor', 'resume maker', 'certificate editor'],
  },
];

/**
 * Resolves a free-form user work query (e.g. "image to pdf", "pdf editor", "merge pdf")
 * directly to the corresponding dedicated canonical tool URL.
 */
export function resolveWorkIntentRoute(rawQuery: string): { route: string; label: string } | null {
  const q = rawQuery.trim().toLowerCase().replace(/[_/]+/g, ' ').replace(/\s+/g, ' ');
  if (q.length < 3) return null;

  for (const item of WORK_INTENT_ROUTES) {
    if (item.patterns.some((p) => q === p || q.includes(p))) {
      return { route: item.route, label: item.label };
    }
  }

  const slugCandidate = q.replace(/\s+/g, '-');
  const resolved = resolveCanonicalToolSlug(slugCandidate);
  if (resolved) {
    const profile = getToolSeoProfile(resolved);
    return {
      route: getCanonicalToolHref(resolved),
      label: profile.h1,
    };
  }

  return null;
}
