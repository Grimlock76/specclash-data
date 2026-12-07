#!/usr/bin/env python3
"""Adds Brabus (Bottrop, Germany) complete vehicles as a new make: supplement640.json (Dec 2026).

Brabus doesn't sell new cars through Australian dealers, so there's no carsales data.
  * power, torque, 0-100, top speed and fuel come from Brabus's own published
    figures (brabus.com model pages and listings, or press releases quoted by
    the press). Brabus quotes metric hp, so kW is taken straight from Brabus.
  * 0-100 is Brabus's claim, so accelClaimed is set (shown without "~").
  * price: Brabus net export price (ex German VAT) x 1.66 EUR->AUD (Dec 2026),
    shown with "~". Left blank where Brabus gives "price on request".
  * weight: Brabus/press figure where published; otherwise the donor car's
    kerb weight, marked "~".
  * fuel: fc = city, fh = highway, fx = combined (the app's convention).
    PHEVs use the charge-depleted combined figure, so they compare fairly
    with the petrol cars.
  * Smart Brabus models already live under Smart and are not repeated here.
Blanks are then filled by scripts/estimate-gaps.cjs (marked "~").

Run: python3 scripts/add-brabus.py && node scripts/estimate-gaps.cjs --write
(and revert anything the gap-filler touches outside supplement640).
"""
import json
import pathlib

DATA = pathlib.Path(__file__).resolve().parent.parent / 'src' / 'data'
SUPP = 640
EUR = 1.66


def aud(eur_net):
    return None if eur_net is None else '~$' + f'{round(eur_net * EUR / 1000) * 1000:,}'


ENG = {
    'b40s700': dict(engine='4.0L V8 Twin-Turbo Petrol (Brabus B40S-700)', displacement=3982, cylinders=8, aspiration='Twin-Turbo', fuelType='premium unleaded'),
    'b40s800': dict(engine='4.0L V8 Twin-Turbo Petrol (Brabus PowerXtra B40S-800)', displacement=3982, cylinders=8, aspiration='Twin-Turbo', fuelType='premium unleaded'),
    'rocket900': dict(engine='4.5L V8 Twin-Turbo Petrol (Brabus Rocket 900)', displacement=4407, cylinders=8, aspiration='Twin-Turbo', fuelType='premium unleaded'),
    'rocket1000': dict(engine='4.5L V8 Twin-Turbo PHEV (Brabus Rocket 1000 + 150 kW rear e-motor)', displacement=4407, cylinders=8, aspiration='Twin-Turbo', fuelType='phev'),
    'rr68': dict(engine='6.75L V12 Twin-Turbo Petrol (Brabus PowerXtra RR68-700)', displacement=6749, cylinders=12, aspiration='Twin-Turbo', fuelType='premium unleaded'),
    'bc40': dict(engine='4.0L V8 Twin-Turbo PHEV (Brabus PowerXtra BC40-900)', displacement=3996, cylinders=8, aspiration='Twin-Turbo', fuelType='phev'),
    'lg40': dict(engine='4.0L V8 Twin-Turbo PHEV (Brabus PowerXtra LG40-900)', displacement=3996, cylinders=8, aspiration='Twin-Turbo', fuelType='phev'),
    'p38s': dict(engine='3.8L Flat-6 Twin-Turbo Petrol (Brabus PowerXtra P38S-820)', displacement=3745, cylinders=6, aspiration='Twin-Turbo', fuelType='premium unleaded'),
}

specs = {}


def add(model, years, trim, eng, **s):
    for y in years:
        e = dict(ENG[eng])
        e.update(cargo=None, accelClaimed=True)
        e.update({k: v for k, v in s.items()})
        if 'est' in e:
            e['est'] = list(e['est'])
        specs[f'Brabus|{model}|{y}|{trim}'] = e


yrs = lambda a, b: list(range(a, b + 1))
G9 = '9-speed automatic'

# ── G-Class (Mercedes-AMG G 63) ──────────────────────────────────────────────
add('G-Class', yrs(2018, 2019), '700 Widestar', 'b40s700', power=515, torque=950, acceleration=4.3, topSpeed=240, fc=16.5, fx=13.1, fh=11.1,
    weight=2560, est=['weight'], drivetrain='4WD', transmission=G9, seats=5, body='SUV', price=None,
    src='Brabus 700 Widestar release (Monaco 2018) via Motor1: 515 kW / 950 Nm, 0-100 4.3 s, 240 km/h; weight = G 63 W463A')
add('G-Class', yrs(2020, 2024), '800', 'b40s800', power=588, torque=1000, acceleration=4.1, topSpeed=240, fc=16.5, fx=13.1, fh=11.1,
    weight=2560, est=['weight'], drivetrain='4WD', transmission=G9, seats=5, body='SUV', price=None,
    src='brabus.com Brabus 800 (W463A): 588 kW / 1,000 Nm, 0-100 4.1 s, 240 km/h; price on request; weight = G 63 W463A')
