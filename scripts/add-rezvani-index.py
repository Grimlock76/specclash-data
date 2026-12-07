#!/usr/bin/env python3
"""Adds supplement639 (Rezvani) to makes.json and makeSupps.json.

Python keeps the files' existing key order (a JS round-trip would move
numeric model names such as Ferrari "250" to the front of their make).
Run after scripts/add-rezvani.cjs.
"""
import json
import pathlib

DATA = pathlib.Path(__file__).resolve().parent.parent / 'src' / 'data'
SUPP = 639

supp = json.loads((DATA / f'supplement{SUPP}.json').read_text())
make = supp['make']

makes_path = DATA / 'makes.json'
makes = json.loads(makes_path.read_text())
index = {}
for key in supp['specs']:
    _, model, year, *trim = key.split('|')
    trims = index.setdefault(model, {}).setdefault(year, [])
    name = '|'.join(trim)
    if name not in trims:
        trims.append(name)
makes[make] = {m: dict(sorted(ys.items(), key=lambda kv: int(kv[0]))) for m, ys in index.items()}
makes_path.write_text(json.dumps(makes, indent=2, ensure_ascii=False))

ms_path = DATA / 'makeSupps.json'
ms = json.loads(ms_path.read_text())
ms[make] = [SUPP]
ms_path.write_text(json.dumps(ms, indent=2, ensure_ascii=False))

print(make, {m: list(ys) for m, ys in makes[make].items()})
