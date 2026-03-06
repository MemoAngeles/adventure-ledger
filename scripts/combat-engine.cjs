#!/usr/bin/env node
/**
 * KillaBears Combat Engine
 * D&D-style d20 combat for the Primal Verse X/Twitter campaign
 * 
 * Usage:
 *   node combat-engine.js attack "Kenshi" "Swiftclaw A"
 *   node combat-engine.js party-battle party.json enemies.json
 *   
 * Or import as module:
 *   const { attack, partyCombat, rollD20, rollD6 } = require('./combat-engine');
 */

const fs = require('fs');
const path = require('path');

// ─── Dice ────────────────────────────────────────────────────────────────────

function rollD20() { return Math.floor(Math.random() * 20) + 1; }
function rollD6() { return Math.floor(Math.random() * 6) + 1; }

// ─── Single Attack Resolution ────────────────────────────────────────────────

/**
 * Resolve one attack: attacker vs defender
 * @param {Object} attacker - { name, type, hp, atk, def, spd, ... }
 * @param {Object} defender - same shape
 * @returns {Object} result
 */
function attack(attacker, defender) {
  const atkRoll = rollD20();
  const defRoll = rollD20();

  // Fumble check (nat 1 on attack)
  if (atkRoll === 1) {
    return {
      attacker: attacker.name,
      defender: defender.name,
      hit: false,
      crit: false,
      fumble: true,
      damage: 0,
      attackRoll: atkRoll,
      defenseRoll: defRoll,
      attackTotal: attacker.atk + atkRoll,
      defenseTotal: defender.def + defRoll,
      narrative_hint: `${attacker.name} stumbles! A terrible fumble!`
    };
  }

  const attackTotal = attacker.atk + atkRoll;
  const defenseTotal = defender.def + defRoll;
  const isCrit = atkRoll === 20;
  const isHit = isCrit || attackTotal > defenseTotal;

  if (!isHit) {
    return {
      attacker: attacker.name,
      defender: defender.name,
      hit: false,
      crit: false,
      fumble: false,
      damage: 0,
      attackRoll: atkRoll,
      defenseRoll: defRoll,
      attackTotal,
      defenseTotal,
      narrative_hint: `${defender.name} deflects ${attacker.name}'s strike!`
    };
  }

  // Damage calculation
  let baseDmg = rollD6();
  const diff = Math.max(0, attackTotal - defenseTotal);
  const bonus = Math.floor(diff / 3);
  let damage = baseDmg + bonus;

  if (isCrit) {
    damage *= 2;
  }

  const narrative_hint = isCrit
    ? `💥 CRITICAL HIT! ${attacker.name} devastates ${defender.name}!`
    : `${attacker.name} strikes ${defender.name} for ${damage} damage!`;

  return {
    attacker: attacker.name,
    defender: defender.name,
    hit: true,
    crit: isCrit,
    fumble: false,
    damage,
    attackRoll: atkRoll,
    defenseRoll: defRoll,
    attackTotal,
    defenseTotal,
    narrative_hint
  };
}

// ─── Initiative ──────────────────────────────────────────────────────────────

/**
 * Sort combatants by SPD (descending), tie-break with d20
 * @param {Object[]} combatants - array of { name, spd, ... }
 * @returns {Object[]} sorted by initiative
 */
function rollInitiative(combatants) {
  const withRolls = combatants.map(c => ({
    ...c,
    initiativeRoll: rollD20(),
  }));
  withRolls.sort((a, b) => {
    if (b.spd !== a.spd) return b.spd - a.spd;
    return b.initiativeRoll - a.initiativeRoll;
  });
  return withRolls;
}

// ─── Party Combat ────────────────────────────────────────────────────────────

/**
 * Run a full party-vs-party combat encounter
 * @param {Object[]} party - array of character objects (allies)
 * @param {Object[]} enemies - array of enemy objects
 * @param {Object} [opts] - { maxRounds: 20 }
 * @returns {Object} { rounds: [...], survivors, defeated, log }
 */
function partyCombat(party, enemies, opts = {}) {
  const maxRounds = opts.maxRounds || 20;

  // Deep clone to track HP
  const allies = party.map(c => ({ ...c, team: 'party', currentHp: c.hp }));
  const foes = enemies.map(c => ({ ...c, team: 'enemy', currentHp: c.hp }));
  const all = [...allies, ...foes];

  const rounds = [];
  let roundNum = 0;

  while (roundNum < maxRounds) {
    roundNum++;
    const alive = all.filter(c => c.currentHp > 0);
    const aliveAllies = alive.filter(c => c.team === 'party');
    const aliveFoes = alive.filter(c => c.team === 'enemy');

    if (aliveAllies.length === 0 || aliveFoes.length === 0) break;

    const order = rollInitiative(alive);
    const roundLog = { round: roundNum, actions: [] };

    for (const actor of order) {
      if (actor.currentHp <= 0) continue;

      // Pick a random living target from opposing team
      const targets = all.filter(c => c.currentHp > 0 && c.team !== actor.team);
      if (targets.length === 0) break;

      const target = targets[Math.floor(Math.random() * targets.length)];
      const result = attack(actor, target);

      if (result.hit) {
        target.currentHp = Math.max(0, target.currentHp - result.damage);
        result.defenderHpAfter = target.currentHp;
        result.defenderMaxHp = target.hp;
        if (target.currentHp <= 0) {
          result.narrative_hint += ` ${target.name} is DOWN! ☠️`;
        }
      }

      roundLog.actions.push(result);
    }

    rounds.push(roundLog);

    // Check end conditions again
    if (all.filter(c => c.currentHp > 0 && c.team === 'party').length === 0) break;
    if (all.filter(c => c.currentHp > 0 && c.team === 'enemy').length === 0) break;
  }

  const survivors = all.filter(c => c.currentHp > 0).map(c => ({
    name: c.name,
    team: c.team,
    hp: c.currentHp,
    maxHp: c.hp
  }));

  const defeated = all.filter(c => c.currentHp <= 0).map(c => ({
    name: c.name,
    team: c.team
  }));

  const partyWon = all.some(c => c.currentHp > 0 && c.team === 'party');
  const enemyWon = all.some(c => c.currentHp > 0 && c.team === 'enemy');

  let outcome = 'draw';
  if (partyWon && !enemyWon) outcome = 'victory';
  else if (enemyWon && !partyWon) outcome = 'defeat';

  return { outcome, rounds, survivors, defeated, totalRounds: rounds.length };
}

