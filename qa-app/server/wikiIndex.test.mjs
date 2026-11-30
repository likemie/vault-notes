import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildQuartzUrl,
  expandRelatedEntries,
  getIndexStats,
  loadWikiGraph,
  loadWikiIndex,
  resolveGraphPath,
  resolveIndexPath,
  searchWikiIndex,
} from './wikiIndex.ts';

const __filename = fileURLToPath(import.meta.url);
const APP_DIR = path.resolve(path.dirname(__filename), '..');

test('loads bundled wiki-index.json and computes stats', () => {
  const indexPath = resolveIndexPath(APP_DIR);
  const entries = loadWikiIndex(indexPath);
  assert.ok(entries.length > 5000, `Expected >5000 entries, got ${entries.length}`);
  const stats = getIndexStats(entries);
  assert.ok(stats.concept > 0);
  assert.ok(stats.argument > 0);
});

test('searchWikiIndex matches English title, Chinese alias, and type filter', () => {
  const sample = [
    {
      title: 'Recontextualization',
      type: 'concept',
      path: 'wiki/concepts/sociology-of-education/Recontextualization.md',
      aliases: ['再情境化', 'recontextualisation'],
    },
    {
      title: 'APA Style',
      type: 'concept',
      path: 'wiki/concepts/academic-writing/APA Style.md',
      aliases: ['美国心理学会出版手册'],
    },
    {
      title: 'Bernstein_2000_Pedagogy',
      type: 'argument',
      path: 'wiki/arguments/books/Bernstein_2000_Pedagogy.md',
      aliases: ['再情境化规则'],
    },
  ];

  const byAlias = searchWikiIndex(sample, { query: '再情境化' });
  assert.equal(byAlias[0].title, 'Recontextualization');

  const onlyArgs = searchWikiIndex(sample, { query: '再情境化', type: 'argument' });
  assert.equal(onlyArgs.length, 1);
  assert.equal(onlyArgs[0].type, 'argument');
});

test('buildQuartzUrl encodes path cleanly', () => {
  const url = buildQuartzUrl(
    'wiki/concepts/academic-writing/APA Style.md',
    'https://likemie.github.io/',
  );
  assert.equal(url, 'https://likemie.github.io/wiki/concepts/academic-writing/APA-Style');
});

test('searchWikiIndex avoids EC and Document false positives inside Recontextualization sentences', () => {
  const indexPath = resolveIndexPath(APP_DIR);
  const entries = loadWikiIndex(indexPath);

  const sentenceHits = searchWikiIndex(entries, {
    query: '“再情境化（Recontextualization）”在知识库中有哪些核心界定与代表文献？',
    limit: 8,
  });
  const titles = sentenceHits.map((h) => h.title);
  assert.ok(titles.includes('Recontextualization'), `Expected Recontextualization in ${titles}`);
  assert.ok(!titles.includes('Document'), `Did not expect Document noise in ${titles}`);
  assert.ok(
    !titles.includes('European Commission'),
    `Did not expect European Commission noise in ${titles}`,
  );

  // Direct searches still work
  const ecHits = searchWikiIndex(entries, { query: 'EC', limit: 5 });
  assert.ok(ecHits.some((h) => h.title === 'European Commission'));

  const docHits = searchWikiIndex(entries, { query: '文献', limit: 5 });
  assert.ok(docHits.some((h) => h.title === 'Document'));
});

test('loads bundled wiki-graph.json and expands related entries up to targetDepth', () => {
  const entries = loadWikiIndex(resolveIndexPath(APP_DIR));
  const graphPath = resolveGraphPath(APP_DIR);
  assert.ok(graphPath, 'Expected bundled wiki-graph.json to exist');
  const graph = loadWikiGraph(graphPath);

  const seeds = searchWikiIndex(entries, { query: 'Recontextualization', limit: 3 });
  const expanded = expandRelatedEntries({
    seeds,
    entries,
    graph,
    query: 'Recontextualization',
    targetDepth: 10,
  });

  const related = expanded.filter((e) => e.relation !== 'seed');
  assert.equal(related.length, 10);
  const argCount = related.filter((e) => e.type === 'argument').length;
  assert.ok(argCount >= 5, `Expected Argument entries prioritized, got ${argCount}`);
});
