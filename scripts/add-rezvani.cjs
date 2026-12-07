#!/usr/bin/env node
// Adds Rezvani (Irvine, California) as a new make — supplement639.json (Dec 2026).
//
// Rezvani has never been sold in Australia, so there is no carsales data.
// Figures are Rezvani's own published claims as reported by the press
// (each entry's `src` names where its figures come from).
//   • power/torque: Rezvani claims; hp → kW at 0.7457, lb-ft → Nm at 1.3558
//   • 0-100: derived from Rezvani's 0-60 mph claims, so NOT accelClaimed (shows "~")
//   • price: US list price × 1.43 (USD→AUD, Dec 2026), shown with "~".
//     Left blank where Rezvani prices the conversion only (customer supplies
//     the donor car) or hasn't announced a final price.
//   • blanks are filled afterwards by scripts/estimate-gaps.cjs (marked "~")
//
// Run: node scripts/add-rezvani.cjs && node scripts/estimate-gaps.cjs --write
const fs = require('fs')
const path = require('path')
const DATA = path.join(__dirname, '..', 'src', 'data')
const SUPP = 639
const RATE = 1.43

const kw = hp => Math.round(hp * 0.7457)
const nm = lbft => Math.round(lbft * 1.3558)
const aud = usd => usd == null ? null : '~$' + (Math.round(usd * RATE / 1000) * 1000).toLocaleString('en-US')
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i)

// Shared engine definitions
const E = {
  i4hyb:  { engine: '2.0L I4 Turbo eTorque Mild Hybrid Petrol', displacement: 1995, cylinders: 4, aspiration: 'Turbo', fuelType: 'petrol', power: kw(270), torque: 400 },
  v6:     { engine: '3.6L V6 Pentastar Petrol', displacement: 3604, cylinders: 6, aspiration: 'NA', fuelType: 'petrol', power: kw(285), torque: 347 },
  hemi64: { engine: '6.4L V8 HEMI Petrol (SRT 392)', displacement: 6417, cylinders: 8, aspiration: 'NA', fuelType: 'premium unleaded', power: kw(500), torque: nm(475), est: ['torque'] },
  hellcat:{ engine: '6.2L V8 Supercharged Petrol (Hellcat)', displacement: 6166, cylinders: 8, aspiration: 'Supercharged', fuelType: 'premium unleaded', power: kw(707), torque: nm(650) },
  demon:  { engine: '6.2L V8 Supercharged Petrol (Demon)', displacement: 6166, cylinders: 8, aspiration: 'Supercharged', fuelType: 'premium unleaded', power: kw(1000), torque: nm(945), est: ['torque'] },
  herc70: { engine: '7.0L V8 Supercharged Petrol (Demon-based stroker)', displacement: 7000, cylinders: 8, aspiration: 'Supercharged', fuelType: 'premium unleaded', power: kw(1300), torque: nm(989) },
  cad62:  { engine: '6.2L V8 Petrol (L87)', displacement: 6162, cylinders: 8, aspiration: 'NA', fuelType: 'petrol', power: kw(420), torque: nm(460) },
  dmax30: { engine: '3.0L I6 Turbo Diesel (Duramax)', displacement: 2993, cylinders: 6, aspiration: 'Turbo', fuelType: 'diesel', power: kw(277), torque: nm(460) },
  cadSC:  { engine: '6.2L V8 Supercharged Petrol (Escalade-V)', displacement: 6162, cylinders: 8, aspiration: 'Supercharged', fuelType: 'premium unleaded', power: kw(682), torque: nm(653) },
}

const specs = {}
const add = (model, years, trim, s) => {
  for (const y of years) {
    const e = Object.assign({ seats: null, cargo: null }, s)
    if (s.est) e.est = s.est.slice()
    specs[`Rezvani|${model}|${y}|${trim}`] = e
  }
}
const withEngine = (eng, rest) => {
  const out = Object.assign({}, eng, rest)
  out.est = [...(eng.est || []), ...(rest.est || [])]
  if (!out.est.length) delete out.est
  return out
}

