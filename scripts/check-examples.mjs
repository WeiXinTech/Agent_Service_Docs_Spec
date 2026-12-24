#!/usr/bin/env node
// SPDX-License-Identifier: Apache-2.0
// Zero-dependency checks for the ASDS 0.2 examples and repository landmarks.
// Run from anywhere: node scripts/check-examples.mjs
// This script checks the repository examples. It is not a validator for a live site.

import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = join(ROOT, 'examples', 'site');
const HOME = join(SITE, 'llms.txt');
const SPEC_URL = 'https://github.com/WeiXinTech/Agent_Service_Docs_Spec';
const VERSION_RE = /^([0-9]{4})\.([0-9]{2})\.([0-9]{2})\.([1-9][0-9]*)$/;
const RFC3339_RE = /^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(?:\.[0-9]+)?(?:Z|[+-][0-9]{2}:[0-9]{2})$/;
const CHANGE_TYPES = new Set(['added', 'changed', 'fixed', 'removed', 'deprecated']);
const KINDS = new Set(['guide', 'reference', 'use-case', 'change-record', 'external-reference']);
const ACCESS_LEVELS = new Set(['public', 'registered', 'organization', 'internal']);

let checks = 0;
const errors = [];
const notes = [];

function check(condition, message) {
  checks += 1;
  if (!condition) errors.push(message);
}

function checkEqual(actual, expected, message) {
  check(actual === expected, `${message} (expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)})`);
}

function readText(path) {
  return readFileSync(path, 'utf8').replace(/^\uFEFF/, '');
}

function readLines(path) {
  return readText(path).split(/\r?\n/);
}

