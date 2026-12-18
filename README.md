# FaemaSource

Static Eleventy/Nunjucks recreation of the existing FaemaSource website.

```sh
nvm use
npm install
npm run start
```

`npm run start` frees port 8080, starts Eleventy at `http://localhost:8080/`, and opens the site in your browser. `npm run dev` starts Eleventy directly. `npm run build` generates the deployable site in `_site/`.

## Structure

- `src/_includes/legacy/` contains the original custom PHP page markup converted to Nunjucks, with shared navigation, social links, footer, and blog section.
- `src/_data/legacyRoutes.json` generates the original root-level `.php` URLs and their `/2017/` counterparts from the same templates.
- `src/pages/news/` contains the published WordPress content and category pages. Shared header, footer, styles, and contact form are in `src/_includes/news/`.
- `public/` contains the original stylesheets, scripts, fonts, images, downloads, and feeds at their original public paths.
- `src/_data/redirects.json` contains the historical redirects.

The output contains HTML at the historic `.php` paths. On a static host, configure `.php` files to be served as `text/html; charset=utf-8` and the `/feed/` paths as `application/rss+xml`. The Eleventy development server already applies these content types. No PHP interpreter or database is required.

## Netlify contact form

The contact pages submit to Netlify Forms under the name `contact`, with a hidden honeypot field for spam filtering. In the Netlify dashboard, open Forms and enable form detection, then deploy the site. Submissions will appear under the `contact` form, where email notifications can also be configured. Successful submissions redirect to the existing thank-you page. The WordPress comment forms remain disabled.