// ── Tank, gen 1/2 (Jeep Wrangler JK/JL based) ─────────────────────────────
const tank1src = 'Rezvani via Motor1 2019 Tank first drive (prices), GuideAutoWeb/Rezvani (4,300 lb claimed weight), carsales news (Tank X)'
const tank1 = { drivetrain: '4WD', seats: 5, body: 'SUV', src: tank1src }
add('Tank', range(2017, 2025), '6.4 V8', withEngine(E.hemi64, Object.assign({}, tank1, { transmission: '6-speed manual / 6-speed automatic', weight: 1950, acceleration: 5.6, price: aud(197000) })))
add('Tank', range(2018, 2025), '3.6 V6', withEngine(E.v6, Object.assign({}, tank1, { transmission: '6-speed manual / 6-speed automatic', weight: 1950, acceleration: 9.5, price: aud(165000) })))
add('Tank', range(2019, 2025), 'Tank X', withEngine(E.hellcat, Object.assign({}, tank1, { transmission: '6-speed automatic', weight: 1950, acceleration: 4.8, price: aud(230000) })))
add('Tank', range(2019, 2025), 'Military Edition', withEngine(E.hellcat, Object.assign({}, tank1, { transmission: '6-speed automatic', weight: 3243, acceleration: 6.0, est: ['weight'], price: aud(295000), src: 'Rezvani via Motor1 (Military Edition incl. 707 hp Hellcat, US$295,000); armoured; weight from the B6+ armour spec (7,150 lb, getjerry), 0-100 estimated' })))

// ── Tank, gen 3 (2026 redesign) ───────────────────────────────────────────
const tank3 = { drivetrain: '4WD', seats: 5, body: 'SUV', transmission: '8-speed automatic', weight: 2223, est: ['weight'], src: 'Rezvani 2026 Tank release via Motor1/Carscoops/Gear Patrol: US$175,000 base; 6.4 V8 +$45,000, 707 hp +$65,000, 1,000 hp Demon +$85,000' }
add('Tank', [2026], '2.0 Turbo Hybrid', withEngine(E.i4hyb, Object.assign({}, tank3, { acceleration: 9.8, price: aud(175000) })))
add('Tank', [2026], '3.6 V6', withEngine(E.v6, Object.assign({}, tank3, { acceleration: 9.6, price: aud(175000) })))
add('Tank', [2026], '6.4 V8', withEngine(E.hemi64, Object.assign({}, tank3, { acceleration: 5.8, price: aud(220000) })))
add('Tank', [2026], '707 Supercharged V8', withEngine(E.hellcat, Object.assign({}, tank3, { acceleration: 4.9, price: aud(240000) })))
add('Tank', [2026], '1000 Demon V8', withEngine(E.demon, Object.assign({}, tank3, { acceleration: 4.2, price: aud(260000) })))

// ── Hercules 6x6 (Jeep Gladiator based, the absolute unit) ────────────────
const herc = { weight: 2900, est: ['weight'], drivetrain: '6WD (on-demand 6x2/6x4/6x6)', seats: 5, body: 'Ute', src: 'Rezvani Hercules 6x6 launch via Motor1/Motor Authority/CarBuzz/Motor Illustrated: US$225,000 base; 6.4 V8 +$40,000; 1,300 hp 7.0 SC V8 +$249,000 (989 lb-ft, ZF 8-speed from Ram TRX); Military Edition +$100,000' }
add('Hercules 6x6', range(2021, 2026), '3.6 V6', withEngine(E.v6, Object.assign({}, herc, { transmission: '6-speed manual / 8-speed automatic', acceleration: 11.0, price: aud(225000) })))
add('Hercules 6x6', range(2021, 2026), '6.4 V8', withEngine(E.hemi64, Object.assign({}, herc, { transmission: '6-speed manual / 8-speed automatic', acceleration: 6.8, price: aud(265000) })))
add('Hercules 6x6', range(2021, 2026), '1300 Supercharged 7.0 V8', withEngine(E.herc70, Object.assign({}, herc, { transmission: '8-speed automatic (ZF)', acceleration: 4.6, price: aud(474000) })))
add('Hercules 6x6', range(2021, 2026), 'Military Edition 1300', withEngine(E.herc70, Object.assign({}, herc, { transmission: '8-speed automatic (ZF)', weight: 3630, acceleration: 5.6, est: ['weight'], price: aud(574000), src: herc.src + '; armoured weight "around 8,000 lb" per duPont Registry' })))

