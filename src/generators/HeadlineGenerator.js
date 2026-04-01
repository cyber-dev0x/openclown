const SUBJECTS = [
  'Local Man', 'Area Woman', 'Tech CEO', 'Scientists', 'Researchers',
  'Economists', 'World Leaders', 'Developers', 'The Government',
  'A Startup in San Francisco', 'NASA', 'Big Tech',
];

const VERBS = [
  'Discovers', 'Announces', 'Confirms', 'Reveals', 'Accidentally',
  'Quietly', 'Finally', 'Shockingly Admits', 'Claims to Have',
];

const OBJECTS = [
  'That Mondays Are Optional',
  'AI That Writes Apology Emails Automatically',
  'That Coffee Was the Metaverse All Along',
  'A New Productivity App That Actually Works',
  'Sentient Spreadsheet That Filed Its Own Taxes',
  'That Sleep Is Just Offline Mode',
  'That Email Was a Mistake',
  'The Real Blockchain Was the Friends We Made Along the Way',
  'That Meetings Could Have Been a Vibe',
  'An Algorithm That Predicts When You\'ll Regret Sending That Slack',
];

const SOURCES = [
  'TechCrunch', 'The Onion', 'Bloomberg', 'Reuters', 'BBC Breaking',
  'Wall Street Journal', 'Axios', 'The Verge',
];

export class HeadlineGenerator {
  generate(count = 1) {
    return Array.from({ length: count }, () => this._makeHeadline());
  }

  _makeHeadline() {
    const subject = SUBJECTS[Math.floor(Math.random() * SUBJECTS.length)];
    const verb = VERBS[Math.floor(Math.random() * VERBS.length)];
    const object = OBJECTS[Math.floor(Math.random() * OBJECTS.length)];
    const source = SOURCES[Math.floor(Math.random() * SOURCES.length)];

    return {
      headline: `${subject} ${verb} ${object}`,
      source,
      timestamp: new Date().toISOString(),
      breaking: Math.random() > 0.6,
    };
  }

  formatForTwitter(headline) {
    const tag = headline.breaking ? '🚨 BREAKING: ' : '';
    return `${tag}${headline.headline}\n\nvia @${headline.source.replace(/\s/g, '')}`;
  }
}
