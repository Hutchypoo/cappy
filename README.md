# Cappy Fidgets 🎹

Marketing + storefront website for **Cappy Fidgets** — keyboard-switch fidget toys:
a single mechanical switch in a 3D-printed case, topped with a real keycap.

Built as a fast, dependency-free static site (HTML + CSS + vanilla JS), ready to
deploy on **GitHub Pages**.

## Files

| File | Purpose |
|------|---------|
| `index.html` | All page content and structure |
| `styles.css` | Styling and responsive layout |
| `script.js` | Product catalog + mobile nav |
| `favicon.svg` | Site icon |
| `.github/workflows/deploy.yml` | Auto-deploys to GitHub Pages on push to `main` |
| `.nojekyll` | Tells Pages to serve files as-is |

## Edit your products

Open `script.js` and edit the `products` array near the top — name, feel,
description, price, tag, and colors. The shop grid rebuilds automatically.

## Hook up the order form (Formspree)

The order form in the `#contact` section of `index.html` is built for
[Formspree](https://formspree.io):

1. Create a free Formspree account and a new form; copy its form ID.
2. In `index.html`, replace `your-id-here` in the form action:
   ```html
   <form class="contact-form" action="https://formspree.io/f/your-id-here" method="POST">
   ```
3. Submit the form once yourself to confirm the address with Formspree.

The form already includes a `_subject` line and a `_gotcha` honeypot for spam
protection. Fields collected: name, email, fidget layout, quantity, switch feel,
case color, shipping address, and notes.

## Run locally

Just open `index.html` in a browser, or serve it:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy to GitHub Pages

1. Create a new repo on GitHub and push these files:
   ```bash
   git init
   git add .
   git commit -m "Initial Cappy Fidgets site"
   git branch -M main
   git remote add origin https://github.com/<you>/cappy-fidgets.git
   git push -u origin main
   ```
2. In the repo, go to **Settings → Pages → Build and deployment** and set
   **Source** to **GitHub Actions**.
3. Push to `main` and the included workflow publishes your site. The live URL
   appears under the **Actions** run and in **Settings → Pages**.

Your site will be live at `https://<you>.github.io/cappy-fidgets/`.

## Custom domain (optional)

Add a `CNAME` file containing your domain (e.g. `cappyfidgets.com`) and configure
the DNS records GitHub shows under **Settings → Pages**.

---

Made with 🩷 and a 3D printer.