// ── Vengeance (Cadillac Escalade based) ───────────────────────────────────
const veng = { drivetrain: '4WD', seats: 8, body: 'SUV', transmission: '10-speed automatic', weight: 2812, src: 'Rezvani via Wikipedia/Motor1/Hypebeast: US$285,000 base (2023), supercharged 682 hp +$125,000; 6,200 lb standard weight' }
add('Vengeance', range(2023, 2026), '6.2 V8', withEngine(E.cad62, Object.assign({}, veng, { acceleration: 7.5, price: aud(285000) })))
add('Vengeance', range(2023, 2026), '3.0 Turbo Diesel', withEngine(E.dmax30, Object.assign({}, veng, { acceleration: 9.8, price: null })))
add('Vengeance', range(2023, 2026), '6.2 Supercharged V8', withEngine(E.cadSC, Object.assign({}, veng, { acceleration: 5.0, price: aud(410000) })))

// ── Arsenal (Cadillac Escalade based, "elegant" armoured SUV) ─────────────
const ars = { weight: 2700, est: ['weight'], drivetrain: '4WD', seats: 8, body: 'SUV', transmission: '10-speed automatic', src: 'Rezvani Arsenal launch via Motor Authority/Motor1/duPont Registry: US$225,000 base, 100 units; supercharged V8 quoted at 700 hp by Rezvani' }
add('Arsenal', range(2024, 2026), '6.2 V8', withEngine(E.cad62, Object.assign({}, ars, { acceleration: 7.2, price: aud(225000) })))
add('Arsenal', range(2024, 2026), '3.0 Turbo Diesel', withEngine(E.dmax30, Object.assign({}, ars, { acceleration: 9.5, price: null })))
add('Arsenal', range(2024, 2026), '6.2 Supercharged V8', withEngine(E.cadSC, Object.assign({}, ars, { power: kw(700), acceleration: 4.8, price: null })))

// ── Knight (Lamborghini Urus based) ───────────────────────────────────────
add('Knight', range(2025, 2026), '800', {
  engine: '4.0L V8 Twin-Turbo Petrol (Urus)', displacement: 3996, cylinders: 8, aspiration: 'Twin-Turbo', fuelType: 'premium unleaded',
  power: kw(800), drivetrain: 'AWD', transmission: '8-speed automatic', seats: 4, body: 'SUV', acceleration: 3.3, torque: 1000, weight: 2200, est: ['torque', 'weight'], price: null,
  src: 'Rezvani Knight release via Motor1/Hypebeast: up to 800 hp, 0-60 mph 3.0 s; US$149,000 conversion + customer-supplied Urus (price left blank)',
})

// ── Beast (C8 Corvette based) ─────────────────────────────────────────────
add('Beast', range(2024, 2026), '1000 Twin-Turbo V8', {
  engine: '6.2L V8 Twin-Turbo Petrol (Corvette LT2)', displacement: 6162, cylinders: 8, aspiration: 'Twin-Turbo', fuelType: 'premium unleaded',
  power: kw(1000), torque: nm(878), drivetrain: 'RWD', transmission: '8-speed dual-clutch', seats: 2, body: 'Coupe',
  acceleration: 2.8, quarterMile: '9.6 sec', weight: 1343, price: aud(485000),
  src: 'Rezvani 2024 Beast release via Motor1/Motor Authority/Top Gear: 1,000 hp / 878 lb-ft, 0-60 mph 2.5 s, 1/4 mile 9.6 s (claimed), 2,960 lb, US$485,000, 20 units',
})

