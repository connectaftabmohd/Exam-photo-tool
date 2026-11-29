# ExamReady Tools

**Tagline:** Prepare Your Exam Documents in Seconds.

ExamReady Tools is a free, privacy-first web application built with React, TypeScript, Vite, and Tailwind CSS. Every image resize, crop, compression, background replacement, signature cleanup, PDF conversion, and age eligibility calculation runs locally inside the user's browser with zero server uploads.

## Included Tools (20 Working Browser Utilities)

### Exam-Specific Tools (Configurable Presets)
1. **SSC Photo Resizer** (`/ssc-photo-resizer`)
2. **UPSC Photo Resizer** (`/upsc-photo-resizer`)
3. **UPSC Signature Resizer** (`/upsc-signature-resizer`)
4. **UP Police Photo Resizer** (`/up-police-photo-resizer`)
5. **UPSSSC Photo Resizer** (`/upsssc-photo-resizer`)
6. **NEET Photo Resizer** (`/neet-photo-resizer`)
7. **JEE Photo Resizer** (`/jee-photo-resizer`)

### General Photo & Signature Tools
8. **Passport Photo Maker** (`/passport-photo-maker`) — Single photo or printable 4×6 / A4 sheets
9. **Signature Resizer** (`/signature-resizer`)
10. **Image Compressor** (`/image-compressor`)
11. **Photo to 20KB** (`/photo-to-20kb`)
12. **Photo to 50KB** (`/photo-to-50kb`)
13. **Photo to 100KB** (`/photo-to-100kb`)
14. **Image Resizer** (`/image-resizer`) — Pixels, cm, mm with DPI selector
15. **Image Cropper** (`/image-cropper`)
16. **Photo Background Changer** (`/photo-background-changer`) — Deterministic edge flood-fill & color sampling
17. **Signature Background Cleaner** (`/signature-background-cleaner`)

### PDF & Utility Tools
18. **JPG to PDF** (`/jpg-to-pdf`) — Multi-image page ordering, A4/Letter/Fit sizing via `pdf-lib`
19. **PNG to JPG** (`/png-to-jpg`)
20. **Age Calculator** (`/age-calculator`) — Reference cut-off date & configurable eligibility mode

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

Output is emitted to `dist/`.

## Deploying to Netlify (Free Tier)

1. Push this repository to GitHub.
2. Log in to Netlify and choose **Add new site -> Import an existing project**.
3. Connect your GitHub repository.
4. Confirm build settings (automatically detected from `netlify.toml`):
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Click **Deploy site**. `netlify.toml` already configures `/* -> /index.html (200)` SPA routing so all SEO tool URLs and blog routes work on direct navigation.
6. Update the domain inside `public/sitemap.xml` and `public/robots.txt` to match your custom domain or Netlify subdomain.

## Optional Free Analytics & SEO Monitoring

Configure these optional environment variables in **Netlify Site Configuration -> Environment Variables**:
- **Google Analytics 4 (Free):** Set `VITE_GA_MEASUREMENT_ID` to your `G-XXXXXXXXXX` ID to enable automatic page-view tracking across all tool and blog routes.
- **Google Search Console (Free):** Set `VITE_GSC_VERIFICATION` to your HTML-tag verification token, then submit `https://your-domain/sitemap.xml` in Search Console.


## Pre-Release Testing Checklist

- [ ] Homepage search box filters and navigates to matching tools.
- [ ] All 20 tool routes load cleanly with unique `<title>`, meta description, canonical URL, and JSON-LD.
- [ ] Exam tools allow switching presets, entering custom pixel dimensions & KB targets, dragging to pan/zoom, and downloading valid `.jpg` / `.jpeg` / `.png`.
- [ ] Photo to 20KB / 50KB / 100KB produce output files strictly under target KB.
- [ ] Passport Photo Maker exports both single photos and multi-copy 4×6 / A4 printable sheets.
- [ ] Photo Background Changer updates background color on click-sample and Tolerance adjustment.
- [ ] Signature Background Cleaner turns grey paper cast into pure `#FFFFFF` white.
- [ ] JPG to PDF accepts multiple images, reorders pages, and downloads a valid multi-page PDF.
- [ ] Age Calculator computes exact years/months/days on cut-off dates and evaluates eligibility with relaxation.
- [ ] Mobile navigation drawer and tool layouts render cleanly without horizontal overflow at 375px and 1440px.
