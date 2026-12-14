# Spec-Clash progress log

Bugs found and fixed, plus what's been added, for the next "what we've added" / progress report post.

## 14 Dec 2026

### Bugs fixed (app)
- **Body-type filter ignored "Sedan"/"Hatch" in trim names.** 131 trims were in the wrong category. Corolla hatches showed as sedans. i30 N, Cerato, Civic, K4, Lanos, Kalos and Lacetti sedans showed as hatches. Toyota Crown Royal Saloons showed as SUVs, the Edsel Ranger as a ute and the Audi S2 sedan as a coupe (plus Opel Kadett, Mini Clubman, Riley Pathfinder and Wolseley 1500). Fixed: a trim that names its body now wins.
- **Mazda 3 sedan was missing.** Every Mazda 3 was filed as a hatch, but every generation was sold here as both. Each grade is now split into Hatch and Sedan for 2003–2026: 87 sedan trim-years added, with the MPS kept hatch-only. Each body has its own boot size: BK 300/413 L, BL 340/430 L, BM 308/408 L, BP 295/444 L (hatch/sedan).
- **Car image showed a hatch after picking "Sedan".** Before a trim was chosen, the silhouette ignored the body-type dropdown. It now follows it.
- **FG Mk1 and Mk2 Falcons weren't told apart.** Trims are now labelled by series: FG Mk1 (2008–2011) and FG Mk2 (2012–2013), FG ute Mk1/Mk2 (to 2014), BF Mk1 (2005–06) and BF Mk2 (2007–08), and the AU/BA/BF/BF Mk2 utes.
- **2011 FG Mk1 Falcons showed Mk2 prices.** XT, G6E, XR6 and XR6 Turbo now use the Mk1 carsales figures (e.g. XR6 Turbo $48,990, not the Mk2's $46,235).
- **FG gearboxes now named properly.** Every FG six-speed auto is labelled as the ZF. The 5-speed auto is shown up to the July 2010 update, when the ZF replaced it across the NA sixes (XT, G6, G6E, XR6), before the Mk2.
- Old shared/saved comparisons that use the previous trim names (e.g. "XR6 Turbo", Mazda 3 "SP25") still load.

### Bugs fixed (TikTok tools)
- **Studio read price ranges wrong.** "~$840k" was read as $840, so Brabus "won" the price round against a $368k G 63. Caught before posting; the video now uses "~$840,000+".
- **Post queue only took matchup videos.** It now also takes "what we've added" update videos.
- **Pack captions had 7 hashtags.** TikTok only allows 4, so every queued post is now trimmed to 4.

### Added
- Owner login shortcut: spec-clash.vercel.app/owner (enter the code, it opens the queue).
- "What we've added" update video template (studio/update.html, scripts/render-update-video.mjs). First one: Rezvani + Brabus.
- 4 new posts in the queue: Rezvani/Brabus update (16 Dec), Hercules 6x6 vs XLP 800 6x6 (28 Dec), Brabus 800 vs AMG G 63 (30 Dec), Golf GTI vs WRX tS Spec B (2 Jan).

### Still to do
- Mazda 3 sedans share the hatch's weight. The real gap is about +30 kg (2014 Maxx: 1,266 vs 1,296 kg kerb).

## 7 Dec 2026
- Rezvani added as a new make: 10 models, 98 trim-years.
- Brabus added as a new make: 12 models, 50 trim-years.
- 6x6 added as its own body type.
