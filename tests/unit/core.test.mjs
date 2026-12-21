// Tier 2: independently authored project/JSON/geometry fixtures, no user data.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { defaultProject, validateProject, STYLES, PALETTES, SIZES, openVersion, projectBackup, parseBackup, parseLibrary, libraryText, pngDimensions, filename } from '../../core.mjs';
import { posterSvg, roomSvg } from '../../art.mjs';
import { PUBLIC_FILES, CSP } from '../../scripts/public-files.mjs';
const make = change => { const p = defaultProject(); change?.(p); return p; };
const record = (id = 'authored-1') => ({ id, createdAt: '2026-11-14T00:00:00.000Z', project: defaultProject() });

test('U01 default validates as an independent snapshot', () => { const p = defaultProject(), v = validateProject(p); v.art.variant = 99; assert.equal(p.art.variant, 7); });
test('U02 declared styles, palettes, and sizes are admitted', () => {
  for (const style of Object.keys(STYLES)) for (const palette of Object.keys(PALETTES)) for (const size of Object.keys(SIZES)) assert.doesNotThrow(() => validateProject(make(p => { Object.assign(p.art, { style, palette, size }); })));
});
test('U03 unknown fields and prototype-like JSON properties refuse', () => { assert.throws(() => validateProject({ ...defaultProject(), imageUrl: 'https://invalid.example/image' })); assert.throws(() => validateProject(JSON.parse(JSON.stringify(defaultProject()).replace('"title":', '"__proto__":{},"title":')))); });
const legacy = () => ({ ...defaultProject(), lamp: { kind: 'floor', visible: true, height: 160, diameter: 40, warmth: 'warm', side: 'left' } });
test('U04 only validated old backups can carry previous settings', () => {
  const project = legacy();
  const backup = version => JSON.stringify({ schema: 'pliego.project', version, project });
  assert.deepEqual(parseBackup(backup(1)), defaultProject());
  assert.throws(() => parseBackup(backup(2)));
  assert.throws(() => validateProject(project));
  project.lamp.height = 191;
  assert.throws(() => parseBackup(backup(1)));
  assert.throws(() => libraryText([{ ...record(), project }]));
});
test('U05 non-finite, fractional and outside wall/variant measures refuse', () => { for (const width of [NaN, Infinity, 179, 501, 300.5]) assert.throws(() => validateProject(make(p => { p.room.width = width; }))); for (const variant of [-1, 10000, 1.5]) assert.throws(() => validateProject(make(p => { p.art.variant = variant; }))); });
test('U06 empty, control, oversized and malformed Unicode names refuse', () => { for (const title of ['', '  ', 'a\nb', 'a'.repeat(81), '\ud800']) assert.throws(() => validateProject(make(p => { p.title = title; }))); assert.equal(validateProject(make(p => { p.title = 'Rincón 🌿'; })).title, 'Rincón 🌿'); });
test('U07 colors and shape identifiers cannot contain external content', () => { for (const wall of ['red', '#fff', 'url(https://invalid.example)', '#ffffff" onload="x']) assert.throws(() => validateProject(make(p => { p.room.wall = wall; }))); for (const style of ['<script>', 'external']) assert.throws(() => validateProject(make(p => { p.art.style = style; }))); });
test('U08 snapshots and returned dimensions do not expose mutable data', () => { const p = defaultProject(), v = validateProject(p); p.room.width = 450; assert.equal(v.room.width, 320); assert.equal(defaultProject().room.width, 320); });
test('U09 every SVG carries actual selected physical dimensions', () => { for (const [size, [w, h]] of Object.entries(SIZES)) { const svg = posterSvg(make(p => { p.art.size = size; })); assert.ok(svg.includes(`width="${w * 10}mm" height="${h * 10}mm"`)); assert.ok(svg.includes(`viewBox="0 0 600 ${600 * h / w}"`)); } });
test('U10 PNG previews preserve portrait ratio at 2400px high', () => { for (const [size, [w, h]] of Object.entries(SIZES)) { const dimensions = pngDimensions(make(p => { p.art.size = size; })); assert.deepEqual(dimensions, [Math.round(2400 * w / h), 2400]); } });
test('U11 same variant is deterministic and new variants change art', () => { const p = defaultProject(); assert.equal(posterSvg(p), posterSvg(p)); assert.notEqual(posterSvg(p), posterSvg(make(q => { q.art.variant += 1; }))); });
test('U12 all three families render distinct bounded literal graphics', () => { const drawings = Object.keys(STYLES).map(style => posterSvg(make(p => { p.art.style = style; }))); assert.equal(new Set(drawings).size, 3); for (const svg of drawings) { assert.ok(svg.length < 10000); assert.doesNotMatch(svg, /(?:script|foreignObject|https?:\/\/(?!www\.w3\.org))|\s(?:onload|onclick|href)=/i); } });
test('U13 title markup is quoted XML, never an SVG element', () => { const p = make(p => { p.title = '</title><script>authored</script>&"'; }); const svg = posterSvg(p); assert.ok(svg.includes('&lt;script&gt;authored&lt;/script&gt;')); assert.ok(!svg.includes('<script>')); assert.ok(roomSvg(p).includes('&amp;&quot;')); });
test('U14 room poster geometry is proportional to the measured wall', () => {
  for (const width of [180, 320, 500]) { const p = make(p => { p.room.width = width; }); const svg = roomSvg(p); const match = svg.match(/<svg x="([^"]+)" y="([^"]+)" xmlns=[\s\S]*?width="([^"]+)" height="([^"]+)"/); assert.ok(match); assert.equal(Number(match[3]), 50 * 900 / width); assert.equal(Number(match[4]), 70 * 900 / width); }
});
test('U15 old records survive opening and saving a new print unchanged', () => {
  const previous = { ...record(), project: legacy() };
  const entries = parseLibrary(JSON.stringify({ version: 1, entries: [previous] }));
  const print = openVersion(entries[0].project);
  assert.deepEqual(print, defaultProject());
  assert.doesNotMatch(roomSvg(print), /data-lamp|lámpara/);
  print.title = 'New work';
  const mixed = parseLibrary(libraryText([{ ...record('new'), project: print }, ...entries]));
  assert.deepEqual(mixed[1], previous);
  assert.deepEqual(mixed[0].project, print);
  assert.throws(() => parseLibrary(JSON.stringify({ version: 1, entries: [record()] })));
});
test('U16 editable project export round-trips only art and room data', () => { const p = make(p => { p.art.palette = 'cobalto'; p.room.width = 400; }); assert.deepEqual(parseBackup(projectBackup(p)), p); assert.equal(JSON.parse(projectBackup(p)).version, 2); assert.ok(!('lamp' in p)); });
test('U17 unsupported and malformed imports refuse without changing caller data', () => { const p = defaultProject(), before = JSON.stringify(p); for (const text of ['{', JSON.stringify({ schema: 'other', version: 1, project: p }), JSON.stringify({ schema: 'pliego.project', version: 3, project: p })]) assert.throws(() => parseBackup(text)); assert.equal(JSON.stringify(p), before); });
test('U18 import budget counts UTF8 bytes', () => { assert.throws(() => parseBackup('é'.repeat(33000)), /64 KB/); });
test('U19 library validates independent immutable versions and unique IDs', () => { const entries = [record(), record('authored-2')], parsed = parseLibrary(libraryText(entries)); parsed[0].project.title = 'changed'; assert.notEqual(entries[0].project.title, 'changed'); assert.throws(() => libraryText([record(), record()])); });
test('U20 corrupt, unknown and oversized libraries refuse', () => { for (const raw of ['{', '', '{"version":3,"entries":[]}', 'a'.repeat(200001)]) assert.throws(() => parseLibrary(raw)); assert.deepEqual(parseLibrary(null), []); });
test('U21 normalized invalid dates refuse', () => { const entry = record(); entry.createdAt = '2026-11-31T00:00:00.000Z'; assert.throws(() => libraryText([entry])); });
test('U22 local library cap prevents a twenty-first version', () => { assert.equal(parseLibrary(libraryText(Array.from({ length: 20 }, (_, i) => record(`id-${i}`)))).length, 20); assert.throws(() => libraryText(Array.from({ length: 21 }, (_, i) => record(`id-${i}`)))); });
test('U23 public allowlist and production CSP match the intended static boundary', async () => { const config = JSON.parse(await readFile(new URL('../../vercel.json', import.meta.url), 'utf8')); assert.equal(config.headers[0].headers.find(h => h.key === 'Content-Security-Policy').value, CSP); assert.equal(PUBLIC_FILES.length, 10); assert.ok(!PUBLIC_FILES.some(p => /(?:docs|tests|package|AGENTS)/.test(p))); });
test('U24 filenames use only validated art identity, not user-supplied names', () => { const p = make(p => { p.title = '../../authored "name"'; }); assert.equal(filename(p), 'pliego-sol-50x70-7'); });