// ── Beast X (C8 Corvette E-Ray based, 5 units) ────────────────────────────
add('Beast X', [2027], '1560 AWD', {
  engine: '6.2L V8 Twin-Turbo Petrol, forged internals (+ front e-motor)', displacement: 6162, cylinders: 8, aspiration: 'Twin-Turbo', fuelType: 'premium unleaded',
  power: kw(1560), torque: 1735, drivetrain: 'AWD', transmission: '8-speed dual-clutch', seats: 2, body: 'Coupe',
  acceleration: 2.2, weight: 1650, est: ['weight'], price: null,
  src: 'Rezvani Beast X release via Motor1/Carscoops/Motor Illustrated: 1,560 hp / 1,280 lb-ft, 0-60 mph 1.9 s, 5 units; no final price announced',
})

// ── Dune (Lamborghini Huracán based off-road supercar, 7 units) ───────────
add('Dune', [2027], '800 Supercharged V10', {
  engine: '5.2L V10 Supercharged Petrol (VF Engineering)', displacement: 5204, cylinders: 10, aspiration: 'Supercharged', fuelType: 'premium unleaded',
  power: kw(800), torque: nm(785), drivetrain: 'AWD', transmission: '7-speed dual-clutch', seats: 2, body: 'Coupe', acceleration: 3.0, weight: 1600, est: ['weight'], price: null,
  src: 'Rezvani Dune release via autoevolution/Interesting Engineering/HiConsumption: 800 hp / 785 lb-ft, 7 units; price not announced',
})

// ── Retro RR1 (992 Porsche 911 based, 50 units) ───────────────────────────
add('RR1', range(2025, 2026), '600', {
  engine: '3.0L Flat-6 Twin-Turbo Petrol (911 Carrera)', displacement: 2981, cylinders: 6, aspiration: 'Twin-Turbo', fuelType: 'premium unleaded',
  power: kw(600), drivetrain: 'RWD', transmission: '7-speed manual / 8-speed PDK', seats: 2, body: 'Coupe', acceleration: 3.3, torque: 800, weight: 1450, est: ['torque', 'weight'], price: null,
  src: 'Rezvani Retro RR1 via Carscoops/Motor1: 600 hp, 0-60 mph 3.0 s; priced as a conversion of a customer 911 (left blank)',
})
add('RR1', range(2025, 2026), '750', {
  engine: '3.8L Flat-6 Twin-Turbo Petrol (911 Turbo S)', displacement: 3745, cylinders: 6, aspiration: 'Twin-Turbo', fuelType: 'premium unleaded',
  power: kw(750), drivetrain: 'AWD', transmission: '8-speed PDK', seats: 2, body: 'Coupe', acceleration: 2.3, torque: 950, weight: 1600, est: ['torque', 'weight'], price: null,
  src: 'Rezvani Retro RR1 via Carscoops/Motor1: 750 hp, 0-60 mph 2.0 s; priced as a conversion of a customer 911 Turbo S (left blank)',
})

