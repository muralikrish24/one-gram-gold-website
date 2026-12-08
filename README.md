# One Gram Gold Website

A React (Vite) storefront that shows one gram gold jewellery with an image and price for each item. Includes category filter, price sorting, MRP and discount badge.

## Run locally
```bash
npm install
npm run dev
```

## Add your products
Edit `src/data/products.js` and drop your photos into `public/images/`.
The included SVG images are placeholders, so replace them with real product photos (e.g. `ring.jpg`) and update the `image` field.

## Deploy to GitHub Pages
1. In `vite.config.js`, set `base: "/<your-repo-name>/"`.
2. `npm run build`, then publish the `dist` folder (for example with the `gh-pages` package or a GitHub Actions workflow).

## Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit: one gram gold website"
git branch -M main
git remote add origin https://github.com/<your-username>/one-gram-gold-website.git
git push -u origin main
```
