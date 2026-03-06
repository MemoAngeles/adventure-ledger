# Item Catalog 📦

*Every item in the campaign IS a Primal Kard. Find a Bone Axe in adventure? That's the same Bone Axe from the card game.*

> **Full item database:** [`data/items.json`](../data/items.json) — complete stats, effects, hex codes
> **Loot tables:** [`data/loot_tables.json`](../data/loot_tables.json) — encounter drop rates
> **Element system:** [`rules/ELEMENTS.md`](ELEMENTS.md) — elemental damage, immunity, affinities

---

## Tier System

Items come in tiers matching Primal Kards rarity. Tier determines power and price.

| Tier | Rarity | Strand Cost Range | Color | Examples |
|------|--------|-------------------|-------|----------|
| 🫐 **Blueberry** | Common | 3-20 ∿ | Blue | Rusty Blade, Forage Supplies, Stone Kunai |
| 🍋 **Lemon** | Uncommon | 8-25 ∿ | Yellow | Lightning Bolt, Regrowth, Arcturus Bone Amulet |
| 🍌 **Banana** | Rare | 25-50 ∿ | Gold | Lightning Storm, Thermal Regulator, Mirror of Opposition |
| 🍒 **Cherry** | Epic | 50-100 ∿ | Red | Void Shell Armor, Spirit Walker's Shroud, Cataclysm Quake |
| 🫐 **Blackberry** | Stakebound | 10-45 ∿ | Black | Charge Cell, Fomo's Beacon, Ursoth's Rage |

**Stakebound** items require staked KillaBears NFTs — their power scales with your stake.

---

## Equipment Slots

Characters can equip **3 items** at a time:

| Slot | What Goes Here | Examples |
|------|----------------|---------|
| ⚔️ **Weapon** | ATK-boosting gear | Bone Axe, Primal Spear, Steel Portal Spear |
| 🛡️ **Armor** | DEF/Shield gear | Ridgeback Scale Shield, Flint Helmet, Void Shell Armor |
| 💎 **Accessory** | Amulets, charms, special | Frostward Pendant, Arcturus Bone Amulet, Ursoth's Blessing |

**Swap rule:** You can swap equipment outside of combat freely. During combat, equipping costs 1 AP.

---

## Item Categories

### ⚔️ Weapons

Anything that increases ATK or deals bonus damage.

| Item | Tier | ATK Bonus | Special | Cost |
|------|------|-----------|---------|------|
| Rusty Blade | 🫐 | +1 | — | 5 ∿ |
| Bone Axe | 🫐 | +2 (temp) | Burst damage | 7 ∿ |
| Obsidian Knife | 🫐 | +1 | 15% Poison on hit | 10 ∿ |
| Primal Spear | 🫐 | +1 | Ranged | 12 ∿ |
| Bearclaw Dagger | 🫐 | +1 | Quick equip | 12 ∿ |
| Betsy's Revenge | 🫐 | +2 | 50% Root on hit (Nature) | 14 ∿ |
| Hunter's Bow | 🫐 | +1 Ranged DMG | Requires ammo | 15 ∿ |
| Steel Portal Spear | 🫐 | +2 | Ranged | 20 ∿ |
| Obsidian Gauntlet | ⬛ | +1 | Discharge: ignore Guard | 25 ∿ |

### 🛡️ Armor

DEF boosts, shields, and damage absorption.

| Item | Tier | DEF Bonus | Special | Cost |
|------|------|-----------|---------|------|
| Wooden Buckler | 🫐 | +1 | — | 5 ∿ |
| Ashen Cloak | 🫐 | — | Immune to BURN | 8 ∿ |
| Ironwood Bark | 🫐 | — | Immune to ROOT | 8 ∿ |
| Flint Helmet | 🫐 | Shield(1) | Absorb 1 dmg/turn | 12 ∿ |
| Ridgeback Scale Shield | 🫐 | +2 | — | 15 ∿ |
| Bronze Shield | 🫐 | +2 | — | 18 ∿ |
| Raider's Helm | 🫐 | Shield(2) | Absorb 2 dmg/turn | 18 ∿ |
| Flameguard Shield | 🍋 | +1 | Immune to FIRE | 18 ∿ |
| Glacial Aegis | 🍋 | +1 | Immune to ICE | 18 ∿ |
| Stormbreaker Buckler | 🍋 | +1 | Immune to LIGHTNING | 18 ∿ |
| Living Vine Armor | 🍋 | +1 | Immune to NATURE | 18 ∿ |
| Thermal Regulator | 🍌 | +1 | Immune to FIRE + ICE | 35 ∿ |
| Nature's Embrace | 🍌 | +2 | Immune to NATURE + POISON | 35 ∿ |
| Stormfire Mantle | 🍌 | — | Immune to FIRE + LIGHTNING | 35 ∿ |
| Permafrost Mail | 🍌 | +2 | Immune to ICE + NATURE | 35 ∿ |
| Spirit Walker's Shroud | 🍒 | — | 50% dodge ALL damage | 75 ∿ |
| Void Shell Armor | 🍒 | +3 | Immune ALL, but -2 ATK | 100 ∿ |

