// Checks for the capacity planner counting. Run: node scripts/capacity-check.mjs
import assert from 'node:assert/strict';
import { compute, suggest, hangsOn, hireHelpsFrom, opensNewShortWeek, ownHours } from '../src/lib/capacity/engine.ts';
import { assumptions as A, consultants, deals } from '../src/lib/capacity/sample.ts';

const show = process.argv.includes('--show');
const pct = (c) => (c.status === 'none' ? '  ·' : String(Math.round(c.load * 100)).padStart(3));

for (const view of ['signed', 'weighted', 'all']) {
  const plan = compute(consultants, deals, A, view);
  if (show) {
    console.log(`\n== ${view}: ${plan.shortCells} short weeks, ${Math.round(plan.shortHours)} h missing`);
    console.log('total      ', plan.total.map(pct).join(' '));
    for (const p of plan.pools) {
      console.log(p.padEnd(11), plan.cells[p].map((c) => pct(c) + (c.status === 'short' ? '!' : c.status === 'tight' ? '~' : ' ')).join(''));
    }
    for (const s of suggest(consultants, deals, A, view)) console.log('  move', JSON.stringify(s.move), 'saves', Math.round(s.saves));
  }

  // 1. The whole team row is the sum of the pools.
  for (let w = 0; w < A.weeks; w++) {
    const d = plan.pools.reduce((s, p) => s + plan.cells[p][w].demand, 0);
    const c = plan.pools.reduce((s, p) => s + plan.cells[p][w].capacity, 0);
    assert.ok(Math.abs(d - plan.total[w].demand) < 1e-6, 'total demand');
    assert.ok(Math.abs(c - plan.total[w].capacity) < 1e-6, 'total capacity');
  }

  // 2. Every cell adds up from its parts.
  for (const p of plan.pools)
    for (const cell of plan.cells[p]) {
      assert.ok(Math.abs(cell.deals.reduce((s, d) => s + d.hours, 0) - cell.demand) < 1e-6, 'deal hours');
      assert.ok(Math.abs(cell.staff.reduce((s, d) => s + d.hours, 0) - cell.capacity) < 1e-6, 'staff hours');
    }

  // 3. Every suggested move removes shortage and opens no new short week.
  for (const s of suggest(consultants, deals, A, view)) {
    const after = compute(consultants, deals, A, view, [s.move]);
    assert.ok(after.shortHours < plan.shortHours, 'move removes shortage');
    assert.ok(!opensNewShortWeek(plan, after), 'move opens no new short week');
    assert.ok(Math.abs(plan.shortHours - after.shortHours - s.saves) < 1e-6, 'saves is honest');
  }

  // 4. Lending moves hours, it does not create them.
  const lends = suggest(consultants, deals, A, view).filter((s) => s.move.kind === 'lend').map((s) => s.move);
  const lent = compute(consultants, deals, A, view, lends);
  for (let w = 0; w < A.weeks; w++) assert.ok(Math.abs(lent.total[w].capacity - plan.total[w].capacity) < 1e-6, 'lend keeps total');

  // 5. Moving a start date moves the work, it does not lose any: same hours per pool when all of it stays in the window.
  const hours = (pl, p) => pl.cells[p].reduce((sum, c) => sum + c.demand, 0);
  const longest = Math.max(...Object.values(A.core).concat(Object.values(A.payroll)).map((x) => x.length));
  const inside = deals.filter((d) => d.kickoff >= 0 && d.kickoff + 1 + longest <= A.weeks);
  assert.ok(inside.length > 0, 'some deals to move');
  for (const d of inside) {
    const moved = compute(consultants, deals, A, view, [{ kind: 'shift', id: 'x', dealId: d.id, by: 1 }]);
    for (const p of plan.pools) assert.ok(Math.abs(hours(moved, p) - hours(plan, p)) < 1e-6, 'shift keeps hours');
  }
}

// 6. Signed only is never above weighted, weighted never above all.
const s = compute(consultants, deals, A, 'signed');
const w = compute(consultants, deals, A, 'weighted');
const a = compute(consultants, deals, A, 'all');
for (const p of s.pools)
  for (let i = 0; i < A.weeks; i++) {
    assert.ok(s.cells[p][i].demand <= w.cells[p][i].demand + 1e-6, 'signed <= weighted');
    assert.ok(w.cells[p][i].demand <= a.cells[p][i].demand + 1e-6, 'weighted <= all');
  }

// 7. Absence and ramp.
const away = consultants.find((c) => c.off.length > 0);
assert.equal(ownHours(away, away.off[0], A), 0, 'away means zero hours');
const ramping = consultants.find((c) => c.joined !== undefined);
assert.ok(ownHours(ramping, ramping.joined + 1, A) < ownHours(ramping, ramping.joined + A.ramp.length, A), 'ramp grows');

// 8. A hinge deal, when reported, really is the one that flips the week.
for (const p of w.pools)
  for (let i = 0; i < A.weeks; i++) {
    const hit = hangsOn(consultants, deals, A, 'weighted', [], p, i);
    if (!hit) continue;
    const { id } = hit;
    const without = compute(consultants, deals.filter((d) => d.id !== id), A, 'weighted');
    assert.notEqual(without.cells[p][i].status, 'short', 'hinge deal flips the week');
    if (show) console.log('hinge', p, i, id);
  }

// 9. The short answers written on the page are true for this sample.
const shortIn = (pl) => pl.pools.filter((p) => pl.cells[p].some((c) => c.status === 'short'));
const camille = consultants.find((c) => c.lang === 'FR');
assert.deepEqual(shortIn(s), ['FR-core'], 'signed: only French is short');
assert.deepEqual(s.cells['FR-core'].flatMap((c, i) => (c.status === 'short' ? [i] : [])), camille.off, 'signed: only while the French colleague is away');
assert.deepEqual(shortIn(w).sort(), ['DE-payroll', 'FR-core'], 'weighted: French and German payroll');
assert.equal(shortIn(a).length, 4, 'all: four teams');
const reach = (view) => compute(consultants, deals, A, view, suggest(consultants, deals, A, view).map((x) => x.move)).shortCells;
assert.equal(reach('signed'), 0);
assert.equal(reach('weighted'), 0);
assert.ok(reach('all') > 0, 'all: moves are not enough');

console.log(`ok: ${deals.length} deals, ${consultants.length} people, hire helps from week ${hireHelpsFrom(A)}`);
