# SchullTech website

React + Vite site for [schulltech.com](https://schulltech.com).

```bash
npm install --legacy-peer-deps
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
```

## Where things live

| Path | What |
| --- | --- |
| `src/data/site.js` | **All content**: contact details, services, case studies, team, FAQs, metrics. Edit copy here. |
| `src/Pages/` | One component per page. `ServicePage` and `CaseStudy` are templates for all 8 services and 7 case studies. |
| `src/Layout/Layout.jsx` | Strip, nav, mobile drawer, footer, and the per-route scroll reset and reveal animations. |
| `src/components/ui.jsx` | Shared blocks: buttons, metric rows, step rows, logo marquee, case cards, accordion, page header. |
| `src/components/media.jsx` | Background video loops (hero, CTA) and the statement video with sound. |
| `src/styles/` | The design system as plain CSS. `main.css` holds tokens and base styles; `components.css` holds the blocks. |
| `public/assets/img`, `public/assets/video` | Images and videos, served at `/assets/...`. |

## Adding or replacing an image

Drop it in `public/assets/img/`, reference it as `/assets/img/<name>` in `site.js`, then run:

```bash
npm run img-sizes
```

This records each image's real dimensions in `src/data/imgSizes.json`. That lets every `<img>` ship a width and height, so the layout doesn't shift as images load. It also stops large banners from being stretched past their source resolution: service and case-study banners only appear when the image is at least 1100px wide.

## Routes

Every service and case study is served at `/<slug>`, using the slugs in `site.js`. URLs from the previous site redirect: `/projects` goes to `/portfolio`, `/cloud-solutions` to `/cloud-computing`, `/kuhnu` to `/khunu`, and retired case studies go to `/portfolio`. The redirect list is in `src/App.jsx`.

The host must serve `index.html` for unknown paths, as it did for the previous version of the site.

## Contact form

The form posts to the existing mailing API, configured at the top of `src/Pages/Contact.jsx`, which delivers to `admin@schulltech.com`.
