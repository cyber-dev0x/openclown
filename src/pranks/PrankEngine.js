import { PRANK_TYPES, TONE } from './constants.js';

const PRANK_TEMPLATES = {
  [PRANK_TYPES.OFFICE]: [
    'Wrap every item on {target}\'s desk in aluminum foil.',
    'Replace all the photos in {target}\'s office with photos of Nicolas Cage.',
    'Put googly eyes on everything in the fridge.',
    'Set {target}\'s desktop wallpaper to a screenshot of their own desktop.',
    'Forward {target}\'s phone to the weather hotline.',
  ],
  [PRANK_TYPES.DIGITAL]: [
    'Set {target}\'s browser homepage to the Wikipedia page for "Dull, Scotland".',
    'Add a .jpg of a loading spinner as their desktop background.',
    'Create a folder called "Important Stuff" containing only a picture of a clown.',
    'Rename every file on {target}\'s desktop to "lol".',
    'Map their Caps Lock key to open calculator instead.',
  ],
  [PRANK_TYPES.SOCIAL]: [
    'Announce that you\'re quitting your job to become a professional rock stacker.',
    'Post that you\'ve "cracked the algorithm" and it\'s just posting at 3am.',
    'Change your LinkedIn title to "Chief Vibes Architect".',
  ],
};

export class PrankEngine {
  constructor(options = {}) {
    this.tone = options.tone ?? TONE.ABSURD;
    this.safeMode = options.safeMode ?? true;
  }

  generate(type = PRANK_TYPES.OFFICE, target = 'your colleague') {
    const templates = PRANK_TEMPLATES[type];
    if (!templates) throw new Error(`Unknown prank type: ${type}`);

    const template = templates[Math.floor(Math.random() * templates.length)];
    return template.replace(/\{target\}/g, target);
  }

  generateBatch(count = 5, type = PRANK_TYPES.OFFICE, target = 'your colleague') {
    return Array.from({ length: count }, () => this.generate(type, target));
  }

  rate(prank) {
    const length = prank.length;
    const crueltyScore = ['fire', 'delete', 'destroy', 'ruin'].some(w => prank.toLowerCase().includes(w)) ? 3 : 0;
    const funScore = Math.min(10, Math.floor(length / 10)) + Math.floor(Math.random() * 3);
    return {
      fun: Math.min(10, funScore),
      cruelty: crueltyScore,
      originality: Math.floor(Math.random() * 5) + 5,
      verdict: crueltyScore > 2 ? 'Too mean 🚫' : funScore > 7 ? 'Elite prank 🎪' : 'Solid choice 👍',
    };
  }
}
