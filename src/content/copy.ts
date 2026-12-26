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
    // Mobile layout values are normalized [left, top, width, body height] fractions of the stage.
    windows: [
      // Default desktop layout mirrors the four marked rectangles in the supplied reference.
      // size is relative to the hero character image width; at is relative to the enlarged hidden layer.
      { label: 'meme.webp', alt: 'Large bust-up portrait detail of the original character', size: 0.56, at: [0.518, 0.144], mobile: [0.0765, 0.1803, 0.3343, 0.3439] },
      { label: 'meme.webp', alt: 'Small close-up detail of the original character hair and face', size: 0.353, at: [0.412, 0.151], mobile: [0.7121, 0.0364, 0.2669, 0.2848] },
      { label: 'meme.webp', alt: 'Close-up detail of the original character trousers and lower body', size: 0.282, at: [0.88, 0.207], mobile: [0.4483, 0.2152, 0.2654, 0.5424] },
      { label: 'meme.webp', alt: 'Close-up detail of the original character sleeve and hand', size: 0.26, at: [0.953, 0.12], mobile: [0.0300, 0.3364, 0.2534, 0.2606] },
    ] as { label: string; alt: string; size: number; at: [number, number]; mobile: [number, number, number, number] }[],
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
    process: { title: 'Process', label: '', note: '' },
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
    send: 'Send', sending: 'Sending…', success: 'Your email app should open with your message ready to send.',
    sendError: 'The message could not be sent. Please try again or message me on Instagram.',
    notConnected: 'Email contact is not configured yet. Please use the social links below.',
    errName: 'Please enter your name.', errEmail: 'Please enter a valid email address.', errMessage: 'Please write at least a short message (10+ characters).',
  },
  footer: { rights: 'All artwork is the artist’s own.' },
  mascot: { heroLabel: 'mascot / sticker' },
}
