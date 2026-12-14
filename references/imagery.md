# Imagery: free photos for the hero and sections

A real photo that shows the product or subject (food on a table, the café interior, the team at work) beats an abstract gradient for most local businesses, shops, restaurants and portfolios. Use photos when the site is about something people can see. SaaS and dev tools can keep the 3D or shader hero.

## Where to get free images

| Source | Licence summary | Attribution | Notes |
|---|---|---|---|
| **Unsplash** (unsplash.com) | Free for commercial use; you can't sell the photo as-is or build a competing stock service | Not required, but credit the photographer when practical | The best general source for hero photos. Its CDN URLs take sizing parameters |
| **Pexels** (pexels.com) | Free for commercial use | Not required | Good for food, people and lifestyle shots. Also has free videos for background loops |
| **Pixabay** (pixabay.com) | Free for commercial use | Not required | Photos, vectors and illustrations |
| **Freepik** (freepik.com) | Free tier: commercial use **with attribution** (for example "Image by Freepik" linked to the source). Premium: no attribution | **Required on the free tier** | Good for illustrations, vectors and 3D renders. Download the file into the project instead of hotlinking. Do not use items marked Premium unless the user has a subscription |

Before using any image, open its page and check the licence shown there, because individual items can differ. Avoid photos with recognisable logos or trademarks, and photos of identifiable people where the brand context could imply an endorsement.

## Rules

- **Never invent image URLs.** Photo IDs that look plausible usually don't exist. Only use a URL you have actually found on the source site, and check that it loads (`curl -sI "<url>"` returns `200` with an `image/*` content type) before putting it in the page.
- **If you can't browse or download,** don't fake it. Put a clearly marked placeholder (a solid `--brand-soft` block with the intended subject written in a comment), and tell the user exactly which image to get and where it goes.
- **Download, don't hotlink, for production.** Save images into `assets/img/` with descriptive names (`hero-pasta-table.jpg`). Unsplash's own CDN URLs (`images.unsplash.com/photo-…?w=1600&q=80&auto=format&fit=crop`) are acceptable for prototypes.
- **Keep a credits file.** Record every image in `assets/CREDITS.md` with its source URL, author, licence and required attribution. Put any required attribution (Freepik free tier) in the footer or on an `/credits` page.
- **Choose with intent.** Pick photos that match the logo palette (a green brand gets photos with greens and warm neutrals), share one lighting style and are shot from consistent angles. One great hero image is better than five mediocre ones.

## Using a hero photo well

```html
<section class="hero">
  <picture>
    <source type="image/avif" srcset="/assets/img/hero-1200.avif 1200w, /assets/img/hero-2000.avif 2000w">
    <img class="hero__img" src="/assets/img/hero-2000.jpg"
         srcset="/assets/img/hero-1200.jpg 1200w, /assets/img/hero-2000.jpg 2000w" sizes="100vw"
         width="2000" height="1333" alt="Fresh tomato pasta on a wooden table"
         fetchpriority="high" decoding="async">
  </picture>
  <div class="hero__content">…</div>
</section>
```

- Set `width`, `height` and `alt`. Decorative images get `alt=""`.
- The hero image gets `fetchpriority="high"` and **no** `loading="lazy"`. Every image below the fold gets `loading="lazy"`.
- Serve 1200w and 2000w versions in AVIF or WebP with a JPEG fallback. Keep the hero under ~300 KB.
- Keep text readable: put a scrim (`linear-gradient(to right, rgb(0 0 0 / .55), transparent 65%)`) or a solid `--surface` panel behind the headline, and check the contrast.
- Motion: a slow scale from 1.08 to 1 on load (1.4s, `expo.out`) and a gentle parallax (`yPercent: 12`, scrubbed). Use a masked clip-path reveal for section images. Skip all of it under reduced motion.
- Use the same corner radius for all images (the token `--radius`), and the same aspect ratios within a grid (`aspect-ratio: 4 / 3` on cards).
