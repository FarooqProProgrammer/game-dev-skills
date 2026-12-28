#!/usr/bin/env node
// Checks the skills and every agent manifest. No dependencies: node scripts/validate.mjs
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const fail = (msg) => errors.push(msg);

const json = (path) => {
  try {
    return JSON.parse(readFileSync(join(root, path), 'utf8'));
  } catch (e) {
    fail(`${path}: ${e.message}`);
    return null;
  }
};

const manifests = [
  '.claude-plugin/plugin.json',
  '.codex-plugin/plugin.json',
  '.cursor-plugin/plugin.json',
  'gemini-extension.json',
];
const marketplaces = [
  '.claude-plugin/marketplace.json',
  '.agents/plugins/marketplace.json',
  '.cursor-plugin/marketplace.json',
];

const loaded = manifests.map((path) => [path, json(path)]);
const expected = loaded[0][1];
for (const [path, m] of loaded) {
  if (!m || !expected) continue;
  for (const key of ['name', 'version', 'description']) {
    if (m[key] !== expected[key]) fail(`${path}: "${key}" differs from ${manifests[0]}`);
  }
}
for (const path of marketplaces) {
  const m = json(path);
  if (m && !m.plugins?.some((p) => p.name === expected?.name)) {
    fail(`${path}: no plugin named "${expected?.name}"`);
  }
}
const context = json('gemini-extension.json')?.contextFileName;
if (!context || !existsSync(join(root, context))) fail('gemini-extension.json: contextFileName missing');

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
  );

const skillsDir = join(root, 'skills');
const skills = existsSync(skillsDir)
  ? readdirSync(skillsDir).filter((n) => statSync(join(skillsDir, n)).isDirectory())
  : [];
if (!skills.length) fail('skills/: no skills found');

for (const name of skills) {
  const dir = join(skillsDir, name);
  const file = join(dir, 'SKILL.md');
  if (!existsSync(file)) {
    fail(`skills/${name}: SKILL.md missing`);
    continue;
  }
  const front = readFileSync(file, 'utf8').match(/^---\n([\s\S]*?)\n---\n/)?.[1];
  if (!front) {
    fail(`skills/${name}: no frontmatter`);
    continue;
  }
  const field = (key) => front.match(new RegExp(`^${key}: (.*)$`, 'm'))?.[1].trim();
  const description = field('description');
  if (field('name') !== name) fail(`skills/${name}: name does not match folder`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) fail(`skills/${name}: bad name`);
  if (!description) fail(`skills/${name}: description missing`);
  else if (description.length > 1024) fail(`skills/${name}: description over 1024 characters`);
  // An unquoted ": " makes the line invalid YAML in strict parsers.
  else if (!description.startsWith('"') && description.includes(': ')) {
    fail(`skills/${name}: description has ": " and is not quoted`);
  }

  // A skill must work when its folder is copied on its own.
  for (const doc of walk(dir).filter((f) => f.endsWith('.md'))) {
    const text = readFileSync(doc, 'utf8').replace(/```[\s\S]*?```/g, '');
    const linked = [...text.matchAll(/\]\(([^)#\s]+)[^)]*\)/g)].map((m) => [m[1], dirname(doc)]);
    const named = [...text.matchAll(/`((?:references|scripts|assets)\/[\w./-]+\.\w+)`/g)].map(
      (m) => [m[1], dir],
    );
    for (const [target, base] of [...linked, ...named]) {
      if (/^[a-z]+:/i.test(target)) continue;
      const path = resolve(base, target);
      // motion-design is vendored upstream text; its links are relative to its own folder.
      if (doc.includes(`motion-design${sep}`)) continue;
      const where = relative(root, doc);
      if (!path.startsWith(dir + sep)) fail(`${where}: "${target}" leaves the skill folder`);
      else if (!existsSync(path) && !existsSync(resolve(dirname(doc), target))) {
        fail(`${where}: "${target}" does not exist`);
      }
    }
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  console.error(`\n${errors.length} problem(s)`);
  process.exit(1);
}
console.log(`OK: ${skills.length} skills, ${manifests.length + marketplaces.length} manifests`);
