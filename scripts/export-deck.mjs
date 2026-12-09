import { readFileSync, writeFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import assert from 'node:assert/strict';

const source = new URL('../cards.js', import.meta.url);
const output = new URL('../deck.json', import.meta.url);
const context = {};
runInNewContext(readFileSync(source, 'utf8'), context, {filename: 'cards.js'});
const cards = context.fortuneCards;
const ids = new Set();
const moods = ['calm', 'action', 'perspective'];
for (const card of cards) {
  assert.match(card.id, /^[a-z]+(?:-[a-z]+)*$/);
  assert.ok(!ids.has(card.id), 'Duplicate card ID: ' + card.id);
  ids.add(card.id);
  assert.ok(moods.includes(card.mood), 'Invalid mood: ' + card.id);
  for (const locale of ['zh-Hant', 'en']) {
    assert.ok(card[locale]?.length === 4 && card[locale].every(value => typeof value === 'string' && value.trim()),
      'Missing content for ' + card.id + ' in ' + locale);
  }
}
const exportCards = cards.map(card => {
  const translated = locale => {
    const [title, poem, reflection, action] = card[locale];
    return {title, poem, reflection, action};
  };
  return {id: card.id, mood: card.mood, 'zh-Hant': translated('zh-Hant'), en: translated('en')};
});
const json = JSON.stringify({schemaVersion: 1, cards: exportCards}, null, 2) + '\n';
if (process.argv.includes('--check')) {
  assert.equal(readFileSync(output, 'utf8').replace(/\r\n/g, '\n'), json, 'Run node scripts/export-deck.mjs to update deck.json');
} else {
  writeFileSync(output, json);
}
console.log('Validated ' + cards.length + ' bilingual cards');
