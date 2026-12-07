# Database expansion + gap analysis (Dec 2026, v3.41)

## Gap analysis
Compared the catalogue against carsales' research sitemap (2,975 make/models, 263 makes).

- **Holden** only had Commodore, Monaro, Statesman, Torana and HG–HZ.
- **Ford** only had the Falcon family plus current models.
- **Still missing**, for a later pass:
  - **Makes:** Great Wall, Haval, HDT, Bolwell, Elfin, Daimler, Bedford and Leyland, plus about 100 obscure classics.
  - **Vans and commercials:** Peugeot Partner/Expert/Boxer, Renault Master/Kangoo, LDV G10/D90, VW Caddy, Mercedes Vito Tourer/V-Class.
  - **New models from 2025–26:** BYD, MG, Chery, Ferrari Amalfi and others.
  - **BMW:** X5 M and X6 M.
  - **Year gaps:** for example the BMW M3/M5 1990s, Mustang 1990–2014, F-150 and Transporter.

## Imported in v3.41
All figures come from carsales research variant pages, using the published specs and "Price when new". Each entry stores its source URL in `src`.

**Trims**
- One trim per series, badge, engine and drive. Where a badge has more than one engine or drive, the name gets a suffix such as "2.8 TD" or "4x4".
- The representative is the cheapest variant with a published weight. Transmissions list every gearbox offered.

**Estimates**
- Blanks (except price) are filled by `scripts/estimate-gaps.cjs` and show "~".
- 0-100 shows plain only where carsales publishes it (`accelClaimed`).

**Holden** (`supplement447.json`): 47 models, 1,459 trim-years.
- Acadia, Apollo, Astra, Barina, Barina Spark, Calibra, Camira, Captiva, Cascada, Colorado, Colorado 7, Combo, Crewman, Cruze, Drover, Epica, Equinox, Frontera, Gemini, Insignia, Jackaroo, Malibu, Monterey, Nova, Piazza, Rodeo, Scurry, Shuttle, Spark, Suburban, Tigra, Trailblazer, Trax, Vectra, Viva, Volt, Zafira
- Classics: FX, FJ, FE, FC, FB, EK, EJ, EH, HD, HR
- Volt: power and torque corrected to the system output (111 kW / 370 Nm), because carsales lists the petrol generator only.

**Ford** (`supplement448.json`): 37 models, 1,370 trim-years.
- Anglia, Consul, Cortina, Cougar, Courier, EcoSport, Econovan, Endura, Escort, Expedition, Explorer, F100, F250, Fairlane, Festiva, Fiesta, GT, Galaxy, Granada, Ka, Kuga, LTD, Laser, Maverick, Mondeo, Prefect, Probe, Raider, S-MAX, Sierra, Spectron, Taurus, Telstar, Thunderbird, Tourneo Custom, Transit, Zephyr

**Known thin spots:** carsales has no power figures for some eras, so those years are absent.
- Cortina TC–TF (1971–82)
- LTD/Fairlane in parts of 1976–83
- Gemini 1975–81
- Holden Sunbird

**Totals after import:** 195 makes, 1,736 models, 45,780 trim-years.

## v3.42: classic years filled from other sources
Carsales lists these variants and their prices but has no power figures for them. Power and torque now come from other published sources, cross-checked where possible. Each entry's `src` names its source.

| Model | Series | Figures | Source |
|---|---|---|---|
| Cortina | TC–TF | 2.0: 83–84 kW / 165 Nm<br>3.3: 97 kW / 257 Nm<br>4.1: 115–116 kW / 324–325 Nm | WhichCar, with CarsGuide matching for TC 4.1 |
| Fairlane | ZD–ZK | per engine, see `src` | boostedfalcon.net, aussiefords.com, uniquecarsandparts, WhichCar |
| LTD | FC | 4.1: 94 kW<br>5.8: 149 kW | boostedfalcon.net |
| Gemini | TX/TC/TD | 53 kW / 111 Nm | GoAuto |
| Gemini | TD SL/E | 61 kW / 127 Nm | WhichCar + CarsGuide |
| Gemini | TE | 50 kW / 110 Nm | WhichCar + CarsGuide |
| Gemini | TG | 49 kW / 106 Nm | WhichCar |
| Sunbird | LX | 72 kW / 157 Nm | CarsGuide |
| Sunbird | UC | 60 kW / 140 Nm | WhichCar + CarsGuide + uniquecars |

