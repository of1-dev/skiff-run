# SKIFF RUN — Captain’s Notes / How To Play

*A fold-sized pamphlet for the Ember chart.*  
*Version 0.10.0 · Keep in the glove box.*

---

## 1. What this is (one screen)

You are a tramp captain with a light freighter, a hold that wants filling, and a chart of **88 named systems** (88 systems). Buy cheap. Sell dear. Jump. Refuel. Try not to get boarded. When your **net** looks respectable enough, dock at a quiet place and hang up the gloves.

That’s the whole loop. The rest of this pamphlet is manners, shortcuts, and a few things old hands mutter about in the yard.

---

## 2. Getting in

The game is a web page. Open it in a browser — Fold, phone, tablet, or a stubborn desktop window. If someone hands you the link, the link is all you need.

Current docks (checked 2026-12-07):

- Preview: **https://skiff-preview.ofone.dev/**
- GitHub Pages: **https://of1-dev.github.io/skiff-run/**

**A run is already waiting when the page loads.** No start button, no new-captain form. You open the page docked at **Ember Reach** in a **Skiff-7** with **₩3,200** and a full tank, and you play from there.

If you have the game as a folder instead, open its **`index.html`** in the browser. Same game either way.

Your progress saves itself as you play, in the browser’s own storage on that device. Walk away; come back; the skiff remembers. The Captain tab says it plain: “Save is automatic.”

---

## 3. The tabs (your cockpit)

Five tabs. Learn them like muscle memory:

| Tab | What it’s for |
|-----|----------------|
| **Dock** | The log, **Dock Press** (buyable tips), retire. Shortcut buttons: **Open market**, **Open chart**, **Ship yard**. |
| **Market** | Buy & sell. Row cues: **Cheap — buy** / Fair / **Expensive — skip or sell** vs galaxy average. Bulk buttons up top: **Fill cheap**, **Sell expensive**, **Sell all** (see §5). |
| **Chart** | See the Ember map, pick a target, travel. Modes: Local · Sector · Full, plus **⚡ Holo** (see §4). |
| **Yard** | Hulls and bunks. Full yards, Mite scrap pads, or dry docks — depends where you landed. Dock work pays once per stay. Service buttons: **Repair Hull**, **Rearm Ammo**. |
| **Captain** | Pilot handoff (You / Agent), jump prefs (**Auto-refuel on arrive** — see §5), theme packs, **New game**. |

The **status strip** up top is gospel: system, credits (₩), **fuel**, hold fill, and **net**. Glance at it before every jump.

---

## 4. Chart and holo — how to hop

Travel is hops, not a warp. A jump only reaches as far as your hull’s range, so far systems take more than one hop, through the systems in between.

### The chart modes

1. Open **Chart**.
2. Pick a view:
   - **Local** — only systems inside the circle — your hull jump range, what you can jump to now. Camera zooms to that neighborhood.
   - **Sector** — a regional window (~48 units). Camera fits the sector; dim dots are beyond your reach from here.
   - **Full** — the entire Ember galaxy (all 88 names). Whole map, no neighborhood zoom.
   - **⚡ Holo** — the full-screen holo map. It works a little differently; see “Holo view” below.

### Targeting a system

3. Tap a system, or find it by name with the **Find** box. Read the target card under the chart:
   - The top line gives the **fuel cost** and a best-deal hint, and flags a yard or the retire dock.
   - The **dossier**: size, tech, government, and police and pirate activity.
   - **Price peeks** for that system, and a **margin line** — what your current hold would gain or lose if sold there, or the best lane stub from here.
   - Prices stay fogged for systems you have not visited, or that sit outside your sector. Dock there, or fly closer, and they clear.

### Traveling

4. Press the travel button under the card. Read its label first — it tells you which trip you are making:
   - **Jump −N fuel** — the target is in range. One hop, N fuel.
   - **Hop via X · N jumps** — the target is too far for one hop. The route runs through X first.
   - **Resume hop …** — the same trip, continued: the target is a set course, or an encounter stopped you mid-route.
   - **Out of range** / **Need fuel** — the button is dead until something changes. Get closer, or refuel.

One press flies the route hop by hop. Each hop burns its own fuel, and the log on the Dock tab reports each arrival. If an encounter stops you mid-route, deal with it, then press **Resume hop** to keep flying. There is no single warp to a far system. The game’s own pin message says it: “Engage hop; not a warp.”

