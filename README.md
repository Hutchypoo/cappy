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

## Hook up the contact form

The form in `index.html` posts to a placeholder. Create a free endpoint at
[Formspree](https://formspree.io) (or Getform / your own backend) and replace:

```html
<form class="contact-form" action="https://formspree.io/f/your-id-here" method="POST">
```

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