Weights and 0-100 times for these are "~" estimates.

**Left out on purpose:**
- Cortina TD 2.0, Fairlane ZA–ZC and LTD P5/P6/FD, because the sources disagreed or didn't have figures.
- Gemini 1.8 diesel.

## v3.43: vans, new 2025–26 models and missing makes
Totals after this release: 200 makes, 1,827 models, 46,935 trim-years. Every trim resolves in the app.

**Added from carsales, including structure, price and specs:**
- **Vans and utes:** LDV G10/D90/V80/Deliver 7/Terron 9, Peugeot Partner/Expert/Boxer, Renault Master/Symbioz, VW Caddy, Mercedes V-Class/Vito Tourer, Fiat Scudo, Hyundai Staria Load, Toyota Tundra, Ford Ranger Super Duty, JMC Vigus
- **New Chinese models:** BYD Sealion 5/8, Atto 2 DM-i, M9; Chery C5/Tiggo 8 Pro Max; Jaecoo J5/J7; MG QS/MG7/U9; Omoda 9; Denza B8; GAC M8/Emzoom
- **Performance and luxury:** BMW M6/M8/X3 M/X4 M/X5 M/X6 M; Ferrari Amalfi, 849 Testarossa, 296 Speciale; Maserati GT2 Stradale, MCPura; Skoda Scala
- **New makes:**
  - HDT: VC/VH/VK/VL Retro, Group A/3, LM5000, Corsa
  - Great Wall: V200/V240/X200/X240/SA220/Steed
  - Leyland: Marina, Force 7V, P76 (P76 figures from CarsGuide/WhichCar)
  - GWM Haval H6GT/H8

**Power from CarExpert:** carsales has no power figures yet for some brand-new models, so these use CarExpert's JATO power figure, matched on list price. Torque is a "~" estimate.
- Audi RS/S e-tron GT
- BYD Atto 1
- Cadillac Optiq/Vistiq
- Chery E5
- Denza D9
- GAC Aion V/UT
- Geely EX2
- Hyundai Elexio
- LDV eDeliver 7
- Leapmotor B05
- Mazda 6e/CX-6e
- MG IM5/IM6/MGS6 EV/MG4 Urban
- Renault Scenic E-Tech
- Subaru Trailseeker/Uncharted
- Volvo ES90/EX30 CC

**Hybrid and PHEV fix:** carsales' headline power figure for hybrids is the petrol engine alone. These entries now use the combined system output instead, taken from carsales' "Combined Power", CarExpert/JATO, or the manufacturer and press (Jaecoo J7 SHS/SHS-P, BYD Atto 2 DM-i). Examples:
- Tundra hybrid: 326 kW
- Ferrari 849 Testarossa: 772 kW
- Omoda 9: 395 kW
- Sealion 8: 205/359 kW

**Cross-check:** 2022+ entries were compared with CarExpert's power figures. The remaining differences are older-generation vans, because CarExpert only lists the current range.

**Still missing:**
- Peugeot e-Partner/e-Expert, Mercedes eVito/eSprinter, Ford E-Transit Custom, Kia PV5, Farizon, Leapmotor B03X, Suzuki e Vitara, Volvo EX60, Audi SQ6 e-tron: no power figure from any source yet
- Holden/HSV/Ford performance variants, plus about 1,700 pre-2000 or obscure classic nameplates (Daimler, Bolwell, Elfin, Bedford, etc.)

## v3.44: audit of hybrids already in the database
I checked all 841 hybrid and PHEV trims against carsales' published "Combined Power". 486 already matched. These ones were corrected:

