import makesData from './makes.json'
import makeSupps from './makeSupps.json'
import holden from './holden.json'
import ford from './ford.json'
import s1 from './supplement1.json'
import s2 from './supplement2.json'
import s3 from './supplement3.json'
import s4 from './supplement4.json'
import s5 from './supplement5.json'
import s6 from './supplement6.json'
import s7 from './supplement7.json'
import s8 from './supplement8.json'
import s9 from './supplement9.json'

export const MAKES = makesData

// Flat make+model index powering the unified search box (built once at load)
export const MODEL_INDEX = Object.entries(MAKES).flatMap(([make, models]) =>
  Object.keys(models).map(model => ({
    make, model,
    hay: (make + ' ' + model).toLowerCase()
  }))
)

// Core specs always in memory at startup (Holden, Ford, HSV, FPV base data ~858 KB)
const cache = Object.assign({},
  s1.specs, s2.specs, s3.specs, s4.specs, s5.specs,
  s6.specs, s7.specs, s8.specs,
  holden.specs, ford.specs,
  s9.specs
)

// Lazy loaders for supplement10-106 (Vite code-splits these into separate chunks)
const SUPP_LOADERS = import.meta.glob('./supplement*.json')
// Raw-asset URLs for the same files (a few KB of strings, inlined at build).
// Fallback path: the browser module map caches a FAILED dynamic import until
// page reload, so a retry via import() can never succeed. Fetching the raw
// JSON asset with a cache-busting query sidesteps both the module map and the
// SW spec-chunks cache (which only matches .js).
const SUPP_URLS = import.meta.glob('./supplement*.json', { query: '?url', import: 'default', eager: true })

async function fetchSuppFallback(n) {
  const url = SUPP_URLS[`./supplement${n}.json`]
  if (typeof url !== 'string') throw new Error(`no asset url for supplement${n}`)
  // Small files may be inlined as data: URIs at build — fetch them verbatim
  // (no network involved); only real URLs get the cache-busting query.
  const busted = url.startsWith('data:') ? url
    : `${url}${url.includes('?') ? '&' : '?'}retry=${Date.now()}`
  const res = await fetch(busted, { cache: 'no-store' })
  if (!res.ok) throw new Error(`supplement${n} fetch ${res.status}`)
  const data = await res.json()
  suppSpecs.set(n, data.specs)
  Object.assign(cache, data.specs)
}
// Cache the in-flight/settled import promise per supplement so concurrent
// callers (preloadMake on select + primeCache on LOAD) await the SAME import
// rather than the second caller returning early before the chunk has landed.
const suppPromises = new Map()
// Loaded specs per supplement, kept so primeCache can re-apply a make's
// supplements in numeric order once they've all landed.
const suppSpecs = new Map()

// supplements needed per make (supplements 1-9 / holden / ford are in the core above)
const MAKE_SUPPS = makeSupps

function ensureSupp(n) {
  if (suppPromises.has(n)) return suppPromises.get(n)
  const loader = SUPP_LOADERS[`./supplement${n}.json`]
  if (!loader) return Promise.resolve()
  const pr = loader()
    .then(mod => { suppSpecs.set(n, mod.default.specs); Object.assign(cache, mod.default.specs) })
    .catch(() => fetchSuppFallback(n))
  // A failed load (flaky network, stale SW referencing a purged chunk) must
  // not be memoized, or the make stays dead for the whole session — drop it so
  // the next LOAD retries from scratch.
  pr.catch(() => { if (suppPromises.get(n) === pr) suppPromises.delete(n) })
  suppPromises.set(n, pr)
  return pr
}

// Own-property check: `make` can come from the URL, and inherited keys like
// '__proto__' would otherwise return non-array objects here.
const suppsFor = make => Object.hasOwn(MAKE_SUPPS, make) ? MAKE_SUPPS[make] : null

// Exported so Slot can fire-and-forget preloads on make selection
export function preloadMake(make) {
  const nums = suppsFor(make)
  // fire-and-forget: a failed preload just means LOAD fetches it instead
  if (nums) nums.forEach(n => ensureSupp(n).catch(() => {}))
}