**Refuel** sits next to the travel button. It fills the tank at ₩45 a unit, as much as you can afford. Read the fuel note in §5 before you judge a fuel bill — arriving usually refuels you automatically.

**Important (the chart legend, in the game’s own words):** “Node color = pirate risk (teal safe → red hot). Circle = hull jump range (not your fuel tank — fuel is the status strip). Teal halo = expected trade edge from here.”

### Pins and courses

A pin marks a dock you mean to visit, so you can find it again and fly a course to it.

- Target a dock (not the one you are sitting at) and press **Pin**. A numbered dot appears on the chart over that system, the button flips to **Unpin**, and the pin joins the list under the card. Tap a pin in the list to target it again.
- You can hold up to **8 pins**. If the list is full, unpin one first.
- **Clear pins** wipes the whole list.
- Pinning in holo (below) also sets that system as your **course** on the spot. However a course gets set, once a trip is underway the travel button calls itself **Resume hop** until you arrive.

### Holo view

The **⚡ Holo** button on the Chart tab opens a full-screen map. (The Captain tab’s Renderer switch — **Classic UI** / **2.5D Holo** — flips the same switch.) Leave with the **Exit Holo View** button, or the Escape key on a keyboard.

What you see: your credits, location, hull, ammo, and fuel across the top; every system as a labeled dot; a dashed circle around your dock; a dashed line toward the system you have selected, when the route takes more than one hop; and a small **Nf** tag beside a system — the fuel that hop costs.

- **Select a system:** tap it, or type its name in the **Find a dock to pin…** search box. A card opens with the system’s name, pirate and police levels, its facilities, the distance, and two buttons — **ENGAGE JUMP (N Fuel)** and **PIN AS COURSE**. Your own dock’s card just says you are already there.
- **ENGAGE JUMP** flies the same hop-by-hop route as the classic chart’s travel button.
- **PIN AS COURSE** sets that system as your course and adds it to your pins. It works — but read the warning below before you rely on it.
- **Market:** your current dock’s market is a panel right on the holo screen — each good with its price, how many you hold, and **BUY** / **SELL** buttons. On phone widths, selecting a system can swap that market panel for the system card.
- **Bottom bar:** quick **Refuel**, **Repair**, and **Rearm** buttons for the dock you are sitting at.

**Read this before you pin in holo (a known rough edge on this build):** PIN AS COURSE does its work, but holo barely shows it. The button does not change. There is no flash and no PINNED state. The dashed line follows your *selection*, not your pin, so the map can look identical before and after. The confirmation — “Course pinned: <system> — N hops. Engage hop; not a warp.” — is written to the log on the Dock tab, which the holo screen covers. The one on-map sign is a tiny numbered badge over the destination dot, easy to miss on a phone. If you want proof a pin took, exit holo and check the pins list on the classic chart — or pin from the classic chart in the first place, where the button flips to **Unpin** where you can see it.

**New game** (Captain tab) reshuffles the full galaxy — same named systems, new lanes. Names stay; geography lies differently every career.

---

## 5. Trading basics + starter strategies

**Goods (base list prices, before system moods):**

- Hull Scrap · Dry Grain · Basalt Ore · Rack Spice · Lens Optics · Field Meds  

Cheap bulk at the bottom; meds and optics pay when you find a hungry dock.

**You start** at **Ember Reach** in a **Skiff-7** with **₩3,200** and a full tank. Net counts cash + cargo value + half the list price of your hull — so a fat hold and a nicer ship both count toward retirement even before you liquidate.

### Starter habits that actually work

1. **Peek before you fill.** Target a neighbor on the Chart; glance at peeks and the margin line. Don’t buy what the next dock also dumps cheap.
2. **One good arbitrage beat six mediocre ones.** Fill the hold with a single underpriced staple when the mods look juicy (ore near Ember Reach, scrap near Ash Meridian, grain at orchard-ish worlds — watch the dossier).
3. **Fuel is ₩45 a unit — and arriving usually refuels you.** Every hop burns fuel by distance. Watch the credits, not just the tank: **Auto-refuel on arrive** is a jump pref on the Captain tab, and it starts **ON**. Right after a successful jump, the dock pumps fill what you can afford. So a short hop can cost you ₩45 in credits while the tank still reads full — that is the pump buying back the unit you burned, not a broken gauge. Turn the pref off if you want to refuel by hand; the **Refuel** button sits under the target card. Short hops compound; empty tanks turn corsair flees into shakedowns. Keep a cushion.
4. **Leave red nodes for later.** Node color tracks **pirate risk** (teal quiet → red hot). Teal halos hint at trade edge from here. Early Skiff-7s draw less heat when they’re small and unarmed — still don’t go looking for Swarms.
5. **Sell all** at a peak, then replot. Empty hold + full wallet = options.

