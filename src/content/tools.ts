import type { ComponentType } from 'astro';

import MergePdf from '../components/tools/MergePdf.astro';
import SplitPdf from '../components/tools/SplitPdf.astro';
import CompressPdf from '../components/tools/CompressPdf.astro';
import JpgToPdf from '../components/tools/JpgToPdf.astro';
import ImageResize from '../components/tools/ImageResize.astro';
import CompressImage from '../components/tools/CompressImage.astro';
import ImageCrop from '../components/tools/ImageCrop.astro';
import ImageConvert from '../components/tools/ImageConvert.astro';
import HeicToJpg from '../components/tools/HeicToJpg.astro';
import ImageToText from '../components/tools/ImageToText.astro';
import TextToImage from '../components/tools/TextToImage.astro';
import SeoMeta from '../components/tools/SeoMeta.astro';
import MarkdownToHtml from '../components/tools/MarkdownToHtml.astro';
import JsonFormatter from '../components/tools/JsonFormatter.astro';
import WordCounter from '../components/tools/WordCounter.astro';
import CaseConverter from '../components/tools/CaseConverter.astro';
import Base64 from '../components/tools/Base64.astro';
import UrlEncoder from '../components/tools/UrlEncoder.astro';
import QrCode from '../components/tools/QrCode.astro';
import Password from '../components/tools/Password.astro';

export type ToolCategory = 'PDF' | 'Image' | 'AI' | 'Text' | 'Writer' | 'Encode' | 'Gen';

export interface Tool {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  category: ToolCategory;
  icon: string;
  keywords: string[];
  component: ComponentType<any>;
}

