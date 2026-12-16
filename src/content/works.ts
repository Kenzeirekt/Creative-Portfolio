// ===== WORKS ARCHIVE, FILTERS AND HOME CATEGORY PANELS =====
// Add a work: drop the image in public/assets/<folder>/, add it to assets.ts, then add an entry to `works`.
// Entries with placeholder: true show a labelled placeholder tile (no image needed) — delete the flag when the asset is ready.
import { img } from './assets'
export type WorkType = 'commissioned' | 'original' | 'fanart'
export type CatKey = 'illustration' | 'character' | 'graphic' | 'comics' | 'merch' | 'motion'
export interface Work {
  id: string; title: string; src?: string; w: number; h: number
  categories: CatKey[]; type: WorkType; year?: string; description?: string
  client?: string; role?: string; featured?: boolean; alt: string; link?: string
  placeholder?: boolean   // true = no real asset yet; shown as a labelled placeholder tile
}
export const typeFilters: { key: 'all' | WorkType; label: string }[] = [
  { key: 'all', label: 'All' }, { key: 'commissioned', label: 'Commissioned' }, { key: 'original', label: 'Original' }, { key: 'fanart', label: 'Fan Art' }]
export const catFilters: { key: 'all' | CatKey; label: string }[] = [
  { key: 'all', label: 'All' }, { key: 'illustration', label: 'Illustration' }, { key: 'character', label: 'Character Design' },
  { key: 'graphic', label: 'Graphic Design' }, { key: 'comics', label: 'Comics' }, { key: 'merch', label: 'Merchandise / Promo' }, { key: 'motion', label: 'Motion Studies' }]
export const works: Work[] = [
  { id: 'wednesday', title: 'Wednesday Addams', src: img.wednesday, w: 1800, h: 1800, categories: ['illustration'], type: 'fanart', featured: true,
    description: 'Digital painting made in Clip Studio Paint.', alt: 'Digital painting of Wednesday Addams in a black ruffled dress against a smoky blue background' },
  { id: 'hero', title: 'Original Character (work in progress)', src: img.hero, w: 1600, h: 1600, categories: ['character', 'illustration'], type: 'original', featured: true,
    alt: 'Blue-haired fighter in a purple top and wide dark trousers, mid-leap, partly rendered over sketch lines' },
  { id: 'leon-final', title: 'Leon — Final Illustration', src: img.leonFinal, w: 1600, h: 1600, categories: ['illustration', 'character'], type: 'commissioned', featured: true,
    alt: 'Low-angle illustration of a character with a thorn crown and tinted glasses against radiating red and gold lines' },
  { id: 'leon-banner', title: 'Leon — Banner Sketch', src: img.leonBanner, w: 2400, h: 960, categories: ['illustration', 'character'], type: 'commissioned',
    description: 'Sketch-stage banner.', alt: 'Pencil sketch banner of the same character with golden flowing brush strokes' },
  { id: 'jahsded', title: 'Jahsded — Banner', src: img.jahsded, w: 2400, h: 960, categories: ['illustration'], type: 'commissioned', featured: true,
    alt: 'Wide banner of a dark-haired man beside a blue armoured spirit under a red sky' },
  { id: 'yougesh-1', title: 'Yougesh Bhaiya — Portrait', src: img.yougesh1, w: 1800, h: 1800, categories: ['illustration'], type: 'commissioned',
    description: 'Personalised portrait.', alt: 'Painted portrait of a smiling couple embracing in front of foliage and a white fence' },
  { id: 'yougesh-2', title: 'Yougesh Bhaiya — Blossoms', src: img.yougesh2, w: 2000, h: 1250, categories: ['illustration'], type: 'commissioned',
    alt: 'Ink and watercolour plum blossom branches with red flowers and gold accents' },
  // ---- placeholders: replace with real entries (add src) when assets arrive ----
  { id: 'ph-graphic', title: '[Graphic design project]', w: 4, h: 3, categories: ['graphic'], type: 'original', placeholder: true, alt: 'Placeholder for a graphic design project' },
  { id: 'ph-comic', title: '[Comic page]', w: 3, h: 4, categories: ['comics'], type: 'original', placeholder: true, alt: 'Placeholder for a comic page' },
  { id: 'ph-merch', title: '[Promotional / merchandise design]', w: 1, h: 1, categories: ['merch', 'graphic'], type: 'commissioned', placeholder: true, alt: 'Placeholder for a promotional design' },
  { id: 'ph-motion', title: '[Motion study]', w: 16, h: 9, categories: ['motion'], type: 'original', placeholder: true, alt: 'Placeholder for a motion study' },
]
export const categories: { key: CatKey | 'commissions'; title: string; desc: string; image?: string; to: string }[] = [
  { key: 'illustration', title: 'Illustration', desc: 'Digital paintings, portraits and personal pieces.', image: img.wednesday, to: '/works?cat=illustration' },
  { key: 'character', title: 'Character Design', desc: 'Characters built from briefs, stories and references.', image: img.leonFinal, to: '/works?cat=character' },
  { key: 'commissions', title: 'Commissions', desc: 'Custom portraits and character work.', image: img.yougesh1, to: '/works?type=commissioned' },
  { key: 'graphic', title: 'Graphic Design', desc: '[Short description — logos, branding, promo.]', to: '/works?cat=graphic' },
  { key: 'comics', title: 'Comics & Visual Storytelling', desc: '[Short description — manga and comic pages.]', to: '/works?cat=comics' },
  { key: 'motion', title: 'Motion Studies', desc: 'Animation practice — a skill still being learned.', to: '/works?cat=motion' },
]
