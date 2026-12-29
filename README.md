# amitcreates.com (`project2`)

Universal static HTML5 / CSS3 / JavaScript portfolio for **Amit Creates** (`amitcreates.com`) & **Kahaniyan With Amit**—works natively on **GitHub Pages** and **any shared hosting** (cPanel, Hostinger, GoDaddy, Netlify, Cloudflare Pages) with zero Node.js, PHP, or Java dependencies.

## What's Inside
- `index.html` — Sections for **Kahaniyan With Amit Stories**, **Graphic Design Portfolio** (with click-to-zoom lightbox), **Web UI Showcase**, **Services**, and **Contact**.
- `styles.css` — Responsive dark-gold cinematic styling.
- `script.js` — Mobile menu, scoped genre/category filters, lightbox modal, scroll reveal, and static contact form helper.
- `CNAME` — Pre-configured with `amitcreates.com` for GitHub Pages custom domain binding.
- `.nojekyll` — Tells GitHub Pages to serve static files directly with no Jekyll build step.

## Deploy on GitHub Pages
1. Push all files in `O:\project2` to your `abamit89/project2` public repository (`main` branch).
2. In GitHub **Settings → Pages**, choose **Deploy from a branch** → `main` → `/ (root)` and click **Save**.

## Deploy on Any Shared Hosting (cPanel / Hostinger / GoDaddy)
Upload `index.html`, `styles.css`, `script.js`, and any `assets/` folder straight into `public_html/`—it works immediately with zero build step.

## Connect `amitcreates.com` to GitHub Pages
Add these DNS records at your domain registrar:
- `A` record `@` → `185.199.108.153`
- `A` record `@` → `185.199.109.153`
- `A` record `@` → `185.199.110.153`
- `A` record `@` → `185.199.111.153`
- `CNAME` record `www` → `abamit89.github.io`
