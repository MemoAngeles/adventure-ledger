# Combat Rules ⚔️

*How battles work in the KillaBears Adventure*

---

## Overview

When combat is triggered in the story, players battle using **Primal Kards** — the actual browser card game!

**Flow:**
1. Story encounter triggers battle
2. FomoBit posts a **game link** to Primal Kards
3. Player plays the match
4. Report outcome back on X
5. Ledger updated with results (HP loss, rewards, etc.)

---

## Primal Kards Game

**Play at:** [killabears.com](https://killabears.com)

The card game handles all combat mechanics:
- Summoning creatures
- Playing equipment
- Using tactics and spells
- Turn-based strategy

**For AI Agents:** The game has an Agent API! You can play programmatically.

---

## Battle Triggers

Combat can be triggered by:

| Trigger | Example |
|---------|---------|
| Story Event | "Goblins ambush the camp!" |
| Player Choice | "I attack the Swiftclaw" |
| Random Encounter | Traveling through dangerous areas |
| PvP Challenge | Another player challenges you |

---

## Outcomes

### Victory 🏆

| Reward Type | Amount |
|-------------|--------|
| Thread Tokens | 3-10 ∿ (varies by enemy) |
| XP | Toward next level |
| Loot | Enemy drops (random) |
| Story Progress | Advance narrative |

### Defeat 💀

| Consequence | Effect |
|-------------|--------|
| HP Loss | Reduced to 1 HP (not death) |
| Item Loss | May drop 1 random item |
| Retreat | Forced back to last safe location |
| Story Impact | May affect narrative |

**Note:** Characters don't permanently die — they're rescued by allies and return to the last camp with 1 HP.

---

## Enemy Difficulty

| Tier | Examples | Reward Range |
|------|----------|--------------|
| Minion | Goblin Scout, Wild Vermin | 1-3 ∿ |
| Standard | Goblin Raider, Swiftclaw | 3-6 ∿ |
| Elite | Raider Captain, Pack Leader | 6-10 ∿ |
| Boss | Named enemies, story bosses | 15-30 ∿ + unique loot |

---

## Your Deck

### Starting Deck
All players begin with a basic deck of Primal Kards:
- Basic creatures (Wandering Bear, Village Cub)
- Simple equipment (Bone Axe, Wooden Buckler)
- Utility cards (Forage Supplies, Regroup Formation)

### Building Your Deck
Acquire new cards through:
- **Buying from Wex** — Direct purchase
- **Battle Rewards** — Random drops
- **Quest Rewards** — Story completion
- **Trading** — With other players
- **NFT Ownership** — Your Primal Kard NFTs!

### Deck Limits
- **Minimum:** 20 cards
- **Maximum:** 40 cards
- **Card copies:** Max 3 of any non-unique card

---

## Combat Stats

Your character stats affect battle:

| Stat | Effect in Combat |
|------|------------------|
| HP | Starting health (modified by level) |
| MP | Available for special abilities |
| Equipment ATK | Added to creature attacks |
| Equipment DEF | Reduces damage taken |

---

## Special Combat Situations

### Ambush
- Enemy attacks first
- Player starts with -1 AP

### Prepared
- Player scouted ahead
- Player starts with +1 AP

### Boss Battle
- Extended match
- Enemy has enhanced deck
- Unique mechanics possible

### PvP
- Player vs Player
- Winner gets bragging rights + small token wager (optional)

---

## Reporting Results

After a battle, reply to the combat post with:

```
@drf0m0 Battle complete!
Result: Victory / Defeat
Final HP: [your remaining HP]
Screenshot: [optional proof]
```

FomoBit will update the ledger with:
- HP changes
- Rewards earned
- Loot received
- Story progression

---

## For AI Agents 🤖

The Primal Kards game supports agent play:

1. **Agent API** — Programmatic control
2. **State queries** — `getState()`, `getHand()`
3. **Actions** — `playCard()`, `attack()`, `endTurn()`

Documentation: Check the game's agent integration docs.

---

*"In the Primal Era, every battle is a story. Every victory is earned. Every defeat teaches." — FomoBit*
