# Stat Framework — KillaBears Primal Verse

*Standardized stats for the D&D-style X/Twitter campaign*

---

## Base Stats by NFT Type

| Type | HP | ATK | DEF | SPD | Notes |
|------|-----|-----|-----|-----|-------|
| 🐻 OG KillaBear | 25 | 5 | 4 | 4 | Balanced frontliners |
| 🧸 KillaCub | 20 | 3 | 3 | 5 | Fast, fragile |
| 💾 KillaBit | 20 | 2 | 3 | 4 | Tech support, limited direct combat |
| 🧟 Mutant | 22 | 6 | 3 | 4 | High offense, glass cannon |
| 🤖 BearBot | 22 | 4 | 5 | 3 | Tanky, slow |

---

## Class Modifiers (added to base stats)

| Class | ATK | DEF | SPD | Special |
|-------|-----|-----|-----|---------|
| Berserker | +2 | -1 | — | Rage: +1 ATK when below 50% HP |
| Enforcer | +1 | +1 | — | Holdfast: can protect adjacent ally |
| Medic/Support | -1 | +1 | — | Heal: restore d6 HP to ally (1/battle) |
| Stalker/Assassin | — | -1 | +2 | Ambush: +3 damage on first strike |
| Tank/Guardian | — | +2 | -1 | Shield Wall: reduce party damage by 1 |
| Monk/Martial | +1 | — | +1 | Flurry: attack twice at -2 ATK each |
| Tech/Hacker | -2 | — | — | Hack, Scan, Shield Boost (see KillaBit actions) |
| Sovereign/Leader | — | — | — | Aura: +1 to all ally rolls |
| Bonded (Suzuika) | — | +1 | — | Bond abilities vary by Suzuika type |
| Stargazer | — | — | +2 | Perception: auto-detect ambushes |
| Blind Seer | — | +1 | +1 | Tremorsense: can't be flanked |
| Chaos Brawler | +1 | — | — | Wildcard: on nat 19-20, random bonus effect |
| Feral Operative | +2 | -1 | +1 | Frenzy: crit range 19-20 |
| Shadow Stalker | +1 | -1 | +2 | Vanish: can disengage without opportunity attack |
| Prismatic Sovereign | — | — | +2 | Prismatic Burst: d8 damage, 3-round cooldown |
| Field Medic | -1 | +1 | — | Triage: heal d6+2, 1/battle |
| Blind Monk | +1 | +1 | +1 | Inner Sight: immune to blind/illusion |

---

## Stat Calculation

**Final Stat = Base (from type) + Class Modifier**

Example: Kenshi (KillaBear + Blind Monk)
- HP: 25 + 0 = 25 → +1 for Monk resilience = **26**
- ATK: 5 + 1 = **6**
- DEF: 4 + 1 = **5**
- SPD: 4 + 1 = **5**

---

## Starting Inventory by Type

### 🐻 OG KillaBear — Full Survival Kit
- Emergency Rations x3
- Water Canteen (full)
- Flashlight
- GPS Beacon (non-functional in Primal Era)
- Portable Shelter

### 🧸 KillaCub — Light Kit
- Snack Pack x2
- Small Water Bottle
- Glow Stick
- Comfort Item (+1 morale checks)

### 💾 KillaBit — Digital Kit
- Self-powered (nuclear projection disc)
- Machine Interface Module
- Drone Uplink (if equipped)

### 🧟 Mutant — Salvaged Kit
- Scavenged Rations x2
- Rusty Canteen
- Random Salvage (roll d6 for item)

### 🤖 BearBot — Standard Issue
- Repair Kit
- Power Cell x2
- Basic Toolkit
- Armor Plating (cosmetic)

---

## Leveling System

### XP Thresholds

| Level | XP Required | Cumulative | Stat Gains |
|-------|-------------|------------|------------|
| 1 | 0 | 0 | Starting stats |
| 2 | 100 | 100 | +2 HP, +1 to any stat |
| 3 | 250 | 350 | +2 HP, +1 to any stat |
| 4 | 500 | 850 | +3 HP, +1 to any two stats |
| 5 | 1000 | 1850 | +3 HP, +1 to any two stats, new ability |

### XP Sources

| Source | XP |
|--------|-----|
| Minor encounter (Swiftclaw pack) | 25-50 |
| Major encounter (Elite/Boss) | 75-150 |
| Quest completion | 100-300 |
| Clever roleplay / narrative contribution | 10-25 |
| First blood in a battle | +10 bonus |

---

## Special Abilities

### Cooldowns
- **Per-battle** abilities: usable once per combat encounter
- **Cooldown X**: usable once, then X rounds before reuse
- **Passive**: always active, no cost

### Ability Categories
- **Offensive**: direct damage or debuff
- **Defensive**: heal, shield, or buff
- **Utility**: scan, hack, stealth, perception

### KillaBit Special Actions (from X_BATTLE_SYSTEM)

| Action | Roll | Effect | Cooldown |
|--------|------|--------|----------|
| Hack Enemy | d20, 14+ | Stun 1 enemy for 1 round | 2 rounds |
| Deploy Drone | Auto | Scout, reveal enemy stats | 1/battle |
| BearPod Strike | d20, 12+ | 2d6 damage | 3 rounds |
| Shield Boost | Auto | +5 temp HP to 1 ally | 1/battle |
| Scan | Auto | Reveal enemy weakness | 1/battle |

---

## Mutant Special Rules

- Crit range: 19-20 (instead of just 20)
- On natural 1: take 1 self-damage (Unstable trait)
- Feral Mutants: additional crit range but -1 DEF

---

*Framework v1.0 — March 2026*
