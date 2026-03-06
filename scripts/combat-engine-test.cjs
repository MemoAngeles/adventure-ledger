#!/usr/bin/env node
/**
 * Combat Engine Test Suite
 */
const { attack, rollInitiative, partyCombat, rollD20, rollD6 } = require('./combat-engine.cjs');

let passed = 0, failed = 0;

function assert(condition, msg) {
  if (condition) { passed++; console.log(`  ✅ ${msg}`); }
  else { failed++; console.log(`  ❌ FAIL: ${msg}`); }
}

// Test 1: Dice ranges
console.log('\n=== Test 1: Dice Rolls ===');
const d20s = Array.from({length: 1000}, () => rollD20());
const d6s = Array.from({length: 1000}, () => rollD6());
assert(Math.min(...d20s) === 1, 'd20 min is 1');
assert(Math.max(...d20s) === 20, 'd20 max is 20');
assert(Math.min(...d6s) === 1, 'd6 min is 1');
assert(Math.max(...d6s) === 6, 'd6 max is 6');

// Test 2: Attack result structure
console.log('\n=== Test 2: Attack Result Structure ===');
const kenshi = { name: 'Kenshi', type: 'KillaBear', hp: 26, atk: 6, def: 5, spd: 5 };
const enemy = { name: 'Swiftclaw', type: 'Enemy', hp: 12, atk: 4, def: 3, spd: 5 };
const r = attack(kenshi, enemy);
assert(typeof r.hit === 'boolean', 'hit is boolean');
assert(typeof r.crit === 'boolean', 'crit is boolean');
assert(typeof r.fumble === 'boolean', 'fumble is boolean');
assert(typeof r.damage === 'number', 'damage is number');
assert(typeof r.attackRoll === 'number', 'attackRoll is number');
assert(typeof r.defenseRoll === 'number', 'defenseRoll is number');
assert(typeof r.narrative_hint === 'string', 'narrative_hint is string');
assert(r.attacker === 'Kenshi', 'attacker name correct');
assert(r.defender === 'Swiftclaw', 'defender name correct');

// Test 3: Fumbles and crits exist over many rolls
console.log('\n=== Test 3: Crits & Fumbles (statistical) ===');
let crits = 0, fumbles = 0, hits = 0, misses = 0;
for (let i = 0; i < 10000; i++) {
  const res = attack(kenshi, enemy);
  if (res.crit) crits++;
  if (res.fumble) fumbles++;
  if (res.hit) hits++;
  else misses++;
}
assert(crits > 0, `Crits occurred: ${crits}/10000 (~5% expected)`);
assert(fumbles > 0, `Fumbles occurred: ${fumbles}/10000 (~5% expected)`);
assert(hits > misses, `Hits (${hits}) > Misses (${misses}) — attacker has advantage`);
console.log(`  📊 Hit rate: ${(hits/100).toFixed(1)}%, Crit rate: ${(crits/100).toFixed(1)}%, Fumble rate: ${(fumbles/100).toFixed(1)}%`);

// Test 4: Damage is always 0 on miss
console.log('\n=== Test 4: No damage on miss ===');
let badDamage = false;
for (let i = 0; i < 5000; i++) {
  const res = attack(kenshi, enemy);
  if (!res.hit && res.damage > 0) badDamage = true;
}
assert(!badDamage, 'No damage dealt on misses');

// Test 5: Crit doubles damage
console.log('\n=== Test 5: Crit damage ===');
let critDamages = [];
for (let i = 0; i < 50000; i++) {
  const res = attack(kenshi, enemy);
  if (res.crit) critDamages.push(res.damage);
}
const avgCrit = critDamages.reduce((a, b) => a + b, 0) / critDamages.length;
assert(avgCrit > 5, `Average crit damage ${avgCrit.toFixed(1)} > 5 (doubled base)`);

// Test 6: Initiative sorting
console.log('\n=== Test 6: Initiative ===');
const order = rollInitiative([
  { name: 'Slow', spd: 1 },
  { name: 'Fast', spd: 10 },
  { name: 'Medium', spd: 5 },
]);
assert(order[0].name === 'Fast', 'Fastest goes first');
assert(order[2].name === 'Slow', 'Slowest goes last');

// Test 7: Party combat
console.log('\n=== Test 7: Party Combat ===');
const party = [
  { name: 'Kenshi', hp: 26, atk: 6, def: 5, spd: 5 },
  { name: 'Crusher', hp: 27, atk: 7, def: 3, spd: 4 },
  { name: 'Dynamo', hp: 24, atk: 4, def: 5, spd: 4 },
];
const enemies = [
  { name: 'Swiftclaw A', hp: 12, atk: 4, def: 3, spd: 5 },
  { name: 'Swiftclaw B', hp: 12, atk: 4, def: 3, spd: 5 },
  { name: 'Swiftclaw C', hp: 12, atk: 4, def: 3, spd: 5 },
];
const battle = partyCombat(party, enemies);
assert(['victory', 'defeat', 'draw'].includes(battle.outcome), `Valid outcome: ${battle.outcome}`);
assert(battle.rounds.length > 0, `Battle lasted ${battle.rounds.length} rounds`);
assert(battle.survivors.length > 0, `${battle.survivors.length} survivors`);
assert(Array.isArray(battle.defeated), 'Defeated is array');

// Test 8: 100 battles for balance check
console.log('\n=== Test 8: Balance (100 battles, 3 bears vs 3 swiftclaws) ===');
let wins = 0;
for (let i = 0; i < 100; i++) {
  const res = partyCombat(
    party.map(p => ({ ...p })),
    enemies.map(e => ({ ...e }))
  );
  if (res.outcome === 'victory') wins++;
}
console.log(`  📊 Party wins: ${wins}/100`);
assert(wins > 50, `Party should win majority (${wins}%) — they have better stats`);

// Test 9: CLI character lookup (requires all_characters.json)
console.log('\n=== Test 9: Character DB Lookup ===');
try {
  const { loadCharacterDB, findCharacter } = require('./combat-engine.cjs');
  const db = loadCharacterDB();
  assert(db.length >= 40, `Database has ${db.length} characters (expected 40+)`);
  const k = findCharacter(db, 'Kenshi');
  assert(k && k.name === 'Kenshi', 'Found Kenshi by name');
  const m = findCharacter(db, '@Mztizo');
  assert(m && m.name === 'Kenshi', 'Found Kenshi by handle');
  const mm = findCharacter(db, 'Mean Muggin');
  assert(mm && mm.handle === '@FordFuknRanger', 'Found Mean Muggin');
} catch (e) {
  console.log(`  ⚠️  Skipped DB test: ${e.message}`);
}

// Summary
console.log(`\n${'='.repeat(40)}`);
console.log(`Results: ${passed} passed, ${failed} failed`);
if (failed === 0) console.log('🎉 All tests passed!');
else process.exit(1);
