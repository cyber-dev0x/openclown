const ADJECTIVES = ['Quantum', 'AI-Powered', 'Blockchain', 'Hyper-Local', 'Zero-Config', 'Web3', 'Neuro'];
const NOUNS = ['Toaster', 'Standup Bot', 'Calendar', 'Sock Folder', 'Meeting Summarizer', 'Vibes Tracker', 'Nap Pod'];
const TAGLINES = [
  'Finally, {product} for the modern era.',
  '{product} — built different.',
  'We fixed {product}. You\'re welcome.',
  'The last {product} you\'ll ever need.',
  '{product} with AI. Obviously.',
];
const PRICES = ['$0/mo (with limitations)', '$9/mo', '$49/mo', 'Free forever*', 'Contact sales'];

export class FakeProductGenerator {
  generate() {
    const adj = ADJECTIVES[Math.floor(Math.random() * ADJECTIVES.length)];
    const noun = NOUNS[Math.floor(Math.random() * NOUNS.length)];
    const name = `${adj}${noun}`;
    const taglineTemplate = TAGLINES[Math.floor(Math.random() * TAGLINES.length)];
    const tagline = taglineTemplate.replace(/\{product\}/g, name);
    const price = PRICES[Math.floor(Math.random() * PRICES.length)];

    return {
      name,
      tagline,
      price,
      features: this._generateFeatures(),
      launchDate: 'April 1st',
    };
  }

  _generateFeatures() {
    const pool = [
      '99.9% uptime (the other 0.1% is vibes)',
      'Seamless integration with everything you already hate',
      'AI-generated explanations for why it broke',
      'Dark mode (light mode costs extra)',
      'Unlimited users (definition of "unlimited" subject to change)',
      'Real-time syncing (results may vary)',
      '24/7 support via a bot that escalates to another bot',
    ];
    return pool.sort(() => Math.random() - 0.5).slice(0, 4);
  }
}
