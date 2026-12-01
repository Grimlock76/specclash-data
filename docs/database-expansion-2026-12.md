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
