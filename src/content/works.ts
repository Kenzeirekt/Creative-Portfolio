// ===== WORKS ARCHIVE, FILTERS AND HOME CATEGORY PANELS =====
import { img } from './assets'
import type { HoverNoteTag } from './hoverNotes'
export type WorkType = 'commissioned' | 'original' | 'fanart' | 'storyboarding'
export type CatKey = 'illustration' | 'character' | 'graphic' | 'comics' | 'merch' | 'motion'
export interface Work {
  id: string; title: string; src?: string; w: number; h: number
  categories: CatKey[]; type: WorkType; year?: string; description?: string; hoverNote?: HoverNoteTag
  client?: string; role?: string; featured?: boolean; alt: string; link?: string
  placeholder?: boolean
}
export const typeFilters: { key: 'all' | WorkType; label: string }[] = [
  { key: 'all', label: 'All' }, { key: 'original', label: 'Original Designs' }, { key: 'fanart', label: 'Fanart' }, { key: 'commissioned', label: 'Commissioned' }, { key: 'storyboarding', label: 'Storyboarding' }]
export const catFilters: { key: 'all' | CatKey; label: string }[] = [
  { key: 'all', label: 'All' }, { key: 'illustration', label: 'Illustration' }, { key: 'character', label: 'Character Design' },
  { key: 'graphic', label: 'Graphic Design' }, { key: 'comics', label: 'Comics' }, { key: 'merch', label: 'Merchandise / Promo' }, { key: 'motion', label: 'Motion Studies' }]
