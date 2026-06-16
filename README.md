# WorldToolX

> Free online tools for PDF, images, SEO and more. No signup, runs entirely in the browser.

Rebuild of [worldtoolx.com](https://worldtoolx.com) on a modern, serverless stack. Every tool runs client-side; files never leave the user's device.

## Stack

* **Astro 5** — static site with per-tool islands
* **TypeScript** — type safety throughout
* **pdf-lib**, **qrcode**, **marked**, **dompurify**, **browser-image-compression**, **tesseract.js**, **heic2any** — client-side libraries
* **Cloudflare Pages** — hosting (or any static host)

## Local development

Requires Node 18.17+ (tested on Node 22).

```
npm install
npm run dev
npm run build
npm run preview
```

## Project layout

```
src/
  content/tools.ts          tool registry (single source of truth)
  layouts/BaseLayout.astro  shared shell
  components/               header, footer, tool card, search, ad slot
  components/tools/         one .astro file per tool (20 total)
  pages/
    index.astro             homepage
    about.astro, blog.astro, contact.astro, 404.astro
    tools/[slug].astro      dynamic tool route
  styles/global.css         plain CSS (no framework)
public/                     static assets
```

### Adding a new tool

1. Create `src/components/tools/MyTool.astro` with the UI and a `<script>` tag for client logic.
2. Register it in `src/content/tools.ts` (slug, name, description, category, component).
3. Done. The homepage grid and `/tools/<slug>` route pick it up automatically.

## Deploy to Cloudflare Pages

1. Push this repo to GitHub: `https://github.com/YuxuanZiyi0315/worldtoolx`
2. In Cloudflare dashboard: **Workers and Pages > Create > Pages > Connect to Git**
3. Select the repo, then:
   * Framework preset: Astro
   * Build command: `npm run build`
   * Build output directory: `dist`
4. (Optional) Add a custom domain `worldtoolx.com` in the Pages project settings.

## Tools

* **PDF**: Merge, Split, Compress, JPG to PDF
* **Image**: Resize, Compress, Crop, Convert Format, HEIC to JPG, Image to Text (OCR), Text to Image
* **Text**: SEO Meta Generator, Markdown to HTML, JSON Formatter
* **Writer**: Word Counter, Case Converter
* **Encode**: Base64, URL
* **Gen**: QR Code, Password

## License

MIT