### 💎 Accessories

Amulets, charms, and special items.

| Item | Tier | Effect | Cost |
|------|------|--------|------|
| Frostward Pendant | 🫐 | Immune to FREEZE | 8 ∿ |
| Grounding Chain | 🫐 | Immune to STUN | 8 ∿ |
| Antivenom Vial | 🫐 | Immune to POISON | 8 ∿ |
| Hollow Fang Talisman | 🍋 | Immune to POISON (upgraded) | 15 ∿ |
| Obsidian Capacitor | ⬛ | Charge storage + draw | 30 ∿ |
| Flux Conduit | ⬛ | Stakebound cost -1 | 25 ∿ |
| Fomo's Dynamo Pack | ⬛ | Stakebound Tactics cost -1 | 30 ∿ |
| Bearington's Siphon | ⬛ | Charge on kills, discharge for dmg | 35 ∿ |
| Mirror of Opposition | 🍌 | Reflect 50% elemental damage | 40 ∿ |
| Arcturus Bone Guard | 🫐 | Revive ally at 2 HP (1 use) | 40 ∿ |
| Arcturus Bone Amulet | 🍋 | Self-revive at 2 HP (1 use) | 45 ∿ |
| Ursoth's Blessing | 🍒 | Immune ALL elements | 80 ∿ |

### 🧪 Consumables

Single-use items — damage, healing, and utility.

**Healing:**
| Item | Tier | Effect | Cost |
|------|------|--------|------|
| Forage Supplies | 🫐 | Heal 2 HP | 3 ∿ |
| Mushroom Medicine | 🫐 | 50% Heal 2 or Poison | 3 ∿ |
| Emergency Cache | 🫐 | Heal 2 + AP next turn | 10 ∿ |
| Regrowth | 🍋 | Heal 3 HP any target | 10 ∿ |
| FomoBit Medical Protocol | 🍋 | Heal 4 + 2 next turn | 15 ∿ |
| Verdant Renewal | 🍋 | Heal 2 all + draw 2 | 18 ∿ |
| Prophecy of Restoration | 🍌 | Heal 5 all friendly | 35 ∿ |
| Godly Blessing | 🍒 | Heal 5 + draw 3 | 50 ∿ |

**Damage:**
| Item | Tier | Effect | Cost |
|------|------|--------|------|
| Stone Kunai | 🫐 | 1 dmg any | 3 ∿ |
| Sling Shot | 🫐 | 2 dmg character | 4 ∿ |
| Lightning Spark | 🫐 | 2 dmg ignore Guard ⚡ | 12 ∿ |
| Portal Rock Attack | 🫐 | 3 dmg any | 12 ∿ |
| Fireburst Portal | 🫐 | 3 fire dmg 🔥 | 14 ∿ |
| Fomo's Flashback | 🫐 | 3 dmg any | 14 ∿ |
| Twin Portal Shot | 🫐 | 2 dmg to two targets | 15 ∿ |
| Lightning Bolt | 🍋 | 2 dmg ignore Guard ⚡ | 12 ∿ |
| Thunderclap | 🍋 | 1 dmg ALL enemies ⚡ | 15 ∿ |
| Earthquake | 🍋 | 1 dmg ALL characters | 18 ∿ |
| Lightning Storm | 🍌 | 3 dmg × 2 targets ⚡ | 30 ∿ |
| Lava Fury Blast | 🍌 | 4 dmg + Burn 🔥 | 35 ∿ |
| Primal Pyroclasm | 🍒 | 5 dmg all enemies 🔥 (self-burn) | 50 ∿ |
| Cataclysm Quake | 🍒 | 4 dmg all + stun | 65 ∿ |
| Elderfrost Blizzard Silly | 🍒 | 5 dmg all + skip turn ❄️ | 70 ∿ |
| Hive Raid Storm | 🍒 | Destroy all + bonus dmg | 70 ∿ |

