# Szepaplasztik – website

A catalog website for plastic crates, boxes, pallets, containers, bins and film, in Hungarian (`/hu/`) and English (`/en/`).
There is no online shop: each product has a spec table, an optional price and a **Request a quote** button that leads to the quote form.

Built with [Astro](https://astro.build) (static pages) and [Decap CMS](https://decapcms.org) (the admin page at `/admin/`).

## Editing content (no coding needed)

Open `https://<domain>/admin/`, log in, and edit:

- **Termékek** – products: names (HU/EN), item number, category, pictures, descriptions, specs, price (leave it empty for "Price on request"), PDF datasheet, "featured on the home page", sort order.
- **Kategóriák** – product categories.
- **Oldalak és beállítások** – company details, logo and contact data, home page headline, About, Imprint, Privacy notice.

When you click **Publikálás**, the change is saved to the GitHub repository and the host rebuilds the site; it is live in about a minute.

Everything the admin page edits is plain JSON under `src/content/` and `src/data/`; pictures and PDFs go to `public/uploads/`.

## Local development

```bash
npm install
npm run dev          # site on http://localhost:4321/
npm run cms          # in a second terminal: lets the admin page save to the local files
```

The local admin page is at http://localhost:4321/admin/index.html (no login needed locally).

```bash
npm run build        # static site into dist/
```

## Going live (one-time setup)

1. Push this folder to a GitHub repository and put its `owner/name` into `public/admin/config.yml` (`backend.repo`).
2. On Netlify: **Add new site → Import from GitHub** (build settings come from `netlify.toml`).
3. Admin login: create a GitHub OAuth app (callback URL `https://api.netlify.com/auth/done`) and add it under
   Netlify → Site configuration → Access & security → OAuth → GitHub. Invite the editor to the GitHub repository.
4. Quote form: Netlify Forms picks up the `quote` form automatically; under Forms → Form notifications add an
   e-mail notification to the company address.
5. Connect the domain and set it in `astro.config.mjs` (`site`) and `public/admin/config.yml` (`site_url`).

## Still placeholders

- All products, prices and pictures are **samples** (the pictures are simple drawings) – replace them on the admin page.
- Company data (address, phone, tax number…) in **Cégadatok** and the Imprint.
- The **privacy notice** text must be written by the company (GDPR).
- Logo: the box icon; replace it on the admin page under **Cégadatok** → **Logó (kép)**. The browser tab icon is separate: `public/favicon.svg`.
