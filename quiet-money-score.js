// Quiet Money Score: 40% reward(log) + 25% low-competition + 20% low-effort + 15% accessibility,
// percentile-normalized across scorable programs. See spec.
const WEIGHTS = { reward: 0.40, competition: 0.25, effort: 0.20, access: 0.15 };
const REWARD_FLOOR = 25000;
// Canonical "scorable universe" = only programs you can actually pursue today.
// The page leaderboard AND the public dataset MUST score over this SAME set, or the
// same program gets two different Quiet Money Scores (page vs. dataset divergence).
const ACTIVE_STATUSES = new Set(['active', 'between-intakes']);
const activeOnly = (programs) => programs.filter(p => ACTIVE_STATUSES.has(String(p.programStatus)));

function reward(p) {
  const v = p.realisticAmountMax ?? p.amountMax;
  return typeof v === 'number' && v > 0 ? v : null;
}
function compInt(p) { const n = parseInt(p.competitiveness, 10); return Number.isFinite(n) ? n : null; }
function num(p, k) { return typeof p[k] === 'number' ? p[k] : null; }

function _pctRanks(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const m = new Map();
  for (const v of new Set(values)) {
    let c = 0; for (const y of sorted) if (y <= v) c++;
    m.set(v, c / sorted.length);
  }
  return m;
}

function scorable(p) {
  return reward(p) !== null && reward(p) >= REWARD_FLOOR &&
    compInt(p) !== null && num(p, 'estimatedApplicationHours') !== null &&
    num(p, 'accessibilityScore') !== null;
}

function computeScores(programs) {
  const cand = programs.filter(scorable);
  const R = _pctRanks(cand.map(p => Math.log(reward(p))));
  const A = _pctRanks(cand.map(p => num(p, 'accessibilityScore')));
  const C = _pctRanks(cand.map(p => -compInt(p)));
  const E = _pctRanks(cand.map(p => -num(p, 'estimatedApplicationHours')));
  return cand.map(p => {
    const sub = {
      reward: R.get(Math.log(reward(p))),
      competition: C.get(-compInt(p)),
      effort: E.get(-num(p, 'estimatedApplicationHours')),
      access: A.get(num(p, 'accessibilityScore')),
    };
    const score = 100 * (WEIGHTS.reward * sub.reward + WEIGHTS.competition * sub.competition +
      WEIGHTS.effort * sub.effort + WEIGHTS.access * sub.access);
    return { ...p, quietMoneyScore: Math.round(score * 10) / 10, quietMoneySub: sub };
  }).sort((a, b) => b.quietMoneyScore - a.quietMoneyScore);
}

module.exports = { computeScores, _pctRanks, scorable, reward, compInt, WEIGHTS, REWARD_FLOOR, ACTIVE_STATUSES, activeOnly };
