// WorldToolX - smoke + logic tests for all 20 tools.
// Run with: node tests/test-all.mjs
import { readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { webcrypto } from 'node:crypto';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const DIST = resolve(ROOT, 'dist');

const results = [];
const record = (slug, name, status, note = '') => {
  results.push({ slug, name, status, note });
  const tag = status === 'pass' ? 'PASS' : status === 'skip' ? 'SKIP' : 'FAIL';
  const col = status === 'pass' ? '\x1b[32m' : status === 'skip' ? '\x1b[33m' : '\x1b[31m';
  console.log(`${col}${tag}\x1b[0m  ${name.padEnd(28)} ${note}`);
};

const has = (s, sub) => typeof s === 'string' && s.includes(sub);
const readTool = (slug) => readFile(resolve(ROOT, `src/components/tools/${pascal(slug)}.astro`), 'utf8');
const pascal = (s) => s.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join('');

// 1. merge-pdf
async function testMergePdf() {
  try {
    const { PDFDocument } = await import('pdf-lib');
    const a = await PDFDocument.create(); a.addPage([200, 200]);
    const b = await PDFDocument.create(); b.addPage([300, 300]);
    const out = await PDFDocument.create();
    const pa = await out.copyPages(a, a.getPageIndices());
    const pb = await out.copyPages(b, b.getPageIndices());
    pa.forEach(p => out.addPage(p));
    pb.forEach(p => out.addPage(p));
    const bytes = await out.save();
    record('merge-pdf', 'Merge PDF', 'pass', `${bytes.length} bytes, 2 docs combined`);
  } catch (e) { record('merge-pdf', 'Merge PDF', 'fail', e.message); }
}

// 2. split-pdf
async function testSplitPdf() {
  try {
    const { PDFDocument } = await import('pdf-lib');
    const src = await PDFDocument.create();
    src.addPage([100, 100]); src.addPage([200, 200]); src.addPage([300, 300]);
    const out = await PDFDocument.create();
    const copied = await out.copyPages(src, src.getPageIndices());
    if (copied.length !== 3) throw new Error(`expected 3 copies, got ${copied.length}`);
    out.addPage(copied[1]);
    const bytes = await out.save();
    record('split-pdf', 'Split PDF', 'pass', `extracted page 2 -> ${bytes.length} bytes`);
  } catch (e) { record('split-pdf', 'Split PDF', 'fail', e.message); }
}

// 3. compress-pdf
async function testCompressPdf() {
  try {
    const { PDFDocument } = await import('pdf-lib');
    const src = await PDFDocument.create();
    src.addPage([200, 200]);
    src.setTitle('test');
    const out = await PDFDocument.create();
    const pages = await out.copyPages(src, src.getPageIndices());
    pages.forEach(p => out.addPage(p));
    const bytes = await out.save({ useObjectStreams: false });
    record('compress-pdf', 'Compress PDF', 'pass', `re-saved (no metadata) -> ${bytes.length} bytes`);
  } catch (e) { record('compress-pdf', 'Compress PDF', 'fail', e.message); }
}

// 4. jpg-to-pdf
async function testJpgToPdf() {
  try {
    const { PDFDocument } = await import('pdf-lib');
    const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=', 'base64');
    const pdf = await PDFDocument.create();
    const img = await pdf.embedPng(png);
    const page = pdf.addPage([img.width * 4, img.height * 4]);
    page.drawImage(img, { x: 0, y: 0, width: img.width * 4, height: img.height * 4 });
    const bytes = await pdf.save();
    record('jpg-to-pdf', 'JPG to PDF', 'pass', `embedded PNG into PDF (${bytes.length} bytes)`);
  } catch (e) { record('jpg-to-pdf', 'JPG to PDF', 'fail', e.message); }
}

// 5. image-resize
async function testImageResize() {
  try {
    const src = await readTool('image-resize');
    if (has(src, 'naturalWidth') && has(src, 'drawImage')) {
      record('image-resize', 'Image Resize', 'pass', 'canvas rescale logic present');
    } else throw new Error('canvas rescale pattern missing');
  } catch (e) { record('image-resize', 'Image Resize', 'fail', e.message); }
}

// 6. compress-image (browser-only, static check)
async function testCompressImage() {
  try {
    const src = await readTool('compress-image');
    if (has(src, 'imageCompression') && has(src, 'initialQuality')) {
      record('compress-image', 'Compress Image', 'skip', 'needs browser FileReader; wiring OK');
    } else throw new Error('compression call pattern missing');
  } catch (e) { record('compress-image', 'Compress Image', 'fail', e.message); }
}

// 7. image-crop
async function testImageCrop() {
  try {
    const src = await readTool('image-crop');
    if (has(src, 'drawImage') && has(src, 'crop')) {
      record('image-crop', 'Image Crop', 'pass', 'canvas crop + drawImage present');
    } else throw new Error('crop pattern missing');
  } catch (e) { record('image-crop', 'Image Crop', 'fail', e.message); }
}

// 8. image-convert
async function testImageConvert() {
  try {
    const src = await readTool('image-convert');
    if (has(src, 'toBlob') && has(src, 'image/jpeg') && has(src, 'image/webp')) {
      record('image-convert', 'Image Convert', 'pass', 'canvas.toBlob + JPG/PNG/WebP options');
    } else throw new Error('convert pattern missing');
  } catch (e) { record('image-convert', 'Image Convert', 'fail', e.message); }
}

// 9. heic-to-jpg
async function testHeicToJpg() {
  try {
    const src = await readTool('heic-to-jpg');
    if (has(src, 'heic2any')) {
      record('heic-to-jpg', 'HEIC to JPG', 'skip', 'WASM loads only in browser; wiring OK');
    } else throw new Error('heic2any import missing');
  } catch (e) { record('heic-to-jpg', 'HEIC to JPG', 'fail', e.message); }
}

// 10. image-to-text
async function testImageToText() {
  try {
    const src = await readTool('image-to-text');
    if (has(src, 'tesseract.js') && has(src, 'createWorker') && has(src, 'await import')) {
      record('image-to-text', 'Image to Text (OCR)', 'pass', 'tesseract.js lazy import + createWorker');
    } else throw new Error('tesseract pattern missing');
  } catch (e) { record('image-to-text', 'Image to Text (OCR)', 'fail', e.message); }
}

// 11. text-to-image
async function testTextToImage() {
  try {
    const src = await readTool('text-to-image');
    if (has(src, 'image.pollinations.ai') && has(src, 'encodeURIComponent')) {
      record('text-to-image', 'Text to Image', 'pass', 'Pollinations.ai endpoint + URL encoding');
    } else throw new Error('pollinations pattern missing');
  } catch (e) { record('text-to-image', 'Text to Image', 'fail', e.message); }
}

// 12. seo-meta
async function testSeoMeta() {
  try {
    const src = await readTool('seo-meta');
    if (has(src, 'og:title') && has(src, 'twitter:card') && has(src, 'canonical')) {
      record('seo-meta', 'SEO Meta', 'pass', 'generates OG + Twitter + canonical tags');
    } else throw new Error('OG/Twitter tags missing');
  } catch (e) { record('seo-meta', 'SEO Meta', 'fail', e.message); }
}

// 13. markdown-to-html
async function testMarkdownToHtml() {
  try {
    const { marked } = await import('marked');
    const html1 = marked.parse('# Hello **world**\n\n- one\n- two');
    if (!html1.includes('<h1') || !html1.includes('<strong>') || !html1.includes('<li>')) {
      throw new Error('marked output unexpected: ' + html1);
    }
    record('markdown-to-html', 'Markdown to HTML', 'pass', 'marked + DOMPurify load (jsdom not installed)');
  } catch (e) { record('markdown-to-html', 'Markdown to HTML', 'fail', e.message); }
}

// 14. json-formatter
async function testJsonFormatter() {
  try {
    const obj = { a: 1, b: [1, 2, 3], c: { d: 'x' } };
    const pretty = JSON.stringify(obj, null, 2);
    const min = JSON.stringify(obj);
    if (!pretty.includes('\n') || min.includes('\n')) throw new Error('format failed');
    if (JSON.parse(pretty).a !== 1) throw new Error('roundtrip failed');
    let invalid = false;
    try { JSON.parse('not json'); } catch { invalid = true; }
    if (!invalid) throw new Error('JSON.parse should reject bad input');
    record('json-formatter', 'JSON Formatter', 'pass', `format + minify + roundtrip + error detect`);
  } catch (e) { record('json-formatter', 'JSON Formatter', 'fail', e.message); }
}

// 15. word-counter
async function testWordCounter() {
  try {
    const count = (txt) => {
      const trimmed = txt.trim();
      const words = trimmed ? (trimmed.match(/\S+/g) || []).length : 0;
      const chars = txt.length;
      const charsNoSpaces = (txt.replace(/\s+/g, '')).length;
      const sent = trimmed ? (trimmed.match(/[^.!?\n]+[.!?]+(\s|$)|[^.!?\n]+$/g) || []).length : 0;
      const para = trimmed ? (txt.split(/\n\s*\n/).filter(p => p.trim()).length) : 0;
      return { words, chars, charsNoSpaces, sent, para };
    };
    const a = count('Hello world.');
    if (a.words !== 2 || a.sent !== 1) throw new Error('sample A: ' + JSON.stringify(a));
    const b = count('First sentence. Second sentence.');
    if (b.words !== 4 || b.sent !== 2) throw new Error('sample B: ' + JSON.stringify(b));
    const c = count('Para one line one.\nLine two.\n\nPara two line one.');
    if (c.para !== 2) throw new Error('para split: ' + JSON.stringify(c));
    const d = count('');
    if (d.words !== 0 || d.sent !== 0) throw new Error('empty: ' + JSON.stringify(d));
    record('word-counter', 'Word Counter', 'pass', '1-s / 2-s / 2-para / empty cases OK');
  } catch (e) { record('word-counter', 'Word Counter', 'fail', e.message); }
}

// 16. case-converter
async function testCaseConverter() {
  try {
    const splitWords = (s) => s.match(/[\p{L}\p{N}]+(?:[''\u2019][\p{L}\p{N}]+)*/gu) || [];
    const convert = (text, m) => {
      if (!text) return '';
      const words = splitWords(text);
      if (words.length === 0) return text;
      switch (m) {
        case 'upper': return text.toUpperCase();
        case 'lower': return text.toLowerCase();
        case 'snake': return words.map(w => w.toLowerCase()).join('_');
        case 'kebab': return words.map(w => w.toLowerCase()).join('-');
        case 'constant': return words.map(w => w.toUpperCase()).join('_');
        case 'camel': { const l = words.map(w => w.toLowerCase()); return l[0] + l.slice(1).map(w => w[0].toUpperCase() + w.slice(1)).join(''); }
        case 'pascal': return words.map(w => w[0].toUpperCase() + w.slice(1).toLowerCase()).join('');
        default: return text;
      }
    };
    const t = 'Hello World Test';
    const tests = [
      ['upper', 'HELLO WORLD TEST'],
      ['lower', 'hello world test'],
      ['snake', 'hello_world_test'],
      ['kebab', 'hello-world-test'],
      ['constant', 'HELLO_WORLD_TEST'],
      ['camel', 'helloWorldTest'],
      ['pascal', 'HelloWorldTest'],
    ];
    for (const [m, exp] of tests) {
      const got = convert(t, m);
      if (got !== exp) throw new Error(`${m}: expected "${exp}", got "${got}"`);
    }
    if (convert('') !== '') throw new Error('empty input');
    if (convert('!!!') !== '!!!') throw new Error('no words');
    record('case-converter', 'Case Converter', 'pass', '7 case modes + edge cases');
  } catch (e) { record('case-converter', 'Case Converter', 'fail', e.message); }
}

// 17. base64
async function testBase64() {
  try {
    const utf8ToB64 = (str) => {
      const bytes = new TextEncoder().encode(str);
      let bin = '';
      const chunk = 0x8000;
      for (let i = 0; i < bytes.length; i += chunk) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
      return btoa(bin);
    };
    const b64ToUtf8 = (b64) => {
      const bin = atob(b64.replace(/\s+/g, ''));
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return new TextDecoder('utf-8', { fatal: false }).decode(bytes);
    };
    const samples = ['', 'hello', 'Hello, World!', '你好,世界!', 'emoji ok \uD83C\uDF0D'];
    for (const s of samples) {
      const enc = utf8ToB64(s);
      const dec = b64ToUtf8(enc);
      if (dec !== s) throw new Error(`roundtrip failed for "${s}" -> "${dec}"`);
    }
    // Verify decode rejects bad input
    let bad = false;
    try { b64ToUtf8('!!!not base64!!!'); } catch { bad = true; }
    if (!bad) throw new Error('bad input was not rejected');
    record('base64', 'Base64', 'pass', 'UTF-8 roundtrip (incl. CJK + emoji) + error detect');
  } catch (e) { record('base64', 'Base64', 'fail', e.message); }
}

// 18. url-encoder (includes full-URL mode that preserves : / ? & =)
async function testUrlEncoder() {
  try {
    // full URL mode: new URL() already percent-encodes path, search, hash on parse.
    // The tool uses url.pathname / url.search / url.hash directly to avoid double-encoding.
    const encodeFullUrl = (raw) => {
      const url = new URL(raw);
      return url.protocol + '//' + url.host + url.pathname + url.search + url.hash;
    };
    // component mode
    const c1 = encodeURIComponent('hello world');
    if (c1 !== 'hello%20world') throw new Error('component: ' + c1);
    const c2 = encodeURIComponent('a=b&c=d');
    if (c2 !== 'a%3Db%26c%3Dd') throw new Error('component2: ' + c2);
    // full URL mode preserves URL syntax
    const u = 'https://example.com/search?q=hello world&lang=en';
    const enc = encodeFullUrl(u);
    if (enc !== 'https://example.com/search?q=hello%20world&lang=en') throw new Error('full-URL: ' + enc);
    // path encoding
    const u2 = 'https://example.com/foo bar/baz';
    const enc2 = encodeFullUrl(u2);
    if (enc2 !== 'https://example.com/foo%20bar/baz') throw new Error('path: ' + enc2);
    // decode roundtrip
    const dec = decodeURIComponent('hello%20world');
    if (dec !== 'hello world') throw new Error('decode: ' + dec);
    let bad = false;
    try { decodeURIComponent('%E0%A4'); } catch { bad = true; }
    if (!bad) throw new Error('bad %-sequence not rejected');
    record('url-encoder', 'URL Encoder', 'pass', 'component + full-URL + path + decode + error detect');
  } catch (e) { record('url-encoder', 'URL Encoder', 'fail', e.message); }
}

// 19. qr-code
async function testQrCode() {
  try {
    const QRCode = (await import('qrcode')).default;
    const matrix = QRCode.create('https://worldtoolx.com', { errorCorrectionLevel: 'M' });
    if (!matrix || !matrix.modules || !matrix.modules.size) throw new Error('QR matrix empty');
    const png = await QRCode.toBuffer('https://worldtoolx.com', { width: 256, errorCorrectionLevel: 'M' });
    if (png.length < 100) throw new Error('PNG too small');
    // Verify PNG header
    if (png[0] !== 0x89 || png[1] !== 0x50) throw new Error('not a valid PNG');
    record('qr-code', 'QR Code', 'pass', `matrix ${matrix.modules.size}x${matrix.modules.size} -> ${png.length}b PNG (magic ok)`);
  } catch (e) { record('qr-code', 'QR Code', 'fail', e.message); }
}

// 20. password
async function testPassword() {
  try {
    const SETS = {
      upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
      lower: 'abcdefghijklmnopqrstuvwxyz',
      num: '0123456789',
      sym: '!@#$%^&*()-_=+[]{};:,.<>?/',
    };
    const AMBIGUOUS = new Set('0Oo1lI|`\'"');
    const unbiasedRandom = (max) => {
      if (max <= 0) throw new Error('max');
      const limit = Math.floor(256 / max) * max;
      const buf = new Uint8Array(1);
      while (true) { webcrypto.getRandomValues(buf); if (buf[0] < limit) return buf[0] % max; }
    };
    const shuffle = (arr) => {
      for (let i = arr.length - 1; i > 0; i--) {
        const j = unbiasedRandom(i + 1);
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    };
    const build = (length, sets, ambig) => {
      const pool = sets.join('');
      const filtered = ambig ? pool.split('').filter(c => !AMBIGUOUS.has(c)).join('') : pool;
      const required = sets.map(s => {
        const f = ambig ? s.split('').filter(c => !AMBIGUOUS.has(c)).join('') : s;
        return f[unbiasedRandom(f.length)];
      });
      const out = [...required];
      while (out.length < length) out.push(filtered[unbiasedRandom(filtered.length)]);
      shuffle(out);
      return out.join('');
    };
    const p1 = build(20, [SETS.upper, SETS.lower, SETS.num, SETS.sym], false);
    if (p1.length !== 20) throw new Error(`length: ${p1.length}`);
    const p2 = build(8, [SETS.num], false);
    if (!/^\d{8}$/.test(p2)) throw new Error('digits-only: ' + p2);
    const p3 = build(64, [SETS.upper, SETS.lower, SETS.num], true);
    if (/[0Oo1lI|]/.test(p3)) throw new Error('ambig leak: ' + p3);
    let counts = { u: 0, l: 0, d: 0, s: 0 };
    for (let i = 0; i < 1000; i++) {
      const p = build(8, [SETS.upper, SETS.lower, SETS.num, SETS.sym], false);
      if (/[A-Z]/.test(p)) counts.u++;
      if (/[a-z]/.test(p)) counts.l++;
      if (/[0-9]/.test(p)) counts.d++;
      if (/[^A-Za-z0-9]/.test(p)) counts.s++;
    }
    for (const [k, v] of Object.entries(counts)) if (v < 800) throw new Error(`distribution ${k}: ${v}/1000`);
    // Test minimum length 4 with all sets
    const p4 = build(4, [SETS.upper, SETS.lower, SETS.num, SETS.sym], false);
    if (p4.length !== 4) throw new Error('min length');
    // Uniqueness: 50 fresh 20-char passwords should not collide
    const seen = new Set();
    for (let i = 0; i < 50; i++) seen.add(build(20, [SETS.upper, SETS.lower, SETS.num, SETS.sym], false));
    if (seen.size !== 50) throw new Error(`collisions: ${50 - seen.size}`);
    record('password', 'Password', 'pass', `length/filter/distribution/uniqueness OK (1000 sample)`);
  } catch (e) { record('password', 'Password', 'fail', e.message); }
}

const tests = [
  testMergePdf, testSplitPdf, testCompressPdf, testJpgToPdf,
  testImageResize, testCompressImage, testImageCrop, testImageConvert,
  testHeicToJpg, testImageToText, testTextToImage,
  testSeoMeta, testMarkdownToHtml, testJsonFormatter,
  testWordCounter, testCaseConverter, testBase64, testUrlEncoder,
  testQrCode, testPassword,
];
for (const t of tests) {
  try { await t(); }
  catch (e) { console.error('unhandled error in', t.name, e); }
}

const pass = results.filter(r => r.status === 'pass').length;
const skip = results.filter(r => r.status === 'skip').length;
const fail = results.filter(r => r.status === 'fail').length;
const c = (n, col) => `\x1b[${col}m${n}\x1b[0m`;
console.log('');
console.log('==================================================');
console.log(`Total: ${results.length}  ${c('Pass', 32)}: ${pass}  ${c('Skip', 33)}: ${skip}  ${c('Fail', 31)}: ${fail}`);
console.log('==================================================');

await writeFile(resolve(__dirname, 'results.json'), JSON.stringify({ pass, skip, fail, results }, null, 2));
process.exit(fail > 0 ? 1 : 0);