add('G-Class', yrs(2021, 2022), '900 Rocket Edition', 'rocket900', power=662, torque=1250, acceleration=3.7, topSpeed=280,
    weight=2560, est=['weight'], drivetrain='4WD', transmission=G9, seats=4, body='SUV', price=aud(480059),
    src='brabus.com 900 Rocket Edition "1 of 25" (W463A) + WhichCar: 662 kW / 1,250 Nm (limited to 1,050), 0-100 3.7 s, 280 km/h, EUR 480,059 net')
add('G-Class', yrs(2025, 2026), '800', 'b40s800', power=588, torque=1000, acceleration=4.0, topSpeed=240, fx=14.8,
    weight=2640, est=['weight'], drivetrain='4WD', transmission=G9, seats=5, body='SUV', price=aud(506298),
    src='brabus.com Brabus 800 (W465): 588 kW / 1,000 Nm, 0-100 4.0 s, 240 km/h, 14.8 L/100km; EUR 506,298 net (Brabus-listed car)')
add('G-Class', yrs(2025, 2026), 'XL 800', 'b40s800', power=588, torque=1000, acceleration=4.6, topSpeed=210, fx=20.1,
    weight=2800, est=['weight'], drivetrain='4WD', transmission=G9, seats=5, body='SUV', price=aud(643338),
    src='brabus.com XL 800 (W465): 588 kW / 1,000 Nm, 0-100 4.6 s, 210 km/h (all-terrain tyres), EUR 643,338 net (Brabus-listed car)')
add('G-Class', [2026], '800 Cabrio', 'b40s800', power=588, torque=1000, acceleration=4.0, topSpeed=240,
    weight=2700, est=['weight'], drivetrain='4WD', transmission=G9, seats=4, body='Convertible', price=aud(761404),
    src='brabus.com 800 Cabrio (W465) + CarsGuide: 588 kW / 1,000 Nm, 0-100 4.0 s, 240 km/h; EUR 761,404 net (Brabus-listed car)')
add('G-Class', [2026], '900 Rocket Edition', 'rocket900', power=662, torque=1250, acceleration=3.7, topSpeed=240, fx=14.8,
    weight=2640, drivetrain='4WD', transmission=G9, seats=4, body='SUV', price=aud(569900),
    src='brabus.com 900 Rocket Edition (W465) + Motor1: 662 kW / 1,250 Nm (limited to 1,050), 0-100 3.7 s, 240 km/h, 2,640 kg, EUR 569,900 net, 30 units')

# ── G-Class pickups ─────────────────────────────────────────────────────────
add('G-Class Pickup', yrs(2022, 2023), 'P 900 Rocket Edition', 'rocket900', power=662, torque=1250, acceleration=3.7, topSpeed=280, fc=17.1, fx=14.4, fh=12.9,
    weight=2720, drivetrain='4WD', transmission=G9, seats=4, body='Ute', price=aud(649638),
    src='brabus.com P 900 Rocket Edition "One of Ten" + Carscoops: 662 kW / 1,250 Nm, 0-100 3.7 s, 280 km/h, 2,720 kg, from EUR 649,638')
add('G-Class Pickup', yrs(2025, 2026), 'XLP 800 Adventure', 'b40s800', power=588, torque=1000, acceleration=4.8, topSpeed=210, fx=20.1,
    weight=3100, est=['weight'], drivetrain='4WD', transmission=G9, seats=4, body='Ute', price=aud(750868),
    src='brabus.com XLP 800 Adventure (W465): 588 kW / 1,000 Nm, 0-100 4.8 s, 210 km/h, EUR 750,868 net (Brabus-listed car)')
add('G-Class Pickup', yrs(2023, 2024), 'XLP 800 6x6 Adventure', 'b40s800', power=588, torque=1000, acceleration=5.8, topSpeed=210, fx=18.1,
    weight=3670, drivetrain='6WD', transmission=G9, seats=4, body='Ute', price=aud(1101084),
    src='brabus.com XLP 800 6x6 Adventure (W463A) listing: 588 kW / 1,000 Nm, 0-100 5.8 s, 210 km/h, 3,670 kg empty, EUR 1,101,084 net')
add('G-Class Pickup', yrs(2025, 2026), 'XLP 800 6x6 Adventure', 'b40s800', power=588, torque=1000, acceleration=5.8, topSpeed=210, fx=21.9,
    weight=3670, est=['weight'], drivetrain='6WD', transmission=G9, seats=4, body='Ute', price=aud(1120819),
    src='brabus.com XLP 800 6x6 Adventure (W465): 588 kW / 1,000 Nm, 0-100 5.8 s, 210 km/h, EUR 1,120,819 net; weight from the W463A version')

