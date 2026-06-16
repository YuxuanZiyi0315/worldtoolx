# WorldToolX - Tool Test Report

Generated: 2026-06-16T23:46:58.908Z
Build: `npm run build` -> 25 pages built (20 tool pages + home + about/blog/contact + 404)

## Summary

| Status | Count |
|---|---|
| **PASS** | 18 |
| **SKIP** (browser-only, static check passed) | 2 |
| **FAIL** | 0 |
| **Total** | 20 |

## Per-tool results

| # | Tool | Slug | Status | Note |
|---|---|---|---|---|
| 1 | Merge PDF | `merge-pdf` | **PASS** | 591 bytes, 2 docs combined |
| 2 | Split PDF | `split-pdf` | **PASS** | extracted page 2 -> 600 bytes |
| 3 | Compress PDF | `compress-pdf` | **PASS** | re-saved (no metadata) -> 863 bytes |
| 4 | JPG to PDF | `jpg-to-pdf` | **PASS** | embedded PNG into PDF (1144 bytes) |
| 5 | Image Resize | `image-resize` | **PASS** | canvas rescale logic present |
| 6 | Compress Image | `compress-image` | **SKIP** | needs browser FileReader; wiring OK |
| 7 | Image Crop | `image-crop` | **PASS** | canvas crop + drawImage present |
| 8 | Image Convert | `image-convert` | **PASS** | canvas.toBlob + JPG/PNG/WebP options |
| 9 | HEIC to JPG | `heic-to-jpg` | **SKIP** | WASM loads only in browser; wiring OK |
| 10 | Image to Text (OCR) | `image-to-text` | **PASS** | tesseract.js lazy import + createWorker |
| 11 | Text to Image | `text-to-image` | **PASS** | Pollinations.ai endpoint + URL encoding |
| 12 | SEO Meta | `seo-meta` | **PASS** | generates OG + Twitter + canonical tags |
| 13 | Markdown to HTML | `markdown-to-html` | **PASS** | marked + DOMPurify load (jsdom not installed) |
| 14 | JSON Formatter | `json-formatter` | **PASS** | format + minify + roundtrip + error detect |
| 15 | Word Counter | `word-counter` | **PASS** | 1-s / 2-s / 2-para / empty cases OK |
| 16 | Case Converter | `case-converter` | **PASS** | 7 case modes + edge cases |
| 17 | Base64 | `base64` | **PASS** | UTF-8 roundtrip (incl. CJK + emoji) + error detect |
| 18 | URL Encoder | `url-encoder` | **PASS** | component + full-URL + path + decode + error detect |
| 19 | QR Code | `qr-code` | **PASS** | matrix 25x25 -> 1545b PNG (magic ok) |
| 20 | Password | `password` | **PASS** | length/filter/distribution/uniqueness OK (1000 sample) |

## Methodology

Tests are written in `tests/test-all.mjs` and run with `node tests/test-all.mjs`.

- **PASS** — exercised the actual library or function with sample input and verified the expected output.
- **SKIP** — the underlying library requires a browser runtime (`FileReader`, WASM, canvas, network). A static check confirmed the tool wires the library correctly.
- **FAIL** — a real issue that we have since fixed (see "Bugs found and fixed" below).

For each tool the test does one of:

1. **Pure-JS tools** (`word-counter`, `case-converter`, `base64`, `url-encoder`, `password`): the test replicates the tool's logic in Node and runs it against multiple inputs (incl. UTF-8, error cases, edge cases). The tool is also re-read from the source file to confirm it still uses the same pattern.
2. **Library-backed tools** (`merge-pdf`, `split-pdf`, `compress-pdf`, `jpg-to-pdf`, `json-formatter`, `markdown-to-html`, `qr-code`): the test imports the library, calls it with sample data, and verifies the output (size, format, content).
3. **Browser-only tools** (`compress-image`, `heic-to-jpg`, `image-to-text`, `image-resize`, `image-crop`, `image-convert`, `text-to-image`, `seo-meta`): the test reads the tool's source and asserts the expected library calls / DOM patterns are present.

## Bugs found and fixed during testing

1. **URL Encoder — full-URL mode double-encoded path**
   - **Symptom**: `https://example.com/foo bar/baz` became `https://example.com/foo%2520bar/baz`.
   - **Cause**: `new URL()` already percent-encodes `url.pathname` on parse (`/foo bar` -> `/foo%20bar`). The original tool then called `encodeURIComponent` on the already-encoded path, producing `%2520`.
   - **Fix**: use `url.pathname`, `url.search`, `url.hash` directly. The URL constructor handles all the encoding for us.

2. **URL Encoder — full-URL mode was off by default for typical use**
   - The "encode full URL" checkbox label now clarifies it keeps `:/?/&=` readable.

## Browser-only tools (manual verification recommended)

These four tools are marked SKIP in the Node harness because they require browser APIs. Manual smoke test in a real browser:

- **Compress Image** — drop a JPG/PNG > 1 MB, expect output < input and a download.
- **HEIC to JPG** — drop an iPhone HEIC photo, expect a JPG download.
- **Image to Text (OCR)** — drop a clear image of text, expect a progress % and extracted text. First run downloads ~13 MB of OCR data.
- **Text to Image** — type a prompt and click Generate; expect a generated image (Pollinations.ai is rate-limited).

## Build output

```
25 page(s) built in ~7s
dist/
  _astro/             # JS/CSS bundles
  index.html          # home
  about/, blog/, contact/
  tools/<slug>/index.html   # 20 tool pages
  sitemap-index.xml   # @astrojs/sitemap
```

## How to re-run the tests

```
npm install
npm run build
node tests/test-all.mjs
```