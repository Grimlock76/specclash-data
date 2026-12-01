# Holden spec audit (v3.34, 1 Dec 2026)

Every Holden trim the app shows (735 make/model/year/trim rows) was matched to its
Carsales research page (sourced from Redbook) for the same series, badge and year.
In total 2,975 Carsales Holden variant pages were read.

## What changed

387 entries from VK (1984) to ZB (2020) were updated from Carsales. That covers
Commodore, Calais, Berlina, Ute, Statesman/Caprice WH–WN and Monaro V2/VZ.

- Power, torque, engine size and cylinders, gearboxes, drive, kerb weight (tare where
  kerb isn't listed) and price when new now come straight from Carsales.
- Fuel figures come from Carsales where listed. A missing city or highway figure is
  estimated from the published combined figure and marked `~`.
- 0-100 uses the Carsales figure where there is one. Otherwise it is an estimate
  marked `~`, scaled to the corrected power-to-weight ratio. Quarter-mile times and
  unlimited top speeds are estimates too and are now marked `~`.
- Limited editions (Thunder, Storm, Black) take the drivetrain of their base model.
  Their weight and price were left alone.
- New year entries were added where a year was borrowing a neighbouring year's data
  that Carsales shows is wrong: VF Ute SS/SV6 2014, 2016 and 2017 (the 2016–17
  cars are VF II with the 304 kW LS3).
- The VL Group A SS (1988 Walkinshaw) was set by hand to 5.0 V8, 180 kW / 380 Nm,
  5-speed manual, 1,415 kg, 0-100 6.9 s, $45,500 new. Sources: Carsales HSV page,
  CarExpert, GoAuto, CarAdvice. It had been listed as an RB30 turbo six.

Notable corrections (old → new):

| Car | Was | Now |
|---|---|---|
| VE II SS / Ute SS / Sportwagon SS 2010–12 | 6.2 LS3 317 kW / 570 Nm | 6.0 V8 270 kW / 530 Nm |
| VE II / VF Calais V V8 | 6.2 LS3 317 kW | 6.0 V8 260 kW / 517 Nm |
| VF Ute SS 2013–15 | 317 kW | 270 kW / 530 Nm |
| VZ SS / SV8 / Ute SS (LS1) | 270 kW / 530 Nm | 250 kW / 470 Nm (260 kW / 510 Nm L76 from MY06) |
| VZ Monaro CV8 / CV8-Z | 6.0 LS2 270 kW | 5.7 LS1 260 kW / 500 Nm |
| VT SS 1997–98 | 5.7 LS1 225 kW | 5.0 V8 179 kW |
| VT II SS | 225 kW / 461 Nm | 220 kW / 446 Nm |
| VY SS / SV8 | 225 kW | 235 kW (245 kW VY II) |
| VE / VZ SV6 and Calais V6 | 175 kW Alloytec | 195 kW (VE) / 190 kW (VZ) high-output V6 |
| ZB LT / RS | 1.5 turbo 3-cyl 121 kW | 2.0 turbo 191 kW / 350 Nm, 9-speed |
| ZB RS-V / VXR | 2.0 turbo | 3.6 V6 AWD 235 kW / 381 Nm |
| VN / VP / VR SS | 173–175 kW | 165 kW / 385 Nm |
| VL Calais Turbo | 157 kW / 340 Nm | 150 kW / 296 Nm |
| WH / WK / WL Caprice | 225 kW LS1 | 220 / 245 / 250 kW, matching the year |

## Pass 2 (v3.35): renames, removals, production years, classics

**Renamed to the real car**
- VN/VP Statesman and Caprice became the VQ Statesman/Caprice for 1990–91 and VQ II
  for 1992–93, using Carsales figures (5.0 V8, 165 kW / 385 Nm).
- WN Caprice / Caprice V 2011–12 became WM II Caprice / Caprice V (Carsales).
- VY II SV6 became VY II S. VN SSE became VN S. VH Berlina became VH SL/X.
- V2 CV8-Z (2003) became V2 CV8-R.
- VL SS became VL SS Group A (HDT, 1986–87). VL Group A SS became VL SS Group A SV
  (HSV Walkinshaw, 1988).
- VK Brock HDT became VK SS Group A (1985). VH Brock HDT became VH SS Group 3.
- HJ, HX, HZ and WB "Statesman" became Statesman Caprice.

**Removed because Holden never sold them**
- HQ–HZ Brougham; HG, HJ, HX and HZ SS (the sports model was the Monaro GTS).
- VK and VL Statesman/Caprice; VN Statesman 1988–89 and VN Caprice 1989.
- VY SV6, VY Ute SV6 and VU Ute SV6 (the S was already listed).
- VK SL/E; VC Berlina; VZ Storm sedan; VE Sportwagon Storm; VF and VF II Equipe.
- The 2014 VF Sportwagon SS Black and SV6 Black (VF II editions only); V2 CV8-Z 2002;
  UC SL/R.

**Production years corrected:** HQ SS to 1972–73. Toranas moved to their real years:
LC 1969–70, LJ 1972–74, LH 1974–76, LX 1976–78, A9X 1977–78, UC 1978–79.

**Classics (HK–HZ, Torana, Monaro, Statesman HQ–WB, VB–VH)**
- Engines now match the period manufacturer ratings, for example:
  - 161 85 kW, 186 94–97 kW, 186S 108 kW, 307 157 kW, 327 186 kW,
    350 224 kW manual / 205 kW (HQ)
  - 253 138 kW, 308 179 kW
  - HQ/HJ 173 88 kW, HQ/HJ 202 101 kW
  - HX/HZ ADR27A figures: 3.3 88 kW, 4.2 120 kW, 5.0 161 kW
  - XU-1 186 119 kW, XU-1 202 142 kW
  - VB 3.3 71 kW, VB 4.2 87 kW; VC/VH 3.3 83 kW; VH 5.0 117 kW, VH SS 126 kW, WB 5.0 126 kW
  - VH SS Group 3 184 kW, VK SS Group A 196 kW
- Sources: Monaro Club of Victoria engine tables, the GMH 1967 brochure, Unique Cars and
  Parts, Shannons, JustCars, WhichCar, GoAuto and Wikipedia's Holden engine and series
  pages.
- Prices and weights come from Carsales wherever there is an exact variant match (130
  entries). Torque figures with no published source are marked `~`, as are every
  classic's 0-100, quarter mile, top speed and fuel.

## Still open
- 0-100 times for most cars are estimates (`~`), because Carsales only publishes a few.
- Some classic prices are still the original estimates (`~$`), where Carsales has no
  price-when-new.

## HSV (v3.36)

Every HSV trim (135 after cleanup) was matched to its Carsales (Redbook) page. Carsales
names the HSV series E Series, E Series 2/3, GEN-F and GEN-F2, and those were mapped
to VE, VE II, VF and VF II. 131 entries now carry the Carsales power, torque, gearbox,
weight and price when new. All of them were checked in the app's own lookup afterwards.

**Big fixes**
- VT GTS: the 5.7 HSV V8 at 220 kW, not an LS1.
- VX and VY GTS: 300 kW / 510 Nm.
- VE GTS: 307 kW, then 317 kW (6.2), then 325 kW.
- VF II Clubsport R8 and Maloo R8: LSA at 400 kW / 671 Nm. They had been on LS3
  figures for 2016–17.
- GTSR and GTSR Maloo: 435 kW / 740 Nm. The Maloo had been listed at 560 kW.
- VE II Senator: 317 kW. It had been listed with a 430 kW LSA.
- Grange WL: the 6.0 LS2 at 297 kW, not the 5.7.
- VZ GTS: the Z Series LS2 at 297 kW / 530 Nm. Carsales has no Z GTS page, so this
  uses the same engine as the Z Series Clubsport, Senator and Maloo.

**Renamed**
- VN Walkinshaw → VL SS Group A SV (1988).
- VP SV90 → VQ Statesman SV90.
- VT Maloo → VS Maloo. The VS Maloo ran until the VU.
- VE Maloo → VE Maloo R8.
- VF II GTS 25th Anniversary → 30th Anniversary (2017).
- VN Group A SS moved to its real years, 1990–91.

**Removed because HSV never sold them**
- VN GTS, and the 1990–91 VP GTS. The GTS began in 1992.
- The LS3 VF GTS and the LSA VF Clubsport R8 and Maloo R8. LSA Clubsports and Maloos
  arrived with GEN-F2.
- VE Clubsport (non-R8).
- VE II GTS-R, and the 2015 GTSR.
- The VY and VZ Coupe GTO convertibles.

**Still unverified:** VP Manta (1991). Carsales only lists the VS and VT Manta.

## Ford Falcon, Territory and FPV (v3.39)

Every Falcon (XK to FG X), Falcon Ute, Territory and FPV trim was matched to its
Carsales (Redbook) page. 320 entries now use the Carsales power, torque, gearbox, weight
and price when new. All of them were checked in the app afterwards. Where the closest
Carsales year differs from the listed year, only the drivetrain was taken, and the price
and weight were left as they were.

**Big fixes**
- FG ute XR8: Boss 290 at 290 kW (it had been listed at 315 kW).
- BF XR6 Turbo: 245 kW. BF XR8: 260 kW.
- FG X XR8: 335 kW / 570 Nm. Every FG X has its own launch-year price.
- Territory 2016: the 4.0 petrol at 195 kW. There was never an EcoBoost Territory.
- FPV GT: 290 kW (BA/BF), then 302 kW, then 315 kW (FG Boss 315), then 335 kW (Boss 335).
- F6: 270 kW / 550 Nm (BA/BF), 310 kW / 565 Nm (FG).
- Classic GTs now carry Ford's period ratings: XR GT 225 bhp, XT GT 239 bhp, XW GT 290 bhp,
  and 300 bhp for the GTHO Phase I/II and the XY/XA/XB GT. The Phase III also uses Ford's
  official 300 bhp / 515 Nm. Enthusiast estimates run higher, around 350–380 bhp.

**Moved or renamed**
- FG X 2012–13 rows moved to the FG, because those cars were the FG MkII. The FG X
  launched in late 2014.
- FG X "XT" → Standard. The FG X base car was badged just Falcon.
- FPV Typhoon Ute → F6 Tornado (2005–08).
- FPV FG GT RSPEC → GT R-Spec (2012).

**Removed because Ford/FPV never sold them**
- XB Cobra, and XC Cobra outside 1978.
- AU XR6 Turbo, and the 1991 EB XR6.
- Ford-badged FG GT (it's an FPV).
- FG MkII XR8 and XR8 ute (2011–14). The 2011–13 FG X XR8 and the FG X G6.
- Territory SR outside the SY, and SZ Turbo.
- The FPV "Boss" model (those are engine names, not cars), duplicate FG GT and Typhoon
  Sedan entries, GT-E outside 2008–13, and 2015 FPVs.

**Still unverified:** XK–XF everyday Falcons (Carsales lists no power for most), the XA/XB
GS packs, XM/XP Sprint, XE/XF S-Pack, XF Longreach, XC Cobra output.