**Utility:**
| Item | Tier | Effect | Cost |
|------|------|--------|------|
| Overclock Charge | 🫐 | +1 AP next turn | 5 ∿ |
| Purifying Flame | 🫐 | Remove all status effects | 5 ∿ |
| Regroup Formation | 🫐 | Draw 2 cards | 8 ∿ |
| Elemental Ward | 🫐 | Choose element immunity (1 turn) | 8 ∿ |
| Supply Portal Run | 🫐 | Draw 1 + gain 1 AP | 10 ∿ |
| Portal Recharge | 🍋 | +2 AP next turn | 15 ∿ |
| Bone Reckoning | 🍋 | Destroy target (Void) | 20 ∿ |
| Eco Rampage | 🍌 | Draw 2 + AP next turn | 25 ∿ |
| Bootstrap Paradox | 🍌 | Copy opponent's last card | 25 ∿ |
| Arcturus Bone Revive | 🍌 | Revive at full HP | 40 ∿ |
| Fomo's Ultimate Hack | 🍒 | Enemy discards hand, you draw 4 | 55 ∿ |
| Ultimate Portal Thaw | 🍒 | Free card + revive 2 | 60 ∿ |

### 🎭 Status Items

Persistent effects that alter the battlefield.

| Item | Tier | Effect | Cost |
|------|------|--------|------|
| Hide in Bushes | 🫐 | Shield (2) | 6 ∿ |
| Vine Snare | 🫐 | Root 1 enemy 🌿 | 10 ∿ |
| Magnetic Jam | 🫐 | Destroy 1 enemy equipment | 10 ∿ |
| Reinforced Vine Net | 🫐 | Root enemy 🌿 | 12 ∿ |
| Chemical Cocktail | 🫐 | Poison + Root 🌿 | 14 ∿ |
| Wolf Pelt | 🫐 | Pack Bond +1/+1 | 15 ∿ |
| Entangling Vines | 🍋 | Stun character 🌿 | 12 ∿ |
| Poison Spores | 🍋 | Poison (1) 2 turns 🌿 | 12 ∿ |
| Salt Pan Harvest | 🍋 | Draw 1/turn for 3 turns | 12 ∿ |
| Shaman's Blessing | 🍋 | Regen (2) for 3 turns 🌿 | 20 ∿ |
| Inferno Gate | 🍋 | Fire +2 ATK, non-Fire burn 🔥 | 30 ∿ |
| Spirit Ward | 🍌 | Shield (3) + heal 2 | 30 ∿ |
| Rainbow Gummy Surge | 🍋 | Regen (2) all friendly 2 turns | 35 ∿ |
| Ossuary Gate | 🍌 | Revive all + Bone Picker buff | 35 ∿ |
| Ice Fury Strike | 🍌 | Stun all + 2 dmg ❄️ | 40 ∿ |
| Voidclaw Sorrow Curse | 🍌 | All enemies -2 ATK 2 turns 🕳️ | 50 ∿ |

---

## Card Game → Campaign Translation

Every Primal Kard maps directly to a campaign item:

| Card Attribute | Campaign Equivalent |
|----------------|-------------------|
| Card Name | Item Name |
| AP Cost | Action cost in combat |
| Tier (color) | Rarity and shop price |
| Effect text | Item ability |
| Hex code | Unique identifier (links to game DB) |
| Flavor text | Lore description |

**Finding items in the campaign = getting cards for your deck.**

---

## Inventory Limits

| Slot Type | Base Limit |
|-----------|------------|
| Consumables | 10 stacks |
| Equipment (worn) | 1 Weapon + 1 Armor + 1 Accessory |
| Materials | 20 stacks |
| Quest Items | Unlimited |
| Primal Kards (deck) | 40 card max |

**Expand with:** Leather Satchel (+3 slots, 6 ∿)

---

## Starting Inventory

All new characters receive:
- **Tattered Rebel Uniform** (flavor, no stats)
- **Forage Supplies ×3** (heal 2 HP each)
- **Basic Primal Kard Deck** (common cards)
- **5 Strands** (starting money)

---

*"Everything has value. Even junk. ESPECIALLY junk. Wex knows." — Wandering Wex*
