#!/usr/bin/env node
import { PrankEngine } from '../pranks/PrankEngine.js';
import { HeadlineGenerator } from '../generators/HeadlineGenerator.js';
import { FakeProductGenerator } from '../generators/FakeProductGenerator.js';
import { PRANK_TYPES } from '../pranks/constants.js';

const [,, command, ...args] = process.argv;

const engine = new PrankEngine();
const headlines = new HeadlineGenerator();
const products = new FakeProductGenerator();

const HELP = `
  🤡 OpenClown CLI — April Fools toolkit for the terminally online

  Commands:
    prank [office|digital|social]   Generate a random prank
    headline [count]                Generate fake breaking news
    product                         Generate a fake SaaS product launch
    help                            Show this message
`;

switch (command) {
  case 'prank': {
    const type = args[0] ?? PRANK_TYPES.OFFICE;
    const prank = engine.generate(type, 'your target');
    const rating = engine.rate(prank);
    console.log(`\n🎪 Prank: ${prank}`);
    console.log(`📊 Fun: ${rating.fun}/10 | Cruelty: ${rating.cruelty}/10 | ${rating.verdict}\n`);
    break;
  }
  case 'headline': {
    const count = parseInt(args[0] ?? '3', 10);
    const items = headlines.generate(count);
    console.log('\n📰 Breaking Headlines:\n');
    items.forEach(h => console.log(`  ${h.breaking ? '🚨' : '📌'} ${h.headline}\n     — ${h.source}\n`));
    break;
  }
  case 'product': {
    const p = products.generate();
    console.log(`\n🚀 New Product Launch:\n`);
    console.log(`  ${p.name}`);
    console.log(`  "${p.tagline}"`);
    console.log(`  Price: ${p.price}`);
    console.log(`  Launch: ${p.launchDate}`);
    console.log(`\n  Features:`);
    p.features.forEach(f => console.log(`    ✓ ${f}`));
    console.log();
    break;
  }
  default:
    console.log(HELP);
}
