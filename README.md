<div align="center">

```
  ___                   ___  _
 / _ \ _ __   ___ _ __ / __\| | _____      ___ __
| | | | '_ \ / _ \ '_ | |   | |/ _ \ \ /\ / / '_ \
| |_| | |_) |  __/ | | | \__| | (_) \ V  V /| | | |
 \___/| .__/ \___|_| |_|\____/_|\___/ \_/\_/ |_| |_|
      |_|
```

**Open-source April Fools toolkit for the terminally online.**

[![npm](https://img.shields.io/npm/v/openclown?color=black&style=flat-square)](https://www.npmjs.com/package/openclown)
[![License: MIT](https://img.shields.io/badge/License-MIT-black.svg?style=flat-square)](LICENSE)
[![CI](https://img.shields.io/github/actions/workflow/status/cyber-dev0x/openclown/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/cyber-dev0x/openclown/actions)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D20-black?style=flat-square)](https://nodejs.org/)
[![Works on April 1st](https://img.shields.io/badge/works%20on-april%201st-red?style=flat-square)](#)

</div>

---

OpenClown is an open-source toolkit for generating pranks, fake breaking news headlines, and satirical SaaS product launches. Use it as a CLI or import it into your project.

> **Use responsibly.** Pranks are funny when no one gets hurt. Don't be that person.

## Install

```bash
npm install -g openclown
```

Or use without installing:

```bash
npx openclown prank office
```

## CLI

```bash
# Generate a random office prank
clown prank office

# Generate 5 fake breaking news headlines
clown headline 5

# Generate a fake SaaS product launch
clown product

# Show help
clown help
```

### Example output

```
$ clown prank digital

  🎪 Prank: Set your target's browser homepage to the Wikipedia page for "Dull, Scotland".
  📊 Fun: 8/10 | Cruelty: 0/10 | Elite prank 🎪
```

```
$ clown headline 3

  📰 Breaking Headlines:

  🚨 Scientists Confirms That Email Was a Mistake
     — Bloomberg

  📌 Tech CEO Reveals AI That Writes Apology Emails Automatically
     — TechCrunch

  🚨 Local Man Shockingly Admits The Real Blockchain Was the Friends We Made Along the Way
     — The Onion
```

```
$ clown product

  🚀 New Product Launch:

  QuantumNap Pod
  "The last QuantumNap Pod you'll ever need."
  Price: Free forever*
  Launch: April 1st

  Features:
    ✓ 99.9% uptime (the other 0.1% is vibes)
    ✓ Dark mode (light mode costs extra)
    ✓ AI-generated explanations for why it broke
    ✓ 24/7 support via a bot that escalates to another bot
```

## Programmatic Usage

```js
import { PrankEngine, HeadlineGenerator, FakeProductGenerator, PRANK_TYPES } from 'openclown';

// Generate pranks
const engine = new PrankEngine({ safeMode: true });
const prank = engine.generate(PRANK_TYPES.OFFICE, 'Dave from accounting');
const rating = engine.rate(prank);
console.log(prank, rating);

// Generate headlines
const gen = new HeadlineGenerator();
const headlines = gen.generate(5);
headlines.forEach(h => console.log(gen.formatForTwitter(h)));

// Generate a fake product
const products = new FakeProductGenerator();
const product = products.generate();
console.log(`${product.name} — ${product.tagline}`);
```

## API

### `PrankEngine`

```ts
new PrankEngine(options?: { tone?: string; safeMode?: boolean })

engine.generate(type?: PrankType, target?: string): string
engine.generateBatch(count?: number, type?: PrankType, target?: string): string[]
engine.rate(prank: string): { fun: number; cruelty: number; originality: number; verdict: string }
```

### `HeadlineGenerator`

```ts
new HeadlineGenerator()

generator.generate(count?: number): Headline[]
generator.formatForTwitter(headline: Headline): string
```

### `FakeProductGenerator`

```ts
new FakeProductGenerator()

generator.generate(): FakeProduct
```

### Prank Types

```js
import { PRANK_TYPES } from 'openclown';

PRANK_TYPES.OFFICE    // desk, kitchen, physical office pranks
PRANK_TYPES.DIGITAL   // computer, browser, desktop pranks
PRANK_TYPES.SOCIAL    // LinkedIn, Twitter, social media pranks
PRANK_TYPES.FAKE_NEWS // satirical news content
```

## Architecture

```
openclown/
├── src/
│   ├── pranks/
│   │   ├── PrankEngine.js       # Core prank generator + rating system
│   │   └── constants.js         # Prank types, targets, tone enums
│   ├── generators/
│   │   ├── HeadlineGenerator.js # Fake breaking news generator
│   │   └── FakeProductGenerator.js  # Satirical SaaS launch generator
│   ├── cli/
│   │   └── index.js             # CLI entry point
│   └── index.js                 # Public API exports
├── tests/
└── .github/workflows/ci.yml
```

## Contributing

PRs welcome. If you've got a genuinely funny prank template, open an issue.

```bash
git clone https://github.com/cyber-dev0x/openclown.git
cd openclown
npm install
npm test
```

**Rules for contributions:**
1. Pranks must be reversible and harmless
2. No content that targets specific real people
3. If it made you laugh out loud — it's probably in

## License

MIT — do whatever you want, just don't blame us.

---

<div align="center">
Made with 🤡 on April 1st
</div>