function isFence(line) {
  return /^\s*(```|~~~)/.test(line);
}

function headings(lines) {
  const result = [];
  let fenced = false;
  lines.forEach((line, index) => {
    if (isFence(line)) {
      fenced = !fenced;
      return;
    }
    if (fenced) return;
    const match = /^(#{1,6})\s+(.*)$/.exec(line);
    if (match) result.push({ level: match[1].length, text: match[2].trim(), index });
  });
  return result;
}

function markdownLinks(lines, from = 0, to = lines.length) {
  const result = [];
  let fenced = false;
  for (let i = from; i < to; i += 1) {
    const line = lines[i];
    if (isFence(line)) {
      fenced = !fenced;
      continue;
    }
    if (fenced) continue;
    if (/^\s*!/.test(line)) continue;
    const re = /\[[^\]]*\]\(([^)]+)\)/g;
    let match;
    while ((match = re.exec(line)) !== null) {
      let target = match[1].trim();
      if (target.startsWith('<') && target.endsWith('>')) target = target.slice(1, -1);
      target = target.split(/\s+/)[0];
      result.push({ line: i + 1, target });
    }
  }
  return result;
}

function localTarget(baseFile, target) {
  if (!target || target.startsWith('#') || /^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith('//')) return null;
  const noFragment = target.split('#')[0].split('?')[0];
  if (!noFragment) return null;
  let decoded = noFragment;
  try { decoded = decodeURIComponent(noFragment); } catch { /* keep raw */ }
  return resolve(dirname(baseFile), decoded);
}

function isMarkdownTarget(target) {
  let pathname = target;
  if (/^https?:\/\//i.test(target)) {
    try { pathname = new URL(target).pathname; } catch { return false; }
  }
  return /\.md$/i.test(pathname.split('#')[0].split('?')[0]);
}

function utcDateOf(instant) {
  const date = new Date(instant);
  if (Number.isNaN(date.getTime())) return null;
  return date.toISOString().slice(0, 10);
}

function sameInstant(a, b) {
  return Date.parse(a) === Date.parse(b) && Number.isFinite(Date.parse(a));
}

// ---------------------------------------------------------------------------
// Repository landmarks
// ---------------------------------------------------------------------------

const requiredFiles = [
  'SPEC.md', 'README.md', 'README.zh.md', 'CHANGELOG.md', 'GOVERNANCE.md',
  'CONTRIBUTING.md', 'DIFFERENCES.md', 'MIGRATION.md', 'NOTICE', 'LICENSE',
  'LICENSE-CODE', 'licenses/MITNC-1.0.txt', 'examples/site/llms.txt',
  'scripts/check-examples.mjs', 'schemas/release-v2.schema.json'
];
for (const file of requiredFiles) {
  check(existsSync(join(ROOT, file)), `repository landmark missing: ${file}`);
}

const spec = readText(join(ROOT, 'SPEC.md'));
for (let n = 1; n <= 20; n += 1) {
  const id = `ASDS-${String(n).padStart(2, '0')}`;
  check(spec.includes(id), `SPEC.md does not mention ${id}`);
}
check(spec.includes('Spec: https://github.com/WeiXinTech/Agent_Service_Docs_Spec'), 'SPEC.md does not contain the literal Spec line');
check(spec.includes('This table is exhaustive'), 'SPEC.md lacks the closed-list statement');

// ---------------------------------------------------------------------------
// The home: inherited llms.txt v2.1 order, then the ASDS additions.
// ---------------------------------------------------------------------------

check(existsSync(HOME), 'missing examples/site/llms.txt');
const homeText = readText(HOME);
const homeLines = readLines(HOME);
const homeHeads = headings(homeLines);
const h1s = homeHeads.filter((h) => h.level === 1);
const h2s = homeHeads.filter((h) => h.level === 2);

checkEqual(h1s.length, 1, 'the home must have exactly one H1');
check(h2s.length >= 1, 'the home must have at least one H2 file-list section');
if (h1s.length === 1) checkEqual(h1s[0].index, 0, 'the H1 must be the first line of the home');

const firstH1 = h1s[0]?.index ?? -1;
let blockquoteIndex = -1;
for (let i = firstH1 + 1; i < homeLines.length; i += 1) {
  if (homeLines[i].trim() === '') continue;
  blockquoteIndex = /^\s*>/.test(homeLines[i]) ? i : -1;
  break;
}
check(blockquoteIndex > firstH1, 'a blockquote summary must follow the H1');

let baseUrlIndex = -1;
let baseUrl = null;
for (let i = blockquoteIndex + 1; i < homeLines.length; i += 1) {
  if (/^Base URL:\s*/.test(homeLines[i])) {
    baseUrlIndex = i;
    baseUrl = homeLines[i].replace(/^Base URL:\s*/, '').trim();
    break;
  }
  if (/^#{1,2}\s/.test(homeLines[i])) break;
}
check(baseUrlIndex > blockquoteIndex, 'the example Base URL must follow the blockquote');
check(/^https:\/\/.+\/$/.test(baseUrl ?? ''), 'Base URL must be an absolute HTTPS URL ending in /');

const firstH2 = h2s[0]?.index ?? homeLines.length;
function findLine(re, from, to) {
  for (let i = from; i < to; i += 1) if (re.test(homeLines[i])) return i;
  return -1;
}

const versionIndex = findLine(/^Site version:\s+/, baseUrlIndex + 1, firstH2);
const updatedIndex = findLine(/^Updated:\s+/, baseUrlIndex + 1, firstH2);
const changelogIndex = findLine(/^Changelog:\s+/, baseUrlIndex + 1, firstH2);
const specIndex = findLine(/^Spec:\s+/, baseUrlIndex + 1, firstH2);

check(versionIndex > baseUrlIndex, 'Site version must follow Base URL');
checkEqual(updatedIndex, versionIndex + 1, 'Updated must be the line directly after Site version');
checkEqual(changelogIndex, versionIndex + 2, 'Changelog must be the line directly after Updated');
checkEqual(specIndex, versionIndex + 3, 'Spec must be the line directly after Changelog');
check(specIndex < firstH2, 'the version block must appear before the first H2');

const siteVersion = homeLines[versionIndex]?.replace(/^Site version:\s+/, '').trim();
const updated = homeLines[updatedIndex]?.replace(/^Updated:\s+/, '').trim();
const changelogUrl = homeLines[changelogIndex]?.replace(/^Changelog:\s+/, '').trim();
const specValue = homeLines[specIndex]?.replace(/^Spec:\s+/, '').trim();

check(VERSION_RE.test(siteVersion ?? ''), `siteVersion must match YYYY.MM.DD.N, got ${JSON.stringify(siteVersion)}`);
check(RFC3339_RE.test(updated ?? ''), `Updated must be RFC 3339 with an offset, got ${JSON.stringify(updated)}`);
check(/^https:\/\//.test(changelogUrl ?? ''), 'Changelog must be an absolute HTTPS URL');
check(/\.md$/.test(changelogUrl ?? ''), 'Changelog must point to a Markdown change log');
checkEqual(specValue, SPEC_URL, 'Spec must be the literal ASDS repository URL');
if (VERSION_RE.test(siteVersion ?? '') && RFC3339_RE.test(updated ?? '')) {
  const match = VERSION_RE.exec(siteVersion);
  checkEqual(`${match[1]}-${match[2]}-${match[3]}`, utcDateOf(updated), 'the siteVersion date must equal the UTC date of Updated');
}

const detailHeads = homeHeads.filter((h) => h.level === 3 && h.index < firstH2);
check(detailHeads.length >= 1, 'the detail area before the first H2 must contain an H3 detail block');
check(homeHeads.filter((h) => h.level === 1).length === 1, 'the home must not add another H1 after the top');
check(homeHeads.slice(homeHeads.findIndex((h) => h.level === 2)).every((h) => h.level !== 1), 'H1 is reserved for the title');

// H2 file lists: at least one markdown link per section, and every link is Markdown.
for (let i = 0; i < h2s.length; i += 1) {
  const from = h2s[i].index;
  const to = i + 1 < h2s.length ? h2s[i + 1].index : homeLines.length;
  const listLinks = markdownLinks(homeLines, from + 1, to).filter((l) => {
    const line = homeLines[l.line - 1];
    return /^\s*[-*+]\s+/.test(line);
  });
  check(listLinks.length >= 1, `H2 section "${h2s[i].text}" has no file-list links`);
  for (const link of listLinks) {
    check(isMarkdownTarget(link.target), `H2 file-list link is not Markdown: ${link.target}`);
    check(!/\.(html?|json|atom|ya?ml|png|jpe?g|svg)(?:[?#]|$)/i.test(link.target), `H2 file-list link has a non-Markdown extension: ${link.target}`);
  }
}

// The detail area's two-to-four starting situations (ASDS-04).
const startHead = homeHeads.find((h) => h.level === 3 && /^Start here$/i.test(h.text));
check(Boolean(startHead), 'the home has no "Start here" detail block');
if (startHead) {
  const next = homeHeads.find((h) => h.index > startHead.index && h.level <= 3);
  const end = next ? next.index : firstH2;
  const startLinks = markdownLinks(homeLines, startHead.index + 1, end).filter((l) => /^\s*[-*+]\s+/.test(homeLines[l.line - 1]));
  check(startLinks.length >= 2 && startLinks.length <= 4, `"Start here" must have two to four links, got ${startLinks.length}`);
  for (const link of startLinks) check(isMarkdownTarget(link.target), `"Start here" link is not Markdown: ${link.target}`);
}

// ---------------------------------------------------------------------------
// Cross-page consistency of siteVersion.
// ---------------------------------------------------------------------------

function walk(dir, predicate) {
  const found = [];
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) found.push(...walk(path, predicate));
    else if (predicate(path)) found.push(path);
  }
  return found;
}

const siteMarkdown = walk(SITE, (path) => path.endsWith('.md'));
for (const file of siteMarkdown) {
  const text = readText(file);
  const versions = [...text.matchAll(/Site version:\*{0,2}\s+`?([^`\s|]+)`?/g)].map((m) => m[1]);
  check(versions.length >= 1, `${relative(ROOT, file)} does not expose "Site version:"`);
  for (const version of versions) checkEqual(version, siteVersion, `${relative(ROOT, file)} exposes a different siteVersion`);
}

// Every relative Markdown link in the example site resolves to a local file.
for (const file of siteMarkdown) {
  const lines = readLines(file);
  for (const link of markdownLinks(lines)) {
    const target = localTarget(file, link.target);
    if (!target) continue;
    check(existsSync(target) && statSync(target).isFile(), `${relative(ROOT, file)}:${link.line} links to missing file ${link.target}`);
  }
}

// The retired 0.1 entry must not be used by the examples.
for (const file of walk(join(ROOT, 'examples'), () => true)) {
  if (/\.(png|jpg|jpeg|webp|gif|zip)$/i.test(file)) continue;
  check(!readText(file).includes('agent-service-docs.md'), `${relative(ROOT, file)} still mentions the retired 0.1 entry path`);
}
check(!existsSync(join(ROOT, 'examples', 'agent-service-docs.md')), 'the 0.1 entry example still exists at the top of examples/');

// ---------------------------------------------------------------------------
// Use cases (ASDS-14).
// ---------------------------------------------------------------------------

const useCaseFiles = walk(join(SITE, 'use-cases'), (path) => path.endsWith('.md'));
check(useCaseFiles.length >= 2, 'the example site must have at least two use cases for the two-to-four starting situations');
for (const file of useCaseFiles) {
  const text = readText(file);
  const name = relative(ROOT, file);
  for (const field of ['id', 'title', 'status', 'audience', 'phase', 'lastReviewed']) {
    check(new RegExp('\\|\\s*`' + field + '`\\s*\\|').test(text), `${name}: use case is missing field ${field}`);
  }
  for (const heading of ['When to use', 'When not to use', 'Preconditions', 'Actors', 'Steps', 'Human decisions', 'Success evidence', 'Failure recovery']) {
    check(new RegExp('^## ' + heading + '\\s*$', 'm').test(text), `${name}: use case is missing section "${heading}"`);
  }
  check(/^\*\*Example:\*\*/m.test(text), `${name}: fictional/illustrative example is not labelled`);
  const stepsStart = text.indexOf('## Steps');
  const stepsEnd = text.indexOf('## ', stepsStart + 3);
  const steps = text.slice(stepsStart, stepsEnd === -1 ? undefined : stepsEnd);
  const actorSteps = [...steps.matchAll(/^\d+\.\s+\*\*(A|H)\b/gm)].length;
  check(actorSteps >= 2, `${name}: steps do not label actors (A/H)`);
  check(/\*\*H\b/.test(steps), `${name}: steps do not include a human actor or decision point`);
}

// ---------------------------------------------------------------------------
// External reference (ASDS-15).
// ---------------------------------------------------------------------------

const notePath = join(SITE, 'guides', 'third-party', 'desktop-local-computer.md');
check(existsSync(notePath), 'missing the external-reference example');
if (existsSync(notePath)) {
  const note = readText(notePath);
  for (const phrase of ['Third-party reference', 'not official', 'may expire', 'not a compatibility promise']) {
    check(note.toLowerCase().includes(phrase.toLowerCase()), `external reference is missing the label phrase: ${phrase}`);
  }
  for (const field of ['Service', 'Surface', 'Environment checked', 'Observed', 'Source', 'Status', 'Review after', 'What was tried', 'What was observed', 'Limitations']) {
    check(note.includes(field), `external reference is missing field: ${field}`);
  }
}

// ---------------------------------------------------------------------------
// The release ledger (ASDS-10 to ASDS-12).
// ---------------------------------------------------------------------------

const ledgerPath = join(SITE, 'changelog.json');
const ledger = JSON.parse(readText(ledgerPath));
checkEqual(ledger.schemaVersion, 'release-v2', 'ledger schemaVersion must be release-v2');
checkEqual(ledger.siteVersion, siteVersion, 'ledger siteVersion must equal the home siteVersion');
check(RFC3339_RE.test(ledger.updatedAt ?? ''), 'ledger updatedAt must be RFC 3339 with an offset');
check(sameInstant(ledger.updatedAt, updated), 'ledger updatedAt must equal the home Updated instant');
check(Array.isArray(ledger.entries) && ledger.entries.length >= 1, 'ledger entries must be a non-empty array');

let previousTime = Infinity;
for (const [index, entry] of ledger.entries.entries()) {
  const where = `ledger entry ${index + 1} (${entry.version})`;
  for (const field of ['version', 'publishedAt', 'title', 'summary', 'audiences', 'changes', 'breaking', 'migration']) {
    check(Object.hasOwn(entry, field), `${where}: missing ${field}`);
  }
  check(RFC3339_RE.test(entry.publishedAt ?? ''), `${where}: publishedAt must be RFC 3339 with an offset`);
  check(typeof entry.title === 'string' && entry.title.length > 0, `${where}: title must be non-empty`);
  check(typeof entry.summary === 'string' && entry.summary.length > 0, `${where}: summary must be non-empty`);
  check(Array.isArray(entry.audiences) && entry.audiences.length > 0, `${where}: audiences must be non-empty`);
  for (const audience of entry.audiences ?? []) check(['human', 'agent'].includes(audience), `${where}: unknown audience ${audience}`);
  check(Array.isArray(entry.changes) && entry.changes.length > 0, `${where}: changes must be non-empty`);
  for (const change of entry.changes ?? []) {
    check(CHANGE_TYPES.has(change.type), `${where}: unknown change type ${change.type}`);
    check(typeof change.text === 'string' && change.text.length > 0, `${where}: change text must be non-empty`);
  }
  check(typeof entry.breaking === 'boolean', `${where}: breaking must be boolean`);
  if (entry.breaking) {
    check(typeof entry.migration === 'string' && entry.migration.length > 0, `${where}: a breaking entry must carry a migration note`);
  } else {
    check(entry.migration === null, `${where}: migration must be null when breaking is false`);
  }
  const when = Date.parse(entry.publishedAt);
  check(when <= previousTime, `${where}: entries must be newest first`);
  previousTime = when;

  if (entry.version === '2026.12.1') {
    notes.push(`${where}: historical 0.1 version preserved`);
  } else {
    const match = VERSION_RE.exec(entry.version);
    check(Boolean(match), `${where}: version does not match YYYY.MM.DD.N`);
    if (match) checkEqual(`${match[1]}-${match[2]}-${match[3]}`, utcDateOf(entry.publishedAt), `${where}: date part must equal the UTC date of publishedAt`);
  }
}
checkEqual(ledger.entries[0]?.version, ledger.siteVersion, 'the newest ledger entry must be the current siteVersion');
check(sameInstant(ledger.entries[0]?.publishedAt, ledger.updatedAt), 'the current entry publishedAt must equal ledger updatedAt');
check(ledger.entries.some((entry) => entry.version === '2026.12.1'), 'the historical 0.1 version 2026.12.1 must be preserved');
check(new Set(ledger.entries.map((entry) => entry.version)).size === ledger.entries.length, 'ledger versions must be unique');

// On a given UTC date, 0.2 versions start at 1 and continue without a gap.
const byDate = new Map();
for (const entry of ledger.entries) {
  const match = VERSION_RE.exec(entry.version);
  if (!match) continue;
  const date = `${match[1]}-${match[2]}-${match[3]}`;
  if (!byDate.has(date)) byDate.set(date, new Set());
  byDate.get(date).add(Number(match[4]));
}
for (const [date, numbers] of byDate) {
  const sorted = [...numbers].sort((a, b) => a - b);
  const contiguous = sorted.every((n, i) => n === i + 1);
  check(contiguous, `siteVersion sequence for ${date} must start at 1 and increase by 1: ${sorted.join(', ')}`);
}

// Rendered views must agree with the ledger.
const changelogMd = readText(join(SITE, 'changelog.md'));
const changelogVersions = [...changelogMd.matchAll(/Site version:\*{0,2}\s+`?([^`\s|]+)`?/g)].map((m) => m[1]);
check(changelogVersions.includes(siteVersion), 'Markdown change log does not expose the current siteVersion');
for (const entry of ledger.entries) check(changelogMd.includes(entry.version), `Markdown change log is missing entry ${entry.version}`);

const atom = readText(join(SITE, 'changelog.atom'));
check(atom.includes('xmlns:asds="https://github.com/WeiXinTech/Agent_Service_Docs_Spec/ns/0.2"'), 'Atom feed lacks the asds namespace');
check(atom.includes(`<asds:siteVersion>${siteVersion}</asds:siteVersion>`), 'Atom feed lacks the current asds:siteVersion');
check(atom.includes(`<updated>${updated}</updated>`), 'Atom feed-level updated does not equal the home Updated');
const atomEntries = [...atom.matchAll(/<entry>/g)].length;
checkEqual(atomEntries, ledger.entries.length, 'Atom entry count must equal the ledger entry count');

// ---------------------------------------------------------------------------
// Access and content-type metadata.
// ---------------------------------------------------------------------------

const policy = readText(join(ROOT, 'examples', 'access-policy.yaml'));
check(policy.includes(`siteVersion: "${siteVersion}"`), 'access-policy.yaml siteVersion must equal the home siteVersion');
check(policy.includes('url: /llms.txt'), 'access-policy.yaml does not use /llms.txt as the site home');
check(policy.includes('kind: external-reference'), 'access-policy.yaml has no external-reference example');
check(policy.includes('level: organization'), 'access-policy.yaml has no structured organisation level example');
check(policy.includes('access: internal'), 'access-policy.yaml has no internal-access example');
for (const m of policy.matchAll(/^\s+kind:\s*(\S+)\s*$/gm)) check(KINDS.has(m[1]), `access-policy.yaml has unknown kind ${m[1]}`);
for (const m of policy.matchAll(/^\s+access:\s*(\S+)\s*$/gm)) check(ACCESS_LEVELS.has(m[1]), `access-policy.yaml has unknown access level ${m[1]}`);

// ---------------------------------------------------------------------------
// README difference tables exist at the top level of both READMEs.
// ---------------------------------------------------------------------------

const readmeEn = readText(join(ROOT, 'README.md'));
const readmeZh = readText(join(ROOT, 'README.zh.md'));
check(readmeEn.includes('Differences from llms.txt v2.1'), 'README.md lacks the differences table heading');
check(readmeEn.includes('Inherited') && readmeEn.includes('Added') && readmeEn.includes('Tightened'), 'README.md differences table must use Inherited / Added / Tightened');
check(readmeZh.includes('与 llms.txt v2.1 的差异'), 'README.zh.md lacks the differences table heading');
check(readmeZh.includes('沿用') && readmeZh.includes('新增') && readmeZh.includes('收紧'), 'README.zh.md differences table must use 沿用 / 新增 / 收紧');

// ---------------------------------------------------------------------------

if (errors.length) {
  console.error(`check-examples: ${errors.length} failure(s), ${checks} checks run\n`);
  for (const error of errors) console.error(`  ✗ ${error}`);
  process.exit(1);
}

for (const note of notes) console.log(`note: ${note}`);
console.log(`check-examples: OK — ${checks} checks passed`);
