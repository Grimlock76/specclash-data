# Mazda 3 was sold in Australia as a sedan AND a hatch in every generation, at the
# same price, but the catalogue only had one trim per grade (all shown as Hatch).
# Splits each grade into "<grade> Hatch" and "<grade> Sedan" (MPS stays hatch-only)
# and sets the boot for each body:
#   BK 2003-2008  hatch 300 L / sedan 413 L  (CarExpert 2004 Mazda3: 300-413 L)
#   BL 2009-2013  hatch 340 L / sedan 430 L  (CarAdvice 2009 Mazda3 Maxx review; carsales 2009 diesel review)
#   BM 2014-2018  hatch 308 L / sedan 408 L  (carsales 2014 Maxx hatch & sedan spec pages)
#   BP 2019-2026  hatch 295 L / sedan 444 L  (carsales / CarsGuide 2019 sedan review)
# Everything else (engine, price, weight...) is shared between the two bodies.
import json, re
BOOT = [(2008, 300, 413), (2013, 340, 430), (2018, 308, 408), (9999, 295, 444)]
def boot(y):
    for top, h, s in BOOT:
        if y <= top: return h, s
HATCH_ONLY = {'MPS'}

mk = json.load(open('src/data/makes.json'))
m3 = mk['Mazda']['3']
for y, ts in m3.items():
    out = []
    for t in ts:
        if t in HATCH_ONLY or re.search(r'\b(hatch|sedan)\b', t, re.I): out.append(t); continue
        out += [f'{t} Hatch', f'{t} Sedan']
    m3[y] = out
open('src/data/makes.json', 'w').write(json.dumps(mk, ensure_ascii=False, indent=2) + '\n')

for n in (22, 28, 198, 262):
    p = f'src/data/supplement{n}.json'
    raw = open(p).read()
    d = json.loads(raw)
    specs = d['specs'] if 'specs' in d and isinstance(d['specs'], dict) else d
    rebuilt = {}
    for k, v in specs.items():                      # rebuild in place so key order (and the diff) stays tidy
        parts = k.split('|', 3)
        if not k.startswith('Mazda|3|') or parts[3] in HATCH_ONLY or re.search(r'\b(hatch|sedan)\b', parts[3], re.I):
            rebuilt[k] = v; continue
        _, _, y, t = parts
        h, s_ = boot(int(y))
        for body, litres in (('Hatch', h), ('Sedan', s_)):
            nv = dict(v)
            if 'ca' in nv: nv['ca'] = f'{litres} L'
            else: nv['cargo'] = litres
            if isinstance(nv.get('est'), list):
                nv['est'] = [e for e in nv['est'] if e != 'cargo']
            rebuilt[f'Mazda|3|{y}|{t} {body}'] = nv
    if 'specs' in d and isinstance(d['specs'], dict): d['specs'] = rebuilt
    else: d = rebuilt
    compact = '\n' not in raw.strip()[:200]
    open(p, 'w').write((json.dumps(d, ensure_ascii=False, separators=(',', ':')) if compact else json.dumps(d, ensure_ascii=False, indent=2)) + '\n')
print('done')
