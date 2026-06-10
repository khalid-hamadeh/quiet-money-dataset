// Reproduce every published Quiet Money Score from the published fields alone.
//
//   node reproduce.js
//
// Loads quiet-money-dataset.json, re-runs the open formula (quiet-money-score.js)
// over the published rows, and verifies the recomputed score matches the published
// `quietMoneyScore` for every scored program. No proprietary data required.
const assert = require('assert');
const { computeScores, activeOnly } = require('./quiet-money-score');

const rows = require('./quiet-money-dataset.json');
const published = rows.filter(r => r.quietMoneyScore !== '' && r.quietMoneyScore != null);
const recomputed = new Map(computeScores(activeOnly(rows)).map(p => [p.id, p.quietMoneyScore]));

assert.strictEqual(recomputed.size, published.length,
  'every published score should be reproducible from published fields');
for (const r of published) {
  assert.strictEqual(recomputed.get(r.id), r.quietMoneyScore,
    `score mismatch for program ${r.id} (${r.title})`);
}
console.log(`OK — reproduced all ${published.length} published Quiet Money Scores from the open data.`);