When you’re ready to scale, hunt a **yard** (Ember Reach, Ash Meridian, Knot Harbor, and several others on the Full chart). Bigger hold or longer legs — pick one dream and save for it.

**Soft-fail:** go broke and the galaxy still has a path. **Dock work** pays a small stake once per stay. **Most** docks scrap a free **Mite** (overflow cargo gets jettisoned). Dead-tech or corsair-hot pads stay **dry** — no hulls — so learn the chart. Trading *down* pays scrap into your pocket.

---

## 6. Hulls, fuel vs range, encounters

Relative hull sizes (Mite → Quiet Ark, including Unbowed and Wasp Prime) live on the **Ember Hull Scale Chart** in `docs/hull-roster.md`.

### Hulls you’ll actually sign for (this build)

| Hull | Hold | Tank | Range | Arms | Notes |
|------|------|------|-------|------|-------|
| **Skiff-7** | 20 | 14 | 28 | no | Starter. Quiet profile. |
| **Hold Barge** | 40 | 18 | 32 | no | Money printer; still runs from fights. |
| **Ember Cutter** | 16 | 16 | 38 | yes | Legs + guns; hire crew before you swagger. |

Yards trade in your old hull (trade-*down* can cash out). Crew hire/fire lives on the Yard tab (bunks matter if you plan to **Fight**). Unbowed is not open stock.

### Encounters on the lane

Jumps can raise:

- **Ash Corsairs** — dump cargo or flee (burns fuel). **Fight** needs weapons mounted **and** ammo in the bays — crew does not gate it. An armed hull at 0 crew fights; an unarmed hull or empty ammo bays must dump or run.
- **Ledger Wardens** — pay the fine or attempt a bluff (bluffs fail, sometimes loudly).
- **Lane traders** — hail for a quick deal, or wave them off.

Odds lean on the **destination’s** police/pirate activity. Chart colors are not decoration.

---

## 7. Winning (Quiet Moon)

Retirement is not a secret ending screen with fireworks — it’s a dock button.

- Grow **net** to about **₩35,000**.
- Dock at **Quiet Moon**.
- Press **Retire on Quiet Moon** when it lights up.

Net, not raw cash alone. Cargo and half a ship’s list price count. Some captains liquidate at the moon’s market first; some don’t. Either way, when the button wakes up, you’ve made it.

**New game** starts a fresh captain and a freshly shuffled chart. Same stars, new gossip.

---

## 8. Strange frequencies

*(Yard mutter. Not a spoiler list. Confirm with your own eyes.)*

- Some captains swear the yard **sings in three colors** — and that the tune remembers you separately from the run.
- There is talk of handing the stick to a quiet co-pilot marked only **You** / **Agent**. Take it back when the lane feels wrong.
- The arrival top-up is no rumor — it is the **Auto-refuel on arrive** jump pref on the Captain tab, on by default. See §5.
- Chart toggles that sound like radio bands — **Local · Sector · Full** — are real mode switches, not wallpaper. **⚡ Holo** is a real renderer too.
- Red and teal on the map mean more than pretty ink. The circle is hull jump range — your fuel lives in the status strip. Learn it before midnight jumps.
- **New** does not invent new worlds. It lies about the roads between the old ones.
- Patrols and raiders have names. You’ll learn them the first time a dialog box refuses to be ignored.
- Rumor places a soft ending at a moon that doesn’t advertise — bring enough net, not just hope.

If something isn’t in the code, it isn’t in this pamphlet. We don’t invent ghosts.

---

## 9. Credits (honest, period voice)

**Skiff Run** is an of1 / Andrew Lazo title — Ember names, Fold shell, hull art, themes.

The trade-run bones tip the hat to **Pieter Spronck’s Space Trader** (Palm OS freeware, **GPLv2**). We studied the manners of that classic; we wrote our own chart and fiction. See `CREDITS.md` and the LICENSE in the box.

If you liked the old Palm loop: welcome home. If you’re new: buy low, jump careful, retire proud.

— *End of Captain’s Notes.*  
*Pass this file around. Shareware etiquette still counts.*
