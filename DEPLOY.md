# Deploy to Cloudflare Pages

The repo is at: **https://github.com/YuxuanZiyi0315/worldtoolx**

## Option A - Connect via the Cloudflare dashboard (recommended, ~2 minutes)

1. Sign in to https://dash.cloudflare.com
2. **Workers & Pages** > **Create application** > **Pages** > **Connect to Git**
3. Pick the **YuxuanZiyi0315/worldtoolx** repo
4. **Project name**: `worldtoolx` (becomes `worldtoolx.pages.dev`)
5. **Build settings** (use "Astro" preset, or fill in manually):
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Node version: **22** (Settings > Functions > Compatibility)
6. Click **Save and Deploy**. The first build takes ~1 minute.
7. After the first deploy succeeds, your site is live at `https://worldtoolx.pages.dev`.

## Option B - Direct deploy from this machine with wrangler

```
# one-time: log in to Cloudflare
npx wrangler login

# build and deploy
npm run build
npx wrangler pages deploy ./dist --project-name worldtoolx
```

A `wrangler.toml` is included so wrangler auto-detects the project name and output dir.

## Custom domain (worldtoolx.com)

1. In the Pages project: **Custom domains** > **Set up a custom domain**
2. Enter `worldtoolx.com` (and optionally `www.worldtoolx.com`)
3. Cloudflare will give you DNS records to add at your registrar (if the domain is not on Cloudflare already)
4. SSL/TLS is automatic.

## Subsequent deploys

Once the Git connection is set up, every push to `main` triggers a new deploy automatically.

## Verification

After the first deploy, check:

- `https://worldtoolx.pages.dev/` shows the tool grid
- `https://worldtoolx.pages.dev/tools/qr-code/` works
- `https://worldtoolx.pages.dev/sitemap-index.xml` exists
- `npm run build` locally still works (CI sanity check)
