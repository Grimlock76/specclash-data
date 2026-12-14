# Labels Falcon trims with their series so Mk1 and Mk2 cars are told apart:
#   Falcon (FG)        2008-2011 "Mk1 …", 2012-2013 "Mk2 …"   (FG MkII launched Dec 2011, carsales)
#   Falcon Ute (FG)    2008-2011 "Mk1 …", 2012-2014 "Mk2 …"
#   Falcon (BF)        2005-2006 "Mk1 …", 2007-2008 "Mk2 …"   (BF MkII on sale Oct 2006, GoAuto/Wikipedia)
#   Falcon Ute (AU-BF) 1999 "AU …", 2002 "BA …", 2005-2006 "BF …", 2007-2008 "BF Mk2 …"
# Also fixes the 2011 FG Mk1 entries, which carried FG MkII prices/figures
# (carsales 2011 Falcon FG pages, Mk1 variants launched June 2010).
import json, glob

def label(model, year, trim):
    y = int(year)
    if model == 'Falcon (FG)':      return ('Mk1 ' if y <= 2011 else 'Mk2 ') + trim
    if model == 'Falcon Ute (FG)':  return ('Mk1 ' if y <= 2011 else 'Mk2 ') + trim
    if model == 'Falcon (BF)':      return ('Mk1 ' if y <= 2006 else 'Mk2 ') + trim
    if model == 'Falcon Ute (AU-BF)':
        p = 'AU' if y < 2002 else 'BA' if y < 2005 else 'BF' if y <= 2006 else 'BF Mk2'
        return f'{p} {trim}'
    return None
PREFIXES = ('Mk1 ', 'Mk2 ', 'AU ', 'BA ', 'BF ')

mk = json.load(open('src/data/makes.json'))
for model, yrs in mk['Ford'].items():
    for y, ts in yrs.items():
        yrs[y] = [label(model, y, t) if label(model, y, t) and not t.startswith(PREFIXES) else t for t in ts]
open('src/data/makes.json', 'w').write(json.dumps(mk, ensure_ascii=False, indent=2) + '\n')

MK1_2011 = {   # carsales 2011 Ford Falcon, Series FG (Mk1), launched June 2010
    'XT':        dict(tx='6sp auto', fc='14.6L', fh='7.2L', fx='9.9L', wt='1,704 kg', pr='$40,290'),
    'G6E':       dict(tx='6sp auto', fc='14.6L', fh='7.2L', fx='9.9L', wt='1,710 kg', pr='$50,390'),
    'XR6':       dict(tx='6sp man / 6sp auto', fc='15.8L', fh='8.3L', fx='11.1L', wt='1,677 kg', pr='$42,990'),
    'XR6 Turbo': dict(tx='6sp man / 6sp auto', fc='17.2L', fh='9.0L', fx='12.0L', wt='1,726 kg', pr='$48,990'),
}
for p in ['src/data/ford.json'] + sorted(glob.glob('src/data/supplement*.json')):
    raw = open(p).read()
    if 'Falcon (FG)' not in raw and 'Falcon (BF)' not in raw and 'Falcon Ute' not in raw: continue
    d = json.loads(raw)
    specs = d['specs'] if isinstance(d.get('specs'), dict) else d
    out, changed = {}, False
    for k, v in specs.items():
        parts = k.split('|')
        if parts[0] == 'Ford' and len(parts) == 4: mkp, model, y, t = parts
        elif len(parts) == 3: mkp, (model, y, t) = None, parts
        else: out[k] = v; continue
        new = label(model, y, t) if y.isdigit() else None
        if new and not t.startswith(PREFIXES):
            if model == 'Falcon (FG)' and y == '2011' and t in MK1_2011:
                v = {**v, **MK1_2011[t]}
            k = '|'.join(([mkp] if mkp else []) + [model, y, new]); changed = True
        out[k] = v
    if not changed: continue
    if isinstance(d.get('specs'), dict): d['specs'] = out
    else: d = out
    indent = 2 if raw.lstrip('{ \n')[:1] and '\n' in raw[:50] else None
    open(p, 'w').write(json.dumps(d, ensure_ascii=False, indent=indent) + '\n')
    print('updated', p)