async function primeCache(make) {
  const nums = suppsFor(make)
  if (!nums) return
  await Promise.all(nums.map(ensureSupp))
  // Chunks land in network order, which is random. Where two supplements define
  // the same car, the higher-numbered (newer) one must win every time — so
  // re-apply this make's supplements in ascending order before any lookup.
  // (scripts/spec-gaps.cjs and estimate-gaps.cjs assume exactly this order.)
  for (const n of nums.slice().sort((a, b) => a - b)) {
    const specs = suppSpecs.get(n)
    if (specs) Object.assign(cache, specs)
  }
}

// Models in new-format supplements that are RWD but don't advertise it in the engine string
const KNOWN_RWD = {
  BMW: ['2 series', '3 series', '4 series', '5 series', '7 series', 'z4', 'm2', 'm4'],
  Kia: ['stinger'],
  Nissan: ['silvia', '180sx', '200sx', '240z', '280zx'],
  Lexus: ['is', 'gs', 'ls', 'lc', 'rc'],
  Honda: ['nsx', 's2000'],
  Porsche: ['911', '718', 'boxster'],
}

// Convert new-format spec (engine/power/weight numbers) → old-format (en/hp/wt strings)
function normalizeSpec(spec, make = '', model = '', trim = '') {
  if (!spec || spec.en !== undefined) return spec
  const isEV = spec.fuelType === 'electric'
  const disp = spec.displacement ? (spec.displacement / 1000).toFixed(1) + 'L' : '—'
  const eng = (spec.engine || '').toUpperCase()
  const trimUp = trim.toUpperCase()
  const modelLow = model.toLowerCase()
  let dr = 'FWD'
  if (spec.drivetrain) {
    dr = spec.drivetrain
  } else if (/AWD|4WD|4MOTION|XDRIVE|QUATTRO|SYM-AWD|S-AWC|E-4ORCE|ATTESA/i.test(eng) ||
      /XDRIVE|AWD|4WD|4MOTION|QUATTRO|CARRERA 4|4 ELECTRIC|4S ELECTRIC/i.test(trimUp)) {
    dr = 'AWD'
  } else if (isEV || /RWD|REAR/i.test(eng)) {
    dr = 'RWD'
  } else {
    const rlist = KNOWN_RWD[make] || []
    if (rlist.some(m => modelLow === m)) dr = 'RWD'
  }
  // Fields listed in spec.est are best-guess estimates (scripts/estimate-gaps.cjs),
  // not sourced figures — they show with a leading "~" like every other estimate.
  const est = f => Array.isArray(spec.est) && spec.est.includes(f) ? '~' : ''
  const fmtL = (v, f) => (v === null || v === undefined) ? null : est(f) + v + 'L'
  return {
    en: spec.engine || '—',
    di: isEV ? (spec.battery || '—') : disp,
    cy: isEV ? 'Electric' : (spec.cylinders ? String(spec.cylinders) : '—'),
    aspiration: isEV ? 'Electric' : (spec.aspiration || '—'),
    hp: spec.power ? est('power') + spec.power + ' kW / ' + est('power') + Math.round(spec.power * 1.34102) + ' hp' : '—',
    tq: spec.torque ? est('torque') + spec.torque + ' Nm' : '—',
    tx: spec.transmission || '—',
    dr,
    // Claimed (manufacturer, via Carsales/CarsGuide) figures show plain; anything
    // else is an estimate and keeps the "~".
    z1: spec.acceleration ? `${spec.accelClaimed ? '' : '~'}${spec.acceleration} sec` : '—',
    qm: spec.quarterMile || '—',
    ts: spec.topSpeed ? est('topSpeed') + spec.topSpeed + ' km/h' : '—',
    fc: isEV ? (spec.range ? spec.range + ' km (WLTP)' : '—') : fmtL(spec.fc, 'fc'),
    fh: fmtL(spec.fh, 'fh'),
    fx: fmtL(spec.fx, 'fx'),
    ft: spec.fuelType ? spec.fuelType.charAt(0).toUpperCase() + spec.fuelType.slice(1) : '—',
    wt: spec.weight ? est('weight') + spec.weight + ' kg' : '—',
    se: spec.seats ? String(spec.seats) : '—',
    ca: spec.cargo ? est('cargo') + spec.cargo + ' L' : '—',
    pr: spec.price || '—',
    // Optional capability fields (only some trims have them; rows hide when nobody does)
    tw: spec.towing ? spec.towing.toLocaleString('en-AU') + ' kg' : undefined,
    pl: spec.payload ? spec.payload.toLocaleString('en-AU') + ' kg' : undefined,
    gc: spec.groundClearance ? spec.groundClearance + ' mm' : undefined,
    tk: spec.fuelTank ? spec.fuelTank + ' L' : undefined,
  }
}

