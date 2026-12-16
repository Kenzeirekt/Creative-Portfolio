// ===== ALL PAGE TEXT — headings, labels, intros, button text, placeholders =====
// Edit any string here. [Square brackets] mark placeholder text still waiting for real content.
export const copy = {
  meta: {
    home: { title: 'Kenzei — Digital Artist & Character Designer', description: 'Explore the digital illustrations, character designs, commissioned artwork, graphic design and visual storytelling of Kenzei.' },
    works: { title: 'Works — Kenzei', description: 'Browse the illustrations, character designs, commissions and graphic design of Kenzei.' },
    profile: { title: 'Profile — Kenzei', description: 'About Kenzei: digital illustrator and character designer working in Clip Studio Paint.' },
    contact: { title: 'Contact — Kenzei', description: 'Commission, character design, illustration and graphic design enquiries for Kenzei.' },
  },
  hero: {
    ariaLabel: 'Introduction',
    charAlt: 'Original character: a green-haired fighter in a purple cropped top with huge sleeves and dark wide trousers, caught mid-leap',
    figLabel: '+ fig.01',
    hint: '+ drag / resize the windows',
    // draggable windows: size = fraction of the character width, at = [x, y] point of the character the window starts on
    windows: [
      { label: 'face_detail.webp', alt: 'Enlarged detail of the original character: face and hair', size: 0.3, at: [0.49, 0.15] },
      { label: 'sleeve_detail.webp', alt: 'Enlarged detail of the original character: shoulder and oversized sleeve', size: 0.26, at: [0.75, 0.36] },
      { label: 'legs_detail.webp', alt: 'Enlarged detail of the original character: trousers and legs', size: 0.24, at: [0.5, 0.58] },
    ] as { label: string; alt: string; size: number; at: [number, number] }[],
  },
  home: {
    events: { title: 'Event', label: 'schedule' },
    categories: { title: 'Works', label: 'creative categories' },
    selected: { title: 'Selected', label: 'pickup works', cta: 'All works →' },
    profile: { title: 'Profile', label: 'about', cta: 'More →', imageLabel: 'profile.webp', imageAlt: 'Representative character artwork by Kenzei' },
  },
  works: {
    title: 'WORKS', label: 'my creative work', reset: 'reset to all', empty: '(no works match this filter yet)',
    countOne: 'item', countMany: 'items', placeholderTag: 'PLACEHOLDER', viewProject: 'View project ↗',
  },
  profile: {
    title: 'PROFILE', label: 'artist', imageLabel: 'profile.webp', imageAlt: 'Representative character artwork by Kenzei', stickerLabel: 'sticker',
    process: { title: 'Process', label: 'outline — edit to match your workflow', note: '[Add process images or notes per step when available.]' },
    tools: { title: 'Tools', label: 'media', note: 'Started with pen, paper and markers; digital since.' },
    history: { title: 'History', label: 'timeline' },
    selected: { title: 'Selected', label: 'pickup works', cta: 'All works →' },
  },
  contact: {
    title: 'CONTACT', label: 'commissions & collaborations',
    intro: 'For commissions, character design, illustration, graphic design or collaborations, send a message. For a commission, include the details, preferred deadline and budget.',
    altLabel: '(or reach me directly)', stickerLabel: 'sticker_01.jpg', stickerAlt: 'Wednesday Addams illustration', mascotLabel: 'sticker slot',
  },
  form: {
    name: 'Name', email: 'Email address', type: 'Inquiry type', message: 'Message',
    messagePlaceholder: '[Describe your idea, references, deadline and budget]',
    send: 'Send', sending: 'Sending…', success: 'Thank you — your message was sent.',
    sendError: 'The message could not be sent. Please try again or message me on Instagram.',
    notConnected: '[Form not connected yet — set formEndpoint in src/content/site.ts. Until then it cannot send, so use Instagram.]',
    errName: 'Please enter your name.', errEmail: 'Please enter a valid email address.', errMessage: 'Please write at least a short message (10+ characters).',
  },
  footer: { rights: 'All artwork is the artist’s own.' },
  mascot: { heroLabel: 'mascot / sticker' },
}
