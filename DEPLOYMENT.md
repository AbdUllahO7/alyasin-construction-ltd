# Deploying ALYASIN CONSTRUCTION LTD to Vercel

## 1. Connect Repository to Vercel
1. Go to [vercel.com/new](https://vercel.com/new) and import `AbdUllahO7/alyasin-construction-ltd`.
2. Framework Preset is automatically detected as **Next.js**.
3. `vercel.json` is pre-configured with:
   - **Region**: `lhr1` (London, UK) for minimal latency across Manchester and the UK.
   - **Immutable Media Caching**: `Cache-Control: public, max-age=31536000, immutable` for `/media/*` (AVIF/WebP images, posters, and MP4 reels).
   - **Security Headers**: `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`.

## 2. Connect Custom Domain (`alyasinconstruction.co.uk`)
1. In your Vercel project, open **Settings → Domains** and add:
   - `alyasinconstruction.co.uk`
   - `www.alyasinconstruction.co.uk`
2. At your UK domain registrar, configure the DNS records:
   - **A Record** (`@`): `76.76.21.21`
   - **CNAME Record** (`www`): `cname.vercel-dns.com`
3. Vercel automatically provisions SSL/TLS certificates for HTTPS.
