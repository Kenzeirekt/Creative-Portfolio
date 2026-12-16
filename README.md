# Kenzei portfolio — React + TypeScript + Vite
`npm install` · `npm run dev` · `npm run build` (static output in `dist/`; hash routing, so it works on Netlify, Vercel or GitHub Pages with no rewrite rules).

## Where to edit things
| I want to change… | Edit this file |
|---|---|
| Name, title lines, intro line, email, form endpoint, social links, nav | `src/content/site.ts` |
| **Any image path** (hero, profile, artworks) | `src/content/assets.ts` — then drop the file in `public/assets/<folder>/` |
| Artworks, filters, home category panels | `src/content/works.ts` |
| Bio, process steps, tools, timeline, events | `src/content/profile.ts` |
| **Every heading, label, button, page title/meta, placeholder text** | `src/content/copy.ts` |
| Colours, fonts, spacing | top of `src/styles/app.css` (`:root` variables) |

Text in `[square brackets]` is placeholder text waiting for real content. Works with `placeholder: true` show a labelled placeholder tile — delete the flag once you add `src`.

### Common tasks
- **Replace the hero character:** overwrite `public/assets/hero/hero-character-2.webp` (transparent WebP/PNG, square works best) or change `img.hero` in `assets.ts`.
- **Add an artwork:** put the image in `public/assets/<folder>/`, add a line to `img` in `assets.ts`, add an entry to `works` in `works.ts` (title, `src: img.yourImage`, width/height, categories, type, alt text).
- **Hero zoom windows:** their names, alt text, size and starting point are in `copy.hero.windows`.
- **Hide the Event section:** set `events` to `[]` in `profile.ts`.

## Code layout
```
src/
  content/     all editable text + image paths (site, assets, works, profile, copy)
  pages/       Home, Works, Profile, Contact (layout only, no hard-coded text)
  components/  common/ (window, barcode, grid, headings, social)  layout/ (frame, header, nav, footer)
               works/ (filters, grid, lightbox)  hero/ (ZoomWindow)  contact/ (ContactForm)
  hooks/       useTitle
  styles/      app.css
public/assets/ hero/ illustrations/ commissions/ graphic-design/ comics/ animation/ character-design/ profile/ decorations/
```

## Contact form
Create a free form at formspree.io (or any provider accepting a JSON POST), paste its endpoint into `site.formEndpoint`. A hidden honeypot field is included. Until set, the form is disabled and says so — it never fakes success.

## Deploy
Netlify/Vercel: build `npm run build`, publish `dist`. GitHub Pages: publish `dist` (asset paths are relative).