export const tools: Tool[] = [
  {
    slug: 'merge-pdf',
    name: 'Merge PDF',
    shortDescription: 'Combine multiple PDFs into one file.',
    description: 'Combine two or more PDF files into a single document. Drag and drop, reorder, and download the merged result. Files never leave your browser.',
    category: 'PDF',
    icon: '<rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/><path d="M11 3v8M3 11h8"/>',
    keywords: ['combine', 'join', 'concatenate', 'pdf'],
    component: MergePdf,
  },
  {
    slug: 'split-pdf',
    name: 'Split PDF',
    shortDescription: 'Extract pages or page ranges from a PDF.',
    description: 'Upload a PDF and split it into separate files. Extract a single page, a custom range, or save each page individually.',
    category: 'PDF',
    icon: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 3v18"/>',
    keywords: ['separate', 'extract', 'pages', 'pdf'],
    component: SplitPdf,
  },
  {
    slug: 'compress-pdf',
    name: 'Compress PDF',
    shortDescription: 'Re-save a PDF to reduce its size.',
    description: 'Reduce PDF file size by re-saving the document. Best for PDFs created from images or with duplicate objects.',
    category: 'PDF',
    icon: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    keywords: ['shrink', 'optimize', 'reduce', 'pdf'],
    component: CompressPdf,
  },
  {
    slug: 'jpg-to-pdf',
    name: 'JPG to PDF',
    shortDescription: 'Convert images to a PDF document.',
    description: 'Turn one or more JPG, PNG, or WebP images into a single PDF. Each image becomes a page. Resize, reorder, and download.',
    category: 'PDF',
    icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>',
    keywords: ['image to pdf', 'convert', 'photo'],
    component: JpgToPdf,
  },
  {
    slug: 'image-resize',
    name: 'Image Resize',
    shortDescription: 'Resize images to any width or height.',
    description: 'Resize JPG, PNG, WebP images. Keep aspect ratio, set exact dimensions, or scale by percentage.',
    category: 'Image',
    icon: '<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/>',
    keywords: ['scale', 'dimensions', 'pixels'],
    component: ImageResize,
  },
  {
    slug: 'compress-image',
    name: 'Compress Image',
    shortDescription: 'Reduce image file size with quality controls.',
    description: 'Compress JPG, PNG, WebP images while keeping acceptable visual quality. Choose target size or quality level.',
    category: 'Image',
    icon: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    keywords: ['shrink', 'optimize', 'smaller', 'jpg', 'png'],
    component: CompressImage,
  },
  {
    slug: 'image-crop',
    name: 'Image Crop',
    shortDescription: 'Crop images to a specific region.',
    description: 'Visually crop an image by selecting a region. Supports free-form, square, and common aspect ratios.',
    category: 'Image',
    icon: '<path d="M6 2v14a2 2 0 0 0 2 2h14"/><path d="M18 22V8a2 2 0 0 0-2-2H2"/>',
    keywords: ['cut', 'trim', 'crop'],
    component: ImageCrop,
  },
  {
    slug: 'image-convert',
    name: 'Image Convert',
    shortDescription: 'Convert images between JPG, PNG, WebP.',
    description: 'Convert an image to JPG, PNG, or WebP. Optional quality control and transparency handling.',
    category: 'Image',
    icon: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
    keywords: ['format', 'jpg', 'png', 'webp'],
    component: ImageConvert,
  },
  {
    slug: 'heic-to-jpg',
    name: 'HEIC to JPG',
    shortDescription: 'Convert iPhone HEIC photos to JPG.',
    description: 'Convert HEIC/HEIF images (the default iPhone format) to JPG for sharing on non-Apple devices.',
    category: 'Image',
    icon: '<path d="M3 7l3-3h12l3 3v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="4"/>',
    keywords: ['iphone', 'apple', 'heif'],
    component: HeicToJpg,
  },
  {
    slug: 'image-to-text',
    name: 'Image to Text (OCR)',
    shortDescription: 'Extract text from images using OCR.',
    description: 'Run OCR on an image right in your browser. Supports printed text in English, Chinese, Japanese, Korean, and more.',
    category: 'AI',
    icon: '<path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/>',
    keywords: ['ocr', 'recognize', 'extract', 'tesseract'],
    component: ImageToText,
  },
  {
    slug: 'text-to-image',
    name: 'Text to Image',
    shortDescription: 'Generate an image from a text prompt.',
    description: 'Type a description and generate an image. Uses a free, no-signup text-to-image API; results vary.',
    category: 'AI',
    icon: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',
    keywords: ['ai art', 'generator', 'pollinations'],
    component: TextToImage,
  },
  {
    slug: 'seo-meta',
    name: 'SEO Meta Generator',
    shortDescription: 'Generate Open Graph and Twitter card tags.',
    description: 'Fill in a form and copy a complete set of SEO meta tags for your page, including Open Graph, Twitter cards, and standard meta tags.',
    category: 'Text',
    icon: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    keywords: ['open graph', 'og', 'twitter card', 'meta tags'],
    component: SeoMeta,
  },
  {
    slug: 'markdown-to-html',
    name: 'Markdown to HTML',
    shortDescription: 'Convert Markdown to sanitized HTML.',
    description: 'Paste Markdown and get clean, sanitized HTML. Useful for blog posts, READMEs, and content that needs to be safe to embed.',
    category: 'Text',
    icon: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    keywords: ['md', 'html', 'render'],
    component: MarkdownToHtml,
  },
  {
    slug: 'json-formatter',
    name: 'JSON Formatter',
    shortDescription: 'Format, validate, and minify JSON.',
    description: 'Paste JSON to format it with indentation, validate it, or minify it. Highlights parse errors with line numbers.',
    category: 'Text',
    icon: '<path d="M8 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h2"/><path d="M16 3h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-2"/>',
    keywords: ['json', 'format', 'validate', 'minify', 'pretty'],
    component: JsonFormatter,
  },
  {
    slug: 'word-counter',
    name: 'Word Counter',
    shortDescription: 'Count words, characters, sentences, paragraphs.',
    description: 'Paste text and get instant counts of words, characters (with/without spaces), sentences, paragraphs, and reading time.',
    category: 'Writer',
    icon: '<line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="14" y2="12"/><line x1="4" y1="18" x2="18" y2="18"/>',
    keywords: ['word count', 'character count', 'reading time'],
    component: WordCounter,
  },
  {
    slug: 'case-converter',
    name: 'Case Converter',
    shortDescription: 'Convert text to UPPER, lower, Title, camel, snake, kebab.',
    description: 'Switch text casing instantly: uppercase, lowercase, title case, sentence case, camelCase, snake_case, kebab-case, and CONSTANT_CASE.',
    category: 'Writer',
    icon: '<path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/>',
    keywords: ['uppercase', 'lowercase', 'title', 'camel', 'snake', 'kebab'],
    component: CaseConverter,
  },
  {
    slug: 'base64',
    name: 'Base64 Encoder / Decoder',
    shortDescription: 'Encode or decode Base64 strings.',
    description: 'Convert text to Base64 or decode Base64 back to text. Supports UTF-8.',
    category: 'Encode',
    icon: '<path d="M3 7h18M3 12h18M3 17h18"/>',
    keywords: ['encode', 'decode', 'base64'],
    component: Base64,
  },
  {
    slug: 'url-encoder',
    name: 'URL Encoder / Decoder',
    shortDescription: 'Percent-encode or decode URLs.',
    description: 'Encode special characters in a URL or decode percent-encoded URLs. Useful when debugging query strings.',
    category: 'Encode',
    icon: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    keywords: ['url', 'encode', 'decode', 'percent', 'uri'],
    component: UrlEncoder,
  },
  {
    slug: 'qr-code',
    name: 'QR Code Generator',
    shortDescription: 'Generate a QR code from any text or URL.',
    description: 'Create a QR code from text, a URL, a vCard, or any other string. Adjust size and error correction.',
    category: 'Gen',
    icon: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM18 18h3v3h-3z"/>',
    keywords: ['qr', 'barcode'],
    component: QrCode,
  },
  {
    slug: 'password',
    name: 'Password Generator',
    shortDescription: 'Generate strong, random passwords.',
    description: 'Create cryptographically strong passwords. Pick length, character classes, and copy with one click. Runs locally using the Web Crypto API.',
    category: 'Gen',
    icon: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    keywords: ['random', 'secure', 'passphrase'],
    component: Password,
  },
];

export const categories: ToolCategory[] = ['PDF', 'Image', 'AI', 'Text', 'Writer', 'Encode', 'Gen'];

export const toolsByCategory = (cat: ToolCategory) => tools.filter(t => t.category === cat);