# ── Mercedes-AMG GT 4-Door / GT Coupe / Rocket GTS & GTC ─────────────────────
add('GT 4-Door', yrs(2020, 2021), 'Rocket 900', 'rocket900', power=662, torque=1050, acceleration=2.8, topSpeed=330, fc=17.3, fx=11.5, fh=10.1,
    weight=2120, drivetrain='AWD', transmission='9-speed automatic (MCT)', seats=4, body='Sedan', price=aud(427000),
    src='brabus.com Rocket 900 "One of Ten" + Auto Bild: 662 kW / 1,050 Nm (limited), 0-100 2.8 s, 330 km/h, 2,120 kg, EUR 427,000 net, 10 units')
add('GT 4-Door', yrs(2023, 2024), 'Rocket 1000', 'rocket1000', power=735, torque=1820, acceleration=2.6, topSpeed=316, fx=12.8,
    weight=2400, est=['weight'], drivetrain='AWD', transmission='9-speed automatic (MCT)', seats=4, body='Sedan', price=aud(475613),
    src='brabus.com Rocket 1000 "1 of 25" (GT 63 S E Performance): 735 kW / 1,820 Nm system (limited to 1,620), 0-100 2.6 s, 316 km/h, EUR 475,613 net')
add('GT Coupe', yrs(2025, 2026), '1000', 'rocket1000', power=735, torque=1820, acceleration=2.6, topSpeed=320, fx=12.3,
    weight=2120, est=['weight'], drivetrain='AWD', transmission='9-speed automatic (MCT)', seats=4, body='Coupe', price=aud(420084),
    src='brabus.com Brabus 1000 (AMG GT 63 S E Performance 2+2): 735 kW / 1,820 Nm system, 0-100 2.6 s, 320 km/h, EUR 420,084 net; fuel = charge-depleted')
add('Rocket', yrs(2025, 2026), 'GTS', 'rocket1000', power=735, torque=1820, acceleration=2.6, topSpeed=317, fx=12.9,
    weight=2150, est=['weight'], drivetrain='AWD', transmission='9-speed automatic (MCT)', seats=4, body='Wagon', price=aud(794758),
    src='brabus.com Rocket GTS (hybrid shooting brake, 2+2): 735 kW / 1,820 Nm, 0-100 2.6 s, 317 km/h, EUR 794,758 net (Brabus-listed car)')
add('Rocket', yrs(2025, 2026), 'GTC', 'rocket1000', power=735, torque=1820, acceleration=2.6, topSpeed=317, fx=10.4,
    weight=2200, est=['weight'], drivetrain='AWD', transmission='9-speed automatic (MCT)', seats=2, body='Convertible', price=None,
    src='brabus.com Rocket GTC (hybrid roadster): 735 kW / 1,820 Nm, 0-100 2.6 s, 317 km/h; price on request')

# ── GLE Coupe / S-Class ─────────────────────────────────────────────────────
add('GLE Coupe', yrs(2021, 2022), '900 Rocket Edition', 'rocket900', power=662, torque=1250, acceleration=3.2, topSpeed=330, fc=14.5, fx=12.5, fh=9.3,
    weight=2350, est=['weight'], drivetrain='AWD', transmission=G9, seats=5, body='SUV', price=aud(364485),
    src='brabus.com 900 Rocket Edition "1 of 25" (GLE 63 S Coupe): 662 kW / 1,250 Nm (limited), 0-100 3.2 s, 330 km/h, EUR 364,485 net')
add('S-Class', yrs(2025, 2026), '1000', 'rocket1000', power=735, torque=1820, acceleration=3.1, topSpeed=290, fx=12.9,
    weight=2595, est=['weight'], drivetrain='AWD', transmission='9-speed automatic (MCT)', seats=4, body='Sedan', price=aud(473558),
    src='brabus.com Brabus 1000 (S 63 E Performance): 735 kW / 1,820 Nm (limited), 0-100 3.1 s, 290 km/h, EUR 563,534 gross = 473,558 net')

# ── Rolls-Royce ─────────────────────────────────────────────────────────────
add('Cullinan', yrs(2023, 2024), '700', 'rr68', power=515, torque=950, acceleration=5.0, topSpeed=250, fx=16.1,
    weight=2750, est=['weight'], drivetrain='AWD', transmission='8-speed automatic', seats=5, body='SUV', price=None,
    src='brabus.com Brabus 700 Blue Sky (Cullinan): 515 kW / 950 Nm, 0-100 5.0 s, 250 km/h; price on request')
