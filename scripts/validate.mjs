#!/usr/bin/env node
// Checks a skill before it ships: the frontmatter is valid, the files it promises exist, and the landing page
// loads nothing from the network. No dependencies, so the check runs anywhere Node does.

import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const problems = [];

const read = (relative) => {
  const full = path.join(root, relative);
  if (!fs.existsSync(full)) {
    problems.push(`${relative} is missing`);
    return '';
  }
  return fs.readFileSync(full, 'utf8');
};

const skill = read('SKILL.md');

// Frontmatter: between the first two `---` lines.
const match = skill.match(/^---\n([\s\S]*?)\n---\n/);
if (!match) {
  problems.push('SKILL.md has no frontmatter');
} else {
  const front = match[1];
  const name = front.match(/^name:\s*(.+)$/m)?.[1]?.trim() ?? '';
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) problems.push(`name «${name}» is not a slug`);
  if (name !== path.basename(root)) problems.push(`name «${name}» does not match the directory «${path.basename(root)}»`);

  const description = (front.match(/^description:\s*\|?\n?([\s\S]*?)(?=^\w+:|\Z)/m)?.[1] ?? '')
    .split('\n')
    .map((line) => line.trim())
    .join(' ')
    .trim();
  if (description.length < 40) problems.push('description is too short to route on');
  if (description.length > 1024) problems.push(`description is ${description.length} characters, the limit is 1024`);
  if (!/load when|use when|use this/i.test(description)) problems.push('description does not say when to load the skill');

  const version = front.match(/version:\s*"?([0-9.]+)"?/)?.[1];
  const changelog = read('CHANGELOG.md');
  if (version && !changelog.includes(version)) problems.push(`CHANGELOG.md has no entry for ${version}`);
}

// Every file the skill mentions under references/ must exist.
for (const relative of ['references/personas.md', 'references/report-template.md']) {
  const body = read(relative);
  if (body && body.trim().length < 200) problems.push(`${relative} is too short to be a reference`);
  if (!skill.includes(path.basename(relative))) problems.push(`SKILL.md does not mention ${relative}`);
}

// The landing page: no remote assets. A page about an offline skill that pulls fonts and scripts from a CDN
// would be its own counter-example.
const page = read('docs/index.html');
for (const line of page.split('\n')) {
  if (/<(link|script|img)\b/i.test(line) && /(src|href)="https?:/i.test(line)) {
    problems.push(`docs/index.html loads a remote asset: ${line.trim().slice(0, 80)}`);
  }
}
read('docs/style.css');

if (problems.length) {
  console.error('Skill check failed:\n' + problems.map((problem) => `  - ${problem}`).join('\n'));
  process.exit(1);
}
console.log('Skill check passed: frontmatter, references, changelog and the landing page.');
