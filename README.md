# DÚN Kitchen

A contemporary Nigerian food ordering and catering website: menu, dish pages with portions and add-ons, cart, checkout, and orders sent as a structured WhatsApp message.

Built with **React 19**, **TypeScript**, **Vite** and **Tailwind CSS v4**. No backend: orders open WhatsApp with the message already written.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-checks, then builds to /dist
npm run preview    # serve the production build
```

## Things you will want to edit

| What | Where |
| --- | --- |
| WhatsApp number (orders, catering) | `src/config.ts` → `WHATSAPP_NUMBER` (digits only, e.g. `2348100395949`) |
| Dishes, prices, portions, add-ons, prep times | `src/data/menu.ts` |
| FAQ, delivery info, reviews, delivery areas | `src/data/content.ts` |
| Brand colours and fonts | `src/index.css` (`@theme` block) |
| Photos | `src/assets/images/` (transparent WebP plates, about 800px) |
| Page text | `src/components/home/*` and `src/pages/*` |

To add a dish, add an entry to the `seeds` array in `src/data/menu.ts` and drop its photo into `src/assets/images/`. The menu, filters, dish page and cart pick it up automatically.

## Structure

```
src/
  components/        Header, Footer, CartDrawer, shared UI
  components/home/   Hero, Idea, Menu, Featured, Story, Catering, HowItWorks, Info (delivery, FAQ, reviews, final CTA)
  pages/             Home, DishPage, Checkout, OrderSent, About, Legal
  state/cart.tsx     Cart (saved in the browser), cart drawer, screen-reader announcements
  data/              Menu and content
  lib/               WhatsApp, delivery estimate, formatting
```

Routing uses a hash router (`/#/dish/egusi-stew`), so it works on GitHub Pages with no server setup.

## Deploy to GitHub Pages

1. Create a GitHub repo and push this project to the `main` branch.
2. In the repo go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Push again (or run the workflow manually from the **Actions** tab). The workflow in `.github/workflows/deploy.yml` builds and publishes the site.
4. Your site will be at `https://<your-username>.github.io/<repo-name>/`.
5. The share image link in `index.html` is already set to `https://faithfulsam350-arch.github.io/dun-kitchen/dun-share-2.jpg`. If your repo has a different name, change the repo name in the two `og:image` / `twitter:image` lines.

## Deploy to Vercel or Netlify

Import the repo. Build command `npm run build`, output directory `dist`. No other settings needed.

## Accessibility

Skip link, keyboard-trapped cart dialog that returns focus to where you came from, focus moved to the page heading on every route change, live announcements for cart changes, labelled form controls, visible focus rings, and reduced-motion support (the scroll animations switch off).

## Notes

- The cart is stored in `localStorage`, so it survives a refresh.
- The WhatsApp link is `wa.me/<number>`. It opens the app on a phone and WhatsApp Web on a computer.
- The contact details, delivery areas, prices and reviews are sample content written for the concept. Replace them for a real business.

## Link preview (share image) not showing?

- The image is `public/dun-share-2.jpg` and its full address is set in `index.html` (`og:image`). Open that address in your browser. If it shows the image, the file is live.
- WhatsApp, Facebook and others remember a link's preview. After fixing something, share the link with a new ending, e.g. `https://faithfulsam350-arch.github.io/dun-kitchen/?v=2`, or re-scrape it at https://developers.facebook.com/tools/debug/ .
- Keep the image under about 300 KB. WhatsApp ignores larger ones.
- To test what link scanners see, paste your live link into https://www.opengraph.xyz/ . It shows the title, description and image it finds, and any problem.
- If you share the site from your own copy of the link and the preview still looks old, change the ending (`?v=3`, `?v=4`) every time you test. WhatsApp remembers previews per link.