add('Cullinan', yrs(2025, 2026), '700', 'rr68', power=515, torque=950, acceleration=5.0, topSpeed=250, fx=16.4,
    weight=2750, est=['weight'], drivetrain='AWD', transmission='8-speed automatic', seats=5, body='SUV', price=None,
    src='brabus.com Brabus 700 (Cullinan Series II): 515 kW / 950 Nm, 0-100 5.0 s, 250 km/h; price on request')
add('Ghost', yrs(2025, 2026), '700', 'rr68', power=515, torque=950, acceleration=4.6, topSpeed=250, fc=27.7, fx=15.7, fh=12.9,
    weight=2550, est=['weight'], drivetrain='AWD', transmission='8-speed automatic', seats=5, body='Sedan', price=None,
    src='brabus.com Brabus 700 (Ghost Series II): 515 kW / 950 Nm, 0-100 4.6 s, 250 km/h')

# ── Bentley / Lamborghini / Porsche ─────────────────────────────────────────
add('Continental GT', [2026], '900 Superblack Coupe', 'bc40', power=662, torque=1100, acceleration=2.9, topSpeed=335, fx=10.3,
    weight=2459, est=['weight'], drivetrain='AWD', transmission='8-speed dual-clutch', seats=4, body='Coupe', price=aud(489267),
    src='brabus.com 900 Superblack (Continental GT Speed): 662 kW / 1,100 Nm system, 0-100 2.9 s, 335 km/h, EUR 489,267 net; fuel = charge-depleted')
add('Continental GT', [2026], '900 Cabrio', 'bc40', power=662, torque=1100, acceleration=2.9, topSpeed=285, fx=10.6,
    weight=2636, est=['weight'], drivetrain='AWD', transmission='8-speed dual-clutch', seats=4, body='Convertible', price=None,
    src='brabus.com Brabus 900 (Continental GTC Speed): 662 kW / 1,100 Nm system, 0-100 2.9 s, 285 km/h; price on request; fuel = charge-depleted')
add('Urus', [2026], '900', 'lg40', power=662, torque=1050, acceleration=3.2, topSpeed=312, fx=12.9,
    weight=2505, est=['weight'], drivetrain='AWD', transmission='8-speed automatic', seats=5, body='SUV', price=aud(457226),
    src='brabus.com 900 Superblack / 900 Mint (Urus SE): 662 kW / 1,050 Nm system, 0-100 3.2 s, 312 km/h, EUR 457,226 net; fuel = charge-depleted')
add('911 Turbo S', yrs(2022, 2025), '820 Cabriolet', 'p38s', power=603, torque=950, acceleration=2.5, topSpeed=340, fc=15.5, fx=11.1, fh=8.6,
    weight=1710, est=['weight'], drivetrain='AWD', transmission='8-speed dual-clutch (PDK)', seats=4, body='Convertible', price=aud(330000),
    src='brabus.com Brabus 820 (911 Turbo S Cabriolet, 992): 603 kW / 950 Nm, 0-100 2.5 s, 340 km/h, EUR 330,000 net (Brabus-listed car)')

# Fuel convention here: fc = city, fh = highway, fx = combined.
# PHEV city / highway: the gap-filler's PHEV curve gives charge-sustaining
# numbers (~2-4 L/100km) that clash with the charge-depleted combined figure
# used here, so scale from combined instead (ratios from the petrol Rocket 900).
for e in specs.values():
    if e['fuelType'] == 'phev' and e.get('fx'):
        e['fc'] = round(e['fx'] * 1.5, 1)
        e['fh'] = round(e['fx'] * 0.88, 1)
        e['est'] = sorted(set(e.get('est', []) + ['fc', 'fh']))

out = {'make': 'Brabus', 'source': f'Brabus published figures (brabus.com and press, named per entry in src); EUR net export prices x {EUR} EUR->AUD (2026-12)', 'specs': specs}
(DATA / f'supplement{SUPP}.json').write_text(json.dumps(out, indent=2, ensure_ascii=False))

makes_path = DATA / 'makes.json'
makes = json.loads(makes_path.read_text())
index = {}
for key in specs:
    _, model, year, trim = key.split('|', 3)
    t = index.setdefault(model, {}).setdefault(year, [])
    if trim not in t:
        t.append(trim)
makes['Brabus'] = {m: dict(sorted(ys.items(), key=lambda kv: int(kv[0]))) for m, ys in index.items()}
makes_path.write_text(json.dumps(makes, indent=2, ensure_ascii=False))

ms_path = DATA / 'makeSupps.json'
ms = json.loads(ms_path.read_text())
ms['Brabus'] = [SUPP]
ms_path.write_text(json.dumps(ms, indent=2, ensure_ascii=False))

print('Brabus entries:', len(specs))
for m, ys in makes['Brabus'].items():
    print(' ', m, ','.join(ys))