// AU collectible performance cars hold value well above standard depreciation curves
const COLLECTIBLE_FACTOR = {
  HSV:           1.6,   // AU muscle, strong local demand
  Ferrari:       1.45,  // minimal depreciation, many models appreciate
  Lamborghini:   1.5,   // Huracan/Aventador hold extremely well
  Bugatti:       2.2,   // pure investment, always appreciates
  Pagani:        2.2,   // hand-built ultra-rarity, always appreciates
  Koenigsegg:    2.2,   // same
  McLaren:       1.15,  // F1/Senna appreciate; 720S/GT4 modest depreciation
  'Aston Martin':1.15,  // DB11/Vantage moderate; classic DB5 etc off scale
  'Rolls-Royce': 1.3,   // retains strongly esp. Phantom/Cullinan
  Bentley:       1.2,   // Continental/Mulsanne hold well
  Porsche:       1.25,  // 911 barely moves; 718/Macan some depreciation
  Lotus:         1.15,  // Exige/Evija hold reasonably
  Morgan:        1.2,   // hand-built, limited supply
  Wiesmann:      1.3,   // ultra-rare, appreciating
  Caterham:      1.2,   // track classics hold value
  TVR:           1.3,   // cult following, limited supply
}

// AUD per unit of foreign currency. USD/EUR/GBP from exchange-rates.org,
// 1-2 Oct 2026 (1 AUD = 0.6928 USD / 0.61674 EUR / 0.52428 GBP); others May 2026.
const FX = { USD: 1.443, GBP: 1.907, EUR: 1.621, RUB: 0.0198, JPY: 0.0095, INR: 0.0145 }

// Cars sold outside Australia keep their home-market price, but the table
// compares numbers, so show the AUD conversion first and the original after:
// "~£24,000" -> "~A$45,800 (~£24,000)". AUD prices pass through unchanged.
const FOREIGN = /£|€|₽|₹|¥|USD/i
function localisePrice(pr) {
  if (!pr || typeof pr !== 'string' || !FOREIGN.test(pr) || /A\$/.test(pr)) return pr
  const aud = parsePriceAUD(pr)
  if (!aud) return pr
  const r = aud < 20000 ? Math.round(aud / 100) * 100 : Math.round(aud / 500) * 500
  return `${pr.trim().startsWith('~') ? '~' : '≈'}A$${r.toLocaleString('en-AU')} (${pr.trim().replace('Â¥', '¥')})`
}

function parsePriceAUD(prStr) {
  if (!prStr || prStr === '—' || prStr === '-' || prStr === 'N/A') return null
  const s = String(prStr)
  // Indian rupee lakh notation: ₹3.5L
  const inrLakh = s.match(/₹\s*([\d.]+)\s*L/i)
  if (inrLakh) return parseFloat(inrLakh[1]) * 100000 * FX.INR
  let rate = 1
  if (/£/.test(s)) rate = FX.GBP
  else if (/€/.test(s)) rate = FX.EUR
  else if (/₽/.test(s)) rate = FX.RUB
  else if (/₹/.test(s)) rate = FX.INR
  else if (/¥|Â¥/.test(s)) rate = FX.JPY
  else if (/USD/i.test(s)) rate = FX.USD
  const num = parseFloat(s.replace(/[^0-9.]/g, ''))
  if (!num) return null
  return num * rate
}