// WORK ORGANISATION GUIDE:
// Set each artwork's `type` to exactly one of: 'original', 'fanart', 'commissioned', or 'storyboarding'.
// The Works page filters directly from this field. Keep `title` as the artwork's display name.
// To add a storyboard, use type: 'storyboarding'. Category tags remain available for home-page groupings.
export const works: Work[] = [
  { id: 'wednesday', title: 'Wednesday Addams', src: img.wednesday, w: 1800, h: 1800, categories: ['illustration'], type: 'fanart', featured: true, description: 'Digital painting made in Clip Studio Paint.', alt: 'Digital painting of Wednesday Addams in a black ruffled dress against a smoky blue background', hoverNote: 'wednesday' },
  { id: 'hero', title: 'Original Character', src: img.hero, w: 1600, h: 1600, categories: ['character', 'illustration'], type: 'original', featured: true, alt: 'Blue-haired fighter in a purple top and wide dark trousers, mid-leap, partly rendered over sketch lines', hoverNote: 'hero'},
  { id: 'leon-final', title: 'Leon (Commission)', src: img.leonFinal, w: 1600, h: 1600, categories: ['illustration', 'character'], type: 'commissioned', featured: true, alt: 'Low-angle illustration of a character with a thorn crown and tinted glasses against radiating red and gold lines', hoverNote: 'leonFinal' },
  { id: 'leon-banner', title: 'Leon (Commission)', src: img.leonBanner, w: 2400, h: 960, categories: ['illustration', 'character'], type: 'commissioned', description: 'Sketch-stage banner.', alt: 'Pencil sketch banner of the same character with golden flowing brush strokes', hoverNote: 'leonBanner'},
  { id: 'jahsded', title: 'Jahsded (Commission)', src: img.jahsded, w: 2400, h: 960, categories: ['illustration'], type: 'commissioned', featured: true, alt: 'Wide banner of a dark-haired man beside a blue armoured spirit under a red sky', hoverNote: 'jahsded' },
  { id: 'yougesh-1', title: 'Yougesh (Commission)', src: img.yougesh1, w: 1800, h: 1800, categories: ['illustration'], type: 'commissioned', description: 'Personalised portrait.', alt: 'Painted portrait of a smiling couple embracing in front of foliage and a white fence', hoverNote: 'yougesh1' },
  { id: 'yougesh-2', title: 'Yougesh (Commission)', src: img.yougesh2, w: 2000, h: 1250, categories: ['illustration'], type: 'commissioned', alt: 'Ink and watercolour plum blossom branches with red flowers and gold accents', hoverNote: 'yougesh2' },

  { id: 'vergil', title: 'Vergil', src: img.vergil, w: 1920, h: 1920, categories: ['illustration'], type: 'fanart', alt: 'Fan illustration of a white-haired swordsman with vivid cyan eyes holding a katana against a deep blue background' },
  { id: 'yelan', title: 'Yelan', src: img.yelan, w: 1920, h: 1920, categories: ['illustration'], type: 'fanart', alt: 'Colourful anime-style illustration of a blue-haired woman surrounded by flowing aqua effects' },
  { id: 'eli-clark-identity-v', title: 'Eli Clark - identity V', src: img.eliClark, w: 1920, h: 1920, categories: ['illustration'], type: 'fanart', alt: 'Fanart illustration of Eli Clark from Identity V' },
  { id: 'midariya-ikishima', title: 'midariya ikishima', src: img.midariya, w: 1920, h: 1920, categories: ['illustration'], type: 'fanart', alt: 'Fanart illustration titled midariya ikishima' },
  { id: 'the-doomslayer-doom', title: 'The Doomslayer - Doom', src: img.doomslayer, w: 1920, h: 1920, categories: ['illustration'], type: 'fanart', alt: 'Fanart illustration of the Doom Slayer from Doom' },
  { id: 'one-for-all-mha', title: 'One for All - MHA', src: img.oneForAll, w: 1920, h: 1920, categories: ['illustration'], type: 'fanart', alt: 'My Hero Academia fanart titled One for All' },
  { id: 'kamado-tanjiro-demon-slayer', title: 'Kamado Tanjiro - Demon Slayer', src: img.tanjiro, w: 1920, h: 1920, categories: ['illustration'], type: 'fanart', alt: 'Fanart illustration of Kamado Tanjiro from Demon Slayer' },
  { id: 'karasuno-seniors-haikyuu', title: 'Karasuno Seniors - haikyuu!!', src: img.karasunoSeniors, w: 1920, h: 1920, categories: ['illustration'], type: 'fanart', alt: 'Haikyuu fanart featuring the Karasuno seniors' },
  { id: 'hinata-shoyo-haikyuu', title: 'Hinata Shoyo - haikyuu!!', src: img.hinataShoyo, w: 1920, h: 1920, categories: ['illustration'], type: 'fanart', alt: 'Fanart illustration of Hinata Shoyo from Haikyuu' },
  { id: 'kugisaki-nobara-jjk', title: 'Kugisaki Nobara - JJK', src: img.kugisakiNobara, w: 1920, h: 1920, categories: ['illustration'], type: 'fanart', alt: 'Fanart illustration of Kugisaki Nobara from Jujutsu Kaisen' },
  { id: 'martial-monk', title: 'martial monk', src: img.martialMonk, w: 1100, h: 1400, categories: ['illustration', 'character'], type: 'original', alt: 'Pencil-style drawing of a seated martial artist with glowing eyes and a raised hand', hoverNote: 'martialmonk' },
  { id: 'existence', title: 'existence', src: img.existence, w: 1080, h: 1080, categories: ['illustration'], type: 'original', alt: 'Illustrated character wearing a paper mask and holding a dark rose', hoverNote: 'existence' },
  { id: 'halloween-21', title: "halloween '21", src: img.halloween21, w: 1248, h: 1248, categories: ['illustration'], type: 'original', alt: 'Dark anime-style character portrait against a glowing moon and red botanical forms', hoverNote: 'halloween21' },
  { id: 'new-years', title: 'new years', src: img.newYears, w: 1248, h: 1248, categories: ['illustration'], type: 'original', alt: 'Illustration of a character celebrating beneath colourful fireworks', hoverNote: 'newyears' },
  { id: 'demonfall-clan', title: 'demonfall clan', src: img.demonfallClan, w: 1500, h: 1000, categories: ['illustration', 'character'], type: 'original', alt: 'Group illustration of anime-inspired characters arranged together beneath hanging purple flowers', hoverNote: 'demonfallclan' },
  { id: 'doodlebrain', title: 'Doodlebrain', src: img.doodlebrain, w: 1100, h: 1400, categories: ['illustration'], type: 'original', alt: 'Colourful hand-drawn collage of characters, objects and playful doodles above a side-profile portrait', hoverNote: 'doodlebrain' },
  { id: 'greeny', title: 'Greeny', src: img.greeny, w: 1920, h: 1920, categories: ['character', 'illustration'], type: 'original', alt: 'Original white-haired character with glowing turquoise energy and green markings', hoverNote: 'greeny' },
  { id: 'aftons-oc', title: "Afton OC (Commission)", src: img.aftonsOC, w: 1920, h: 1920, categories: ['character', 'illustration'], type: 'commissioned', alt: 'Commissioned character illustration of a pale, muscular figure with multiple golden eyes against a red background' },
  { id: 'irisu', title: 'Portrait Sketch', src: img.irisu, w: 1920, h: 1920, categories: ['illustration', 'character'], type: 'original', alt: 'Red pencil-style portrait sketch of a woman with flowing hair and a pendant', hoverNote: 'irisu' },
  { id: 'jahsded-pfp', title: 'Jahsded (Commission)', src: img.jahsdedPfp, w: 1600, h: 1600, categories: ['illustration', 'character'], type: 'commissioned', alt: 'Stylised profile portrait of a blond man wearing glasses and a blue jacket' },
  { id: 'kaeya', title: 'Kaeya', src: img.kaeya, w: 1920, h: 1920, categories: ['illustration'], type: 'fanart', alt: 'Anime-inspired illustration of a blond martial artist raising a fist against a bright cloud-filled sky' },
  { id: 'skibidi', title: 'Afton PFP (Commission)', src: img.skibidi, w: 1920, h: 1920, categories: ['illustration'], type: 'commissioned', alt: 'Blue-haired anime character portrait with bright icy blue accents' },
  { id: 'thank-you-card', title: 'Thank You Card', src: img.thankYouCard, w: 1448, h: 2048, categories: ['graphic', 'merch'], type: 'original', alt: 'Bright illustrated thank-you card design with bold colourful lettering and playful creative objects', hoverNote: 'thankyoucard' },
  { id: 'yoori', title: 'Yuri - Sketch', src: img.yoori, w: 1600, h: 1200, categories: ['illustration', 'character'], type: 'original', alt: 'Expressive red-orange character portrait wearing dark red glasses', hoverNote: 'yoori' },
  { id: 'odmike', title: 'odmike (Commission)', src: img.odmike, w: 1920, h: 1920, categories: ['illustration', 'character'], type: 'commissioned', alt: 'Commissioned character portrait of a blond man with glasses and a moustache' },

  { id: 'crimson-mist-page-1', title: 'Crimson Mist — Page 1', src: './assets/storyboarding/Crimson Mist page1.jpeg', w: 968, h: 1600, categories: ['comics'], type: 'storyboarding', description: 'Manga storyboard — opening page.', alt: 'Crimson Mist storyboard first page with title, sword imagery and opening panels', hoverNote: 'crimsonm-1' },
  { id: 'crimson-mist-page-2', title: 'Crimson Mist — Page 2', src: './assets/storyboarding/Crimson Mist page2.jpeg', w: 968, h: 1600, categories: ['comics'], type: 'storyboarding', description: 'Manga storyboard — second page.', alt: 'Crimson Mist storyboard second page showing a multi-panel sword fight sequence', hoverNote: 'crimsonm-2' },
  { id: 'crimson-mist-page-3', title: 'Crimson Mist — Page 3', src: './assets/storyboarding/Crimson Mist page3.jpeg', w: 968, h: 1600, categories: ['comics'], type: 'storyboarding', description: 'Manga storyboard — third page.', alt: 'Crimson Mist storyboard third page continuing the sword fight sequence', hoverNote: 'crimsonm-3' },
]
export const categories: { key: CatKey | 'commissions'; title: string; desc: string; image?: string; to: string }[] = [
  { key: 'illustration', title: 'Illustration', desc: 'Digital paintings, portraits and personal pieces.', image: img.wednesday, to: '/works?cat=illustration' },
  { key: 'character', title: 'Character Design', desc: 'Characters built from briefs, stories and references.', image: img.leonFinal, to: '/works?cat=character' },
  { key: 'commissions', title: 'Commissions', desc: 'Custom portraits and character work.', image: img.yougesh1, to: '/works?type=commissioned' },
  { key: 'graphic', title: 'Graphic Design', desc: 'Promotional graphics, visual identities and design pieces.', image: img.thankYouCard, to: '/works?cat=graphic' },
  { key: 'comics', title: 'Comics & Visual Storytelling', desc: 'Sequential art and visual narratives.', to: '/works?cat=comics' },
  { key: 'motion', title: 'Motion Studies', desc: 'Animation practice — a skill still being learned.', to: '/works?cat=motion' },
]