// ─── Character Database Loader ───────────────────────────────────────────────

function loadCharacterDB() {
  const dbPath = path.join(__dirname, '..', 'characters', 'all_characters.json');
  if (!fs.existsSync(dbPath)) {
    console.error('Character database not found at', dbPath);
    process.exit(1);
  }
  return JSON.parse(fs.readFileSync(dbPath, 'utf8'));
}

function findCharacter(db, nameOrHandle) {
  const q = nameOrHandle.toLowerCase();
  return db.find(c =>
    c.name.toLowerCase() === q ||
    c.handle.toLowerCase() === q ||
    c.name.toLowerCase().includes(q)
  );
}

// ─── CLI ─────────────────────────────────────────────────────────────────────

function cli() {
  const args = process.argv.slice(2);
  if (args.length === 0) {
    console.log('Usage:');
    console.log('  node combat-engine.js attack "Name1" "Name2"');
    console.log('  node combat-engine.js battle "Name1,Name2" "Enemy1,Enemy2"');
    console.log('  node combat-engine.js test');
    process.exit(0);
  }

  const cmd = args[0];

  if (cmd === 'attack') {
    const db = loadCharacterDB();
    const a = findCharacter(db, args[1]);
    const d = findCharacter(db, args[2]);
    if (!a) { console.error(`Character not found: ${args[1]}`); process.exit(1); }
    if (!d) { console.error(`Character not found: ${args[2]}`); process.exit(1); }
    const result = attack(a, d);
    console.log(JSON.stringify(result, null, 2));
  }

  else if (cmd === 'battle') {
    const db = loadCharacterDB();
    const partyNames = args[1].split(',').map(s => s.trim());
    const enemyNames = args[2].split(',').map(s => s.trim());

    const partyChars = partyNames.map(n => {
      const c = findCharacter(db, n);
      if (!c) { console.error(`Character not found: ${n}`); process.exit(1); }
      return c;
    });
    const enemyChars = enemyNames.map(n => {
      const c = findCharacter(db, n);
      if (!c) { console.error(`Character not found: ${n}`); process.exit(1); }
      return c;
    });

    const result = partyCombat(partyChars, enemyChars);
    console.log(JSON.stringify(result, null, 2));
  }

  else if (cmd === 'test') {
    runTests();
  }

  else {
    console.error(`Unknown command: ${cmd}`);
    process.exit(1);
  }
}

// ─── Quick Self-Test ─────────────────────────────────────────────────────────

function runTests() {
  console.log('=== Combat Engine Tests ===\n');

  const kenshi = { name: 'Kenshi', type: 'KillaBear', hp: 26, atk: 6, def: 5, spd: 5 };
  const swiftclaw = { name: 'Swiftclaw A', type: 'Enemy', hp: 12, atk: 4, def: 3, spd: 5 };

  console.log('--- Single Attack: Kenshi vs Swiftclaw ---');
  const r = attack(kenshi, swiftclaw);
  console.log(JSON.stringify(r, null, 2));

  console.log('\n--- Initiative Roll ---');
  const order = rollInitiative([kenshi, swiftclaw,
    { name: 'Crusher', spd: 4 },
    { name: 'Rainbow King', spd: 7 }
  ]);
  console.log('Order:', order.map(c => `${c.name} (SPD ${c.spd}, roll ${c.initiativeRoll})`).join(' > '));

  console.log('\n--- Party Battle: 3v3 ---');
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
  console.log(`Outcome: ${battle.outcome} in ${battle.totalRounds} rounds`);
  console.log('Survivors:', battle.survivors.map(s => `${s.name} (${s.hp}/${s.maxHp})`).join(', '));
  console.log('Defeated:', battle.defeated.map(d => d.name).join(', '));

  // Run 100 battles for statistical validation
  console.log('\n--- Statistical Test: 100 battles ---');
  let wins = 0, losses = 0, draws = 0;
  for (let i = 0; i < 100; i++) {
    const res = partyCombat(
      party.map(p => ({ ...p })),
      enemies.map(e => ({ ...e }))
    );
    if (res.outcome === 'victory') wins++;
    else if (res.outcome === 'defeat') losses++;
    else draws++;
  }
  console.log(`Party wins: ${wins}, Losses: ${losses}, Draws: ${draws}`);
  console.log('\n✅ All tests complete!');
}

// ─── Module Exports ──────────────────────────────────────────────────────────

module.exports = { attack, rollInitiative, partyCombat, rollD20, rollD6, findCharacter, loadCharacterDB };

// Run CLI if called directly
if (require.main === module) {
  cli();
}