// ── Original Beast family (Ariel Atom based, 2015–2018) ───────────────────
const atom = { cylinders: 4, fuelType: 'premium unleaded', drivetrain: 'RWD', transmission: '6-speed manual', seats: 2, price: null }
add('Beast', [2015], '300 Speedster', Object.assign({}, atom, {
  engine: '2.0L I4 Turbo Petrol', displacement: 1998, aspiration: 'Turbo', power: kw(315), weight: 667, acceleration: 3.2, body: 'Convertible',
  src: 'Rezvani launch figures via Digital Trends: 315 hp, 1,470 lb, 0-60 mph 2.9 s',
}))
add('Beast', [2015], '500 Speedster', Object.assign({}, atom, {
  engine: '2.0L I4 Supercharged Petrol', displacement: 1998, aspiration: 'Supercharged', power: kw(500), weight: 703, acceleration: 3.0, body: 'Convertible',
  src: 'Rezvani launch figures via Digital Trends: 500 hp, 1,550 lb, 0-60 mph 2.7 s',
}))
add('Beast Alpha', range(2016, 2018), '500', Object.assign({}, atom, {
  engine: '2.4L I4 Turbo Petrol (Cosworth-tuned)', displacement: 2400, aspiration: 'Turbo', power: kw(500), weight: 755, acceleration: 3.8, topSpeed: 282, body: 'Coupe',
  src: 'Wikipedia (Rezvani claims): 500 hp, 755 kg, 0-60 mph 3.5 s, 175 mph',
}))
add('Beast X', [2016], '700 Atom-based', Object.assign({}, atom, {
  engine: '2.5L I4 Twin-Turbo Petrol (Cosworth, BorgWarner turbos)', displacement: 2500, aspiration: 'BorgWarner Twin-Turbo', power: kw(700), weight: 750, acceleration: 2.8, body: 'Convertible',
  src: 'Wikipedia/duPont Registry (Rezvani claims): 700 hp, 750 kg, 0-60 mph 2.5 s, 5 units at US$325,000 (2015 price, not converted)',
}))

// Top-speed estimates set by hand: the gap-filler's power/weight curve gives
// 300+ km/h for a lifted Wrangler on 37s, which is nonsense. These follow the
// donor car's limiter and tyre rating instead. All marked "~".
const TOP = {
  'Tank|3.6 V6': 180, 'Tank|2.0 Turbo Hybrid': 175, 'Tank|6.4 V8': 190, 'Tank|Tank X': 200,
  'Tank|707 Supercharged V8': 200, 'Tank|1000 Demon V8': 210, 'Tank|Military Edition': 170,
  'Hercules 6x6|3.6 V6': 160, 'Hercules 6x6|6.4 V8': 180, 'Hercules 6x6|1300 Supercharged 7.0 V8': 200,
  'Hercules 6x6|Military Edition 1300': 180,
  'Vengeance|6.2 V8': 180, 'Vengeance|3.0 Turbo Diesel': 170, 'Vengeance|6.2 Supercharged V8': 200,
  'Arsenal|6.2 V8': 180, 'Arsenal|3.0 Turbo Diesel': 170, 'Arsenal|6.2 Supercharged V8': 200,
  'Knight|800': 290, 'Beast|1000 Twin-Turbo V8': 330, 'Beast X|1560 AWD': 350,
  'Dune|800 Supercharged V10': 270, 'RR1|600': 310, 'RR1|750': 330,
  'Beast|300 Speedster': 250, 'Beast|500 Speedster': 270, 'Beast X|700 Atom-based': 290,
}
// Mild-hybrid 2.0T: the fuel curve reads it as a full hybrid, so scale from the V6 instead (fc = city, fh = highway, fx = combined)
const FUEL = { 'Tank|2.0 Turbo Hybrid': { fc: 12.0, fh: 6.6, fx: 9.6 } }
for (const [key, e] of Object.entries(specs)) {
  const [, model, , trim] = key.split('|')
  const ts = TOP[`${model}|${trim}`]
  if (ts && e.topSpeed == null) { e.topSpeed = ts; e.est = [...new Set([...(e.est || []), 'topSpeed'])] }
  const f = FUEL[`${model}|${trim}`]
  if (f) { Object.assign(e, f); e.est = [...new Set([...(e.est || []), ...Object.keys(f)])] }
}

const out = { make: 'Rezvani', source: 'Rezvani published claims via the press (named per entry in src); US prices × ' + RATE + ' USD→AUD (2026-12)', specs }
fs.writeFileSync(path.join(DATA, `supplement${SUPP}.json`), JSON.stringify(out, null, 2))

// makes.json / makeSupps.json are updated by scripts/add-rezvani-index.py
// (Python keeps key order; a JS round-trip moves numeric model names like
// Ferrari "250" to the front of their make).
console.log('Rezvani entries:', Object.keys(specs).length)