function estimateCurrentPrice(prStr, year, make = '', model = '', trim = '') {
  if (!prStr || prStr === '—') return null
  const base = parsePriceAUD(prStr)
  if (!base || base < 1000) return null
  const age = 2026 - parseInt(year)
  if (age < 1 || age > 35) return null
  let factor
  if (age <= 1) factor = 0.85
  else if (age <= 2) factor = 0.77
  else if (age <= 3) factor = 0.70
  else if (age <= 5) factor = 0.63
  else if (age <= 8) factor = 0.57
  else if (age <= 12) factor = 0.55
  else if (age <= 14) factor = 0.45
  else if (age <= 20) factor = 0.33
  else factor = 0.21
  let collectible = COLLECTIBLE_FACTOR[make] || 1.0
  if (make === 'Holden' && /\bss\b/i.test(trim)) {
    const yr2 = parseInt(year)
    const isWagon = /sportwagon/i.test(trim)
    if (/\bute\b/i.test(trim)) {
      collectible = 2.1                     // VE/VF SS utes — strong collector demand
    } else if (yr2 >= 2016 && !isWagon) {
      collectible = 1.65                    // final VF II sedans — last-of-line premium
    } else if (yr2 === 2014) {
      collectible = 1.25                    // early VF — modest premium
    } else {
      collectible = 1.5                     // VE era, 2013 VF, 2015+ wagons/sedans
    }
  }
  // BMW M cars hold value far better than standard BMW (M2/M3/M4/M5/M8)
  if (make === 'BMW' && /\bm[2345]|m8\b/i.test(model + ' ' + trim)) {
    collectible = 1.45
  }
  // Porsche GT variants barely depreciate — GT3, GT3 RS, GT4, Cayman GT4
  if (make === 'Porsche' && /\bgt[34]\b|gt3 rs/i.test(model + ' ' + trim)) {
    collectible = 1.8
  }
  // McLaren 720S, Senna, P1 hold very strongly
  if (make === 'McLaren' && /720s|senna|\bp1\b/i.test(model + ' ' + trim)) {
    collectible = 1.5
  }
  const mid = base * factor * collectible
  const round = v => v < 20000 ? Math.round(v / 500) * 500 : Math.round(v / 1000) * 1000
  const lo = round(mid * 0.84)
  const hi = round(mid * 1.30)
  if (lo < 500) return null
  const fmt = v => '$' + v.toLocaleString()
  return `~${fmt(lo)}–${fmt(hi)}`
}

export async function lookup(make, model, year, trim) {
  await primeCache(make)
  const yr = parseInt(year)
  // Power-to-weight is derived for every trim from power and weight (kW per tonne)
  const withP2W = spec => {
    if (!spec || spec.p2w) return spec
    const num = v => { const m = String(v ?? '').replace(/,/g, '').match(/\d+(\.\d+)?/); return m ? parseFloat(m[0]) : NaN }
    const kw = num(spec.hp), kg = num(spec.wt)
    return kw > 0 && kg > 300 ? { ...spec, p2w: `${Math.round((kw / kg) * 1000)} kW/t` } : spec
  }
  const withPCRaw = raw => {
    const spec = withP2W(raw)
    if (!spec || yr >= 2024) return spec
    if (spec.pc) return spec
    const pc = estimateCurrentPrice(spec.pr, year, make, model, trim)
    return pc ? { ...spec, pc } : spec
  }
  // Current-price estimate reads the original currency, so convert pr after it.
  const withPC = raw => {
    const spec = withPCRaw(raw)
    return spec && spec.pr ? { ...spec, pr: localisePrice(spec.pr) } : spec
  }
  const exact = `${make}|${model}|${year}|${trim}`
  if (cache[exact]) return withPC(normalizeSpec(cache[exact], make, model, trim))
  const noMake = `${model}|${year}|${trim}`
  if (cache[noMake]) return withPC(normalizeSpec(cache[noMake], make, model, trim))
  for (let delta = 1; delta <= 2; delta++) {
    for (const sign of [-1, 1]) {
      const tryYear = (yr + sign * delta).toString()
      const k1 = `${make}|${model}|${tryYear}|${trim}`
      if (cache[k1]) return withPC(normalizeSpec(cache[k1], make, model, trim))
      const k2 = `${model}|${tryYear}|${trim}`
      if (cache[k2]) return withPC(normalizeSpec(cache[k2], make, model, trim))
    }
  }
  // Older saved/shared comparisons use trim names from before series/body labels were added
  // ("XR6 Turbo" is now "Mk1 XR6 Turbo", Mazda 3 "SP25" is now "SP25 Hatch").
  if (trim) {
    const pre = [`${make}|${model}|${year}|`, `${model}|${year}|`]
    const keys = Object.keys(cache).filter(k => pre.some(p => k.startsWith(p)))
    const tOf = k => k.slice(k.lastIndexOf('|') + 1)
    const hit = keys.find(k => tOf(k).endsWith(' ' + trim)) || keys.find(k => tOf(k).startsWith(trim + ' Hatch'))
    if (hit) return withPC(normalizeSpec(cache[hit], make, model, tOf(hit)))
  }
  return null
}