| Model | Years | Before | After |
|---|---|---|---|
| Ford Transit Custom PHEV | | 97 kW | 171 kW |
| GWM Tank 500 PHEV | | 348 kW, wrong 3.0 V6 engine | 300 kW / 750 Nm, 2.0T I4 |
| GWM Tank 300 PHEV | | 220–240 kW | 255 kW |
| Mitsubishi Outlander PHEV | 2020–21 | | 157 kW |
| Mitsubishi Outlander PHEV | 2022–23 | | 185 kW |
| Toyota Corolla Cross Hybrid | 2022–23 | 112 kW | 146 kW |
| Toyota Kluger Hybrid | 2021 | | 184 kW |
| Toyota Yaris Cross AWD | | | 85 kW |
| Toyota Corolla Hybrid | 2023 | | 103 kW |
| Toyota Crown | 2025 | | 172 kW |
| Nissan X-Trail e-Power | 2023 | | 157 kW |
| Subaru Forester Hybrid | 2025 | | 145 kW |
| Kia Sorento HEV | 2022–23 | | 169 kW |
| Honda Accord e:HEV | | | 158 kW, then 152 kW from 2024 |
| Haval Jolion HEV | | | 140 kW |
| Haval H6 GT HEV | | | 179 kW |
| CUPRA Leon e-Hybrid | | | 180 kW |
| Volvo XC40 T5 PHEV | | | 192 kW |
| Peugeot 408 PHEV | | | 165 kW |
| Bentley Flying Spur Hybrid | 2021–23 | | 400 kW |
| Mercedes E300 BlueTEC Hybrid | | 150 kW, wrong engine | 170 kW / 750 Nm, 2.1 I4 diesel |

**Left as they were on purpose:**
- Santa Fe and Sportage PHEV at 195 kW, which is the official figure; carsales lists the HEV.
- Porsche E-Hybrids and Eclipse Cross PHEV, where the variant match was ambiguous.
- Jaecoo J7 SHS, where carsales' 206 kW conflicts with the manufacturer and press.
- Gen-1 Outlander PHEV, which never had an official combined figure.

Not checked: models not sold here (no carsales data, e.g. Acura, Lincoln, Chrysler Pacifica).

## v3.45: Daimler, Bolwell, Elfin and Bedford
Four makes that were still missing, 161 trim-years. Structure and price come from carsales.

- **Daimler:** DB18, Conquest, One-O-Four, Majestic, SP250, 2.5 Litre, 250, Sovereign, Double Six, DS420, 4.2, 3.6/4.0 Litre, Six, V8, Super V8, plus the 1930s Fifteen and Straight Eight.
- **Bolwell:** Nagari (1970–74 and the 2006 Nagari 300), Ikara.
- **Elfin:** Type 3 Clubman, Type 5, MS8 Clubman and Streamliner.
- **Bedford:** CF and TJ.

