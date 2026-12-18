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

The contact and WordPress comment forms retain their original fields and styles, with submission disabled. The contact form's server-side CAPTCHA is omitted in this static version.