Carsales has no power figures for some of these, so they come from other sources (named in each entry's `src`):

| Model | Years | Figures | Source |
|---|---|---|---|
| Bolwell Nagari 302 | 1970–74 | 180 kW / 300 Nm, 920 kg, 0-100 6.4 s, 1/4 mile 14.3 s, 209 km/h | carsales editorial road-test figures |
| Daimler 2.5 Litre / 250 | 1963–69 | 104 kW / 210 Nm (140 bhp / 155 lb-ft), 1375 kg | Grace's Guide, JEC, Wikipedia |
| Daimler SP250 | 1960–65 | 104 kW / 210 Nm | carsales 1959 SP250 + Wikipedia |
| Daimler Sovereign 4.2 | 1967–73 | 183 kW (245 bhp gross factory rating) | Wikipedia (Jaguar 420/Sovereign) |
| Daimler Sovereign 4.2 Series II | 1974–79 | 127 kW (173 hp DIN) | auto-data |
| Daimler Sovereign 4.2 Series III | 1980–82 | 149 kW | carsales 1986 Daimler 4.2 Series III |
| Daimler V12s (Double Six, Sovereign Double Six/Vanden Plas) | 1974–82 | 211 kW / 400 Nm | carsales 1979–80 Double Six |
| Daimler Double Six Series III | 1986–88, 1992 | 197 kW / 384 Nm | carsales 1990–91 Double Six |

Torque with no source is a "~" estimate.

**Still out:** Bolwell Mk IV–VII, Elfin Streamliner/Clubman (1960s), Daimler 1974 Series I Double Six, Bedford CFL/CFS, PC and WS. Nothing published gives their power.

## v3.46: year gaps
Re-ran the gap check model by model: every catalogue model was compared with the years carsales lists for it. 408 models were missing about 2,700 model-years between them. This release fills the 130 biggest gaps.

- **Added:** 1,479 model-years (5,775 trims) across 121 models. Structure, specs and price-when-new come straight from carsales variant pages, using the same trim rules as v3.41.
- **Biggest fills:** Mustang 1964–2014, F-150 1978–2025, BMW M3 and M5 back to 1986, Transporter 1990–2019, Porsche 911 1967–99, BMW 3/5/6/7 Series back to the late '70s, S-Class, C-Class, G-Class, Sprinter, Vito, Range Rover 1987–2002, Defender and Discovery, Skyline 1970–2024, Crown, Century, Alphard/Vellfire, Golf, Beetle 1952–79, Accord, Legend, CR-V, Lexus LS/LX/ES, Sonata, Sportage, Swift, Clio, Megane, Trafic, Ducato, Capri 1971–94 and more.
- **Not added on purpose:** LandCruiser 2008–26, Quattroporte 2003–12, Phantom 2017–26, DBS 2018–23 and Ghibli 1969–72. Those cars are already listed under their own model names (LandCruiser 200/300, Quattroporte V, Phantom VIII, DBS Superleggera/770, Ghibli Classic).
- **Skipped:** years where carsales lists the car but has no power figure (for example most 1960s–80s LandCruisers).
- **Fixes:** a few entries where carsales has city and highway fuel swapped were corrected, and impossible 0-100 estimates were removed for 10–13 kW Fiat 500s that can't reach 100 km/h.
- **Checked:** 10 random new trims re-read from the live carsales pages, and all 10 matched on power, torque and weight. All 52,871 trim-years resolve.


## v3.47: the remaining year gaps
The other 278 models from the year-gap check.

- **Added:** 1,417 trims from carsales, for example Skoda Superb/Octavia, Panamera, Juke, XV, Concerto, plus pre-war Morris, Hillman and Wolseley years.
- **Not added on purpose:** years already listed under their own model names: Rapide S, DB7 Vantage, Ghost (2nd Gen), Evora 400, Exige S1/S2, Saab 900 NG and California T.
- **Fixes:** one carsales kerb weight of 9 kg (2014 Ranger PX Wildtrak 2.2 RWD) was replaced with a "~" estimate.
- **Checked:** 8 random new trims re-read from the live carsales pages, and all 8 matched. All 54,288 trim-years resolve.

**What's left:** model-years carsales lists but publishes no power figure for, and models whose carsales name doesn't match ours (about 740 of the 1,854 models aren't on carsales under the same name).

## v3.48: models carsales names differently
770 of our models have no carsales page under the same name. They were matched by hand where the car is clearly the same, for example Mercedes "SL" to carsales "sl-class", Prado to "landcruiser-prado", LandCruiser 70/200/300 to "landcruiser" filtered by series code, Citroën (the "ë" broke the old slug match), MGA/MGB/MGC, Lancia Aprilia/Montecarlo/037.

- **Added:** 245 trims, covering Mercedes SL 1993–2020, SLK, SLC, CLS, GLS 2016–18 and CLE 2023, Prado 1990–95, LandCruiser 200 for 2007, LandCruiser 300 for 2021, Citroën C3/C5 Aircross 2024, and Datsun 620 1970–71.
- **Most matched models were already complete.** All the Citroëns, the GLA/GLB/GLC/GLE/CLA, MGs, 360 Modena and the rest had every year carsales lists.
- **Not matched on purpose:** models we split by generation where carsales lumps them together (Falcon XA–FG X, Esprit S1–V8, Spitfire Mk1–4, Austin-Healey 100/3000/Sprite marks, Ferrari 308/328 GTB/GTS), and look-alike names that are a different car (Riley 1.5 vs carsales' RMA 1.5 Litre, Mini Cooper classic vs modern).
- **Not on carsales at all:** about 480 models, mostly US-only or rare makes (Acura, AMC, Saturn, Scion, Shelby, Duesenberg, etc.).
- **Checked:** 5 random new trims matched live carsales. All 54,533 trim-years resolve.

## v3.49: years carsales lists with no power figure
Carsales lists about 2,000 classic variants with structure and price but no power figure. 564 trims (256 model-years) are now filled:

- **Same engine, nearest year (697 variants):** power and torque are copied from carsales' own entry for the same model and engine (same capacity, cylinders, fuel and induction) within 4 years. The donor page is named in `src`. Examples: Escort 1971–89, Beetle, Celica, Express, HiAce 1985–86, F-series trucks.
- **Published figures (162 variants):**

| Model | Years | Figures | Source |
|---|---|---|---|
| Range Rover 3.5 V8 carb | 1971–86 | 93 kW / 258 Nm | carsales 1987 Range Rover, Goodwood buyer's guide |
| Range Rover 3.5 V8 EFI | 1986–89 | 110 kW / 255 Nm | GoAuto (AU unleaded EFI) |
| LandCruiser FJ25/40/45 3.9 F | 1959–69 | 93 kW / 289 Nm | Toyota history (125 PS), Wikipedia |
| Jackaroo 2.0 petrol / 2.2 diesel / 2.2 TD / 2.3 / 2.6 / 2.8 TD | 1981–89 | 65/140, 45/130, 55/170, 81/184, 88/195, 74/225 | carsales editorial, GoAuto, CarsGuide |
| HB Torana 1159cc / Series 70 / Brabham | 1967–68 | 42 kW / 90 Nm, 51 kW, 59 kW | GoAuto, uniquecarsandparts |
| HDT VK Retro (VE, L98) | 2007–11 | ~350 kW / ~610 Nm | australiancar.reviews estimate, Shannons; shown with "~" |

- **App:** power now shows a "~" when it is an estimate (only the HDT VK Retro uses this so far).
- **Engine labels:** flat engines (911, Boxster, Beetle, early Transporter, Subaru) now show "H" instead of "I". Carsales calls them "Horizontal", and the importer didn't know that word.
- **Still unfilled:** about 1,200 classic variants with no same-engine carsales entry nearby and no published figure found yet (mostly US trucks, the early HiAce, Crown, Rodeo and pre-war cars).

## Rezvani (`supplement639.json`, Dec 2026)
New make, 10 models, 98 trim-years: Tank (gen 1/2 2017–25 and gen 3 2026), Hercules 6x6, Vengeance, Arsenal, Knight, Beast (Atom-based 2015 and C8-based 2024–26), Beast Alpha, Beast X (2016 Atom-based and 2027 E-Ray-based), Dune, RR1.

- Never sold here, so there's no carsales data. Power, torque, weight and quarter-mile figures are Rezvani's own claims as reported by the press; each entry's `src` names where they came from.
- 0-100 times come from Rezvani's 0-60 mph claims, or are estimated, so they all show "~".
- Prices are the US list price × 1.43 (USD→AUD, Dec 2026) and show "~". They're left blank where Rezvani only prices the conversion and the customer supplies the donor car (Knight, RR1), where there's no final price yet (Beast X, Dune), for options with no published price, and for the 2015–18 Atom-based cars.
- Top speeds are set by hand from the donor car's limiter and tyre rating, because the gap-filler's power-to-weight curve gave 300+ km/h for lifted Wranglers. All are "~".
- Arsenal supercharged V8: listed at Rezvani's quoted 700 hp. The same Escalade-V engine is 682 hp in the Vengeance.
- Rebuild with `node scripts/add-rezvani.cjs && python3 scripts/add-rezvani-index.py`, then `node scripts/estimate-gaps.cjs --write` (and revert anything it touches outside supplement639).

## Brabus (`supplement640.json`, Dec 2026)
New make, 12 models, 50 trim-years of Brabus complete cars from 2018 to 2026:
- G-Class: 700 Widestar, 800 (W463A and W465), XL 800, 800 Cabrio, 900 Rocket Edition (W463A and W465)
- G-Class Pickup: P 900 Rocket Edition, XLP 800 Adventure, XLP 800 6x6 Adventure (W463A and W465)
- GT 4-Door: Rocket 900, Rocket 1000
- GT Coupe: 1000
- Rocket: GTS, GTC
- GLE Coupe: 900 Rocket Edition
- S-Class: 1000
- Cullinan: 700
- Ghost: 700
- Continental GT: 900 Superblack Coupe, 900 Cabrio
- Urus: 900
- 911 Turbo S: 820 Cabriolet

Notes:
- Power, torque, 0-100, top speed and fuel are Brabus's published figures. 0-100 is marked claimed. Brabus quotes metric hp, so kW comes straight from Brabus.
- Prices are Brabus's net export price (ex German VAT) × 1.66 EUR→AUD and show "~". Several are prices of cars Brabus has listed for sale, not a base list price. Cars that are "price on request" have no price.
- Weights are Brabus or press figures where published, otherwise the donor car's kerb weight with "~".
- Fuel uses the app's convention: fc = city, fh = highway, fx = combined. PHEVs use the charge-depleted combined figure.
- Smart Brabus models stay under Smart.
- Rebuild with `python3 scripts/add-brabus.py`, then `node scripts/estimate-gaps.cjs --write` (and revert anything it touches outside supplement640).
