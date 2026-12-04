import { useState, useCallback, useEffect, useMemo } from 'react'
import './index.css'
import Slot from './components/Slot'
import ScoreCard from './components/ScoreCard'
import SpecTable from './components/SpecTable'
import ProPanel from './components/ProPanel'
import Tour from './components/Tour'
import { tourSeen, INTRO_STEPS, RESULTS_STEPS } from './utils/tour'
import Footer from './components/Footer'
import { MAKES } from './data/index.js'
import { VERSION } from './version.js'

const MAKES_COUNT = Object.keys(MAKES).length
// Catalogue size for the header. "Trims" counts every year × trim you can load,
// the same way the 40,000+ figure has always been counted.
const MODELS_COUNT = Object.values(MAKES).reduce((n, models) => n + Object.keys(models).length, 0)
const TRIMS_COUNT = Object.values(MAKES).reduce((n, models) =>
  n + Object.values(models).reduce((m, years) =>
    m + Object.values(years).reduce((k, trims) => k + trims.length, 0), 0), 0)
const fmtCount = n => n.toLocaleString('en-AU')

function parseUrlCars() {
  try {
    const p = new URLSearchParams(window.location.search)
    return Array.from({ length: 4 }, (_, i) => {
      const v = p.get(`c${i}`)
      if (!v) return null
      const [make, model, year, trim] = v.split('|')
      return make && model && year && trim ? { make, model, year, trim } : null
    })
  } catch {
    return Array(4).fill(null)
  }
}

// Pro is locked for now: only the owner (after entering the owner code, checked
// server-side by /api/owner) gets it. The old free "sc_pro" flag is ignored.
try { localStorage.removeItem('sc_pro') } catch { /* private mode */ }

// Any makes.json entry is loadable (gap-check guarantees makes ⊆ SPECS).
function randomCar() {
  const pick = a => a[Math.floor(Math.random() * a.length)]
  const make = pick(Object.keys(MAKES))
  const model = pick(Object.keys(MAKES[make]))
  const year = pick(Object.keys(MAKES[make][model]))
  return { make, model, year, trim: pick(MAKES[make][model][year]) }
}

function readRecents() {
  try { return JSON.parse(localStorage.getItem('sc_recent')) || [] } catch { return [] }
}

export default function App() {
  const [cars, setCars]       = useState(Array(4).fill(null))
  const [seeds, setSeeds]     = useState(parseUrlCars)
  const [epoch, setEpoch]     = useState(0) // bump to remount slots with new seeds
  const [isPro, setIsPro]     = useState(false)
  const [showPro, setShowPro] = useState(false)
  // Auto-show the tour on a first plain visit (not when opening a shared matchup link)
  const [tour, setTour] = useState(() => (!tourSeen('intro') && !parseUrlCars().some(Boolean) ? 'intro' : null))
  const [toast, setToast]     = useState(0)  // >0 = showing; bump to replay the animation

  const onResult = useCallback((i, r) => setCars(p => { const n = [...p]; n[i] = r; return n }), [])
  const onClear  = useCallback((i)    => setCars(p => { const n = [...p]; n[i] = null; return n }), [])

  const seedSlots = useCallback(picks => {
    setCars(Array(4).fill(null))
    setSeeds([...picks, null, null, null, null].slice(0, 4))
    setEpoch(e => e + 1)
  }, [])

  const randomMatchup = () => seedSlots([randomCar(), randomCar()])

  // Record a comparison once 2+ cars are loaded; newest first, deduped, keep 5.
  // localStorage is the source of truth — recents only render when nothing is
  // loaded, so re-reading on the next cars change is always fresh enough.
  useEffect(() => {
    const active = cars.filter(Boolean)
    if (active.length < 2) return
    const entry = {
      cars: active.map(({ make, model, year, trim }) => ({ make, model, year, trim })),
      labels: active.map(c => c.label),
    }
    const sig = entry.labels.join(' vs ')
    const next = [entry, ...readRecents().filter(r => r.labels.join(' vs ') !== sig)].slice(0, 5)
    try { localStorage.setItem('sc_recent', JSON.stringify(next)) } catch { /* private mode */ }
  }, [cars])
  // `cars` is the deliberate trigger to re-read localStorage after the effect above writes it.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const recents = useMemo(() => readRecents(), [cars])

  useEffect(() => {
    fetch('/api/owner', { cache: 'no-store', credentials: 'same-origin' })
      .then(r => (r.ok ? r.json() : { owner: false }))
      .then(j => setIsPro(!!j.owner))
      .catch(() => setIsPro(false))
  }, [])

  // Returns an error message, or null on success
  const unlockOwner = async code => {
    try {
      const r = await fetch('/api/owner', {
        method: 'POST', credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code }),
      })
      if (!r.ok) return r.status === 401 ? 'That code is not right.' : 'Could not check the code. Try again.'
      setIsPro(true); setShowPro(false)
      return null
    } catch { return 'No connection. Try again.' }
  }
  const lockOwner = async () => {
    try { await fetch('/api/owner', { method: 'DELETE', credentials: 'same-origin' }) } catch { /* offline */ }
    setIsPro(false); setShowPro(false)
  }

  const share = useCallback(() => {
    const params = cars
      .map((c, i) => c ? `c${i}=${encodeURIComponent([c.make, c.model, c.year, c.trim].join('|'))}` : null)
      .filter(Boolean).join('&')
    const url = `${window.location.origin}${window.location.pathname}${params ? '?' + params : ''}`
    navigator.clipboard?.writeText(url).catch(() => {})
    window.history.replaceState(null, '', url)
    setToast(t => t + 1)
    setTimeout(() => setToast(0), 2000)
  }, [cars])

  const loaded = cars
    .map((c, i) => c ? { ...c, idx: i } : null)
    .filter(Boolean)
    .filter(c => isPro || c.idx < 2)

  // First time two cars are loaded, walk the visitor round the results
  const twoLoaded = loaded.length >= 2
  useEffect(() => {
    if (!twoLoaded || tour || tourSeen('results')) return
    const t = setTimeout(() => setTour('results'), 1800)   // let the table reveal play first
    return () => clearTimeout(t)
  }, [twoLoaded, tour])

  const activeSlots = isPro ? [0, 1, 2, 3] : [0, 1]
  const anyLoaded = loaded.length > 0

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0a', color: '#e0e0e0', fontFamily: "'Barlow Condensed', sans-serif" }}>

      {/* Header */}
      <div className="no-print app-hdr" style={{ padding: '20px 24px 16px', borderBottom: '1px solid #141414', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 0 }}>
            <span className="logo-txt" style={{ fontSize: 30, fontWeight: 800, letterSpacing: 4, color: '#fff', textTransform: 'uppercase' }}>SPEC</span>
            <span className="logo-txt" style={{ fontSize: 30, fontWeight: 800, letterSpacing: 4, color: '#A970FF', textTransform: 'uppercase' }}>CLASH</span>
          </div>
          <p style={{ color: '#444', fontSize: 12, marginTop: 3, letterSpacing: 1 }}>
            {isPro ? 'PRO · 4 cars' : 'FREE · 2 cars'}
          </p>
          <p style={{ color: '#666', fontSize: 12, marginTop: 2, letterSpacing: 1, fontVariantNumeric: 'tabular-nums' }}>
            {fmtCount(MAKES_COUNT)} makes · {fmtCount(MODELS_COUNT)} models · {fmtCount(TRIMS_COUNT)} trims
          </p>
          <button className="how-link" onClick={() => { window.scrollTo(0, 0); setTour(loaded.length >= 2 ? 'results' : 'intro') }}>How it works</button>
        </div>
        <div className="hdr-actions" style={{ display: 'flex', gap: 8, alignItems: 'center', flexShrink: 0, marginTop: 6 }}>
          <button className="hdr-btn" onClick={randomMatchup} title="Random matchup" data-tour="random">
            <span style={{ fontSize: 13 }}>🎲</span><span className="hdr-lbl">Random</span>
          </button>
          {anyLoaded && (
            <button className="hdr-btn" onClick={share} data-tour="share">
              <span style={{ fontSize: 12 }}>↗</span><span className="hdr-lbl">Share</span>
            </button>
          )}
          <a href={`${import.meta.env.BASE_URL}game.html`} className="hdr-btn" style={{ textDecoration: 'none' }}>
            <span>⚔️</span> SkyHeroes
          </a>
          <button className={`hdr-btn${isPro ? ' active' : ''}`} onClick={() => setShowPro(p => !p)}>
            <span>★</span>{isPro ? 'PRO ✓' : 'GO PRO'}
          </button>
        </div>
      </div>

      {tour && <Tour key={tour} name={tour} steps={tour === 'intro' ? INTRO_STEPS : RESULTS_STEPS} onDone={() => setTour(null)} />}

      {/* Pro panel overlay */}
      {showPro && (
        <div className="modal-backdrop" onClick={e => e.target === e.currentTarget && setShowPro(false)}>
          <ProPanel
            isPro={isPro}
            onClose={() => setShowPro(false)}
            onUnlock={unlockOwner}
            onLock={lockOwner}
          />
        </div>
      )}

      {/* Slots */}
      <div className="no-print page-pad" style={{ padding: '20px 24px 0' }}>
        <div className="slot-grid">
          {activeSlots.map(i => (
            <Slot key={`${i}-${epoch}`} index={i} initial={seeds[i]} onResult={onResult} onClear={onClear} />
          ))}
          {!isPro && (
            <div className="pro-slot" onClick={() => setShowPro(true)}>
              <span style={{ fontSize: 22, color: '#2a2a2a' }}>+</span>
              <span style={{ fontSize: 11, letterSpacing: 2, color: '#2a2a2a', textTransform: 'uppercase', fontWeight: 700 }}>Pro Only</span>
            </div>
          )}
          {!isPro && (
            <div className="pro-slot" onClick={() => setShowPro(true)}>
              <span style={{ fontSize: 22, color: '#2a2a2a' }}>+</span>
              <span style={{ fontSize: 11, letterSpacing: 2, color: '#2a2a2a', textTransform: 'uppercase', fontWeight: 700 }}>Pro Only</span>
            </div>
          )}
        </div>
        {!anyLoaded && (
          <p style={{ color: '#252525', fontSize: 13, marginTop: 16, letterSpacing: 1 }}>
            Select a make, model, year and trim — then hit LOAD.
          </p>
        )}
        {!anyLoaded && recents.length > 0 && (
          <div style={{ marginTop: 10, display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
            <span style={{ fontSize: 11, letterSpacing: 2, color: '#333', textTransform: 'uppercase', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700 }}>Recent</span>
            {recents.map(r => (
              <button key={r.labels.join(' vs ')} className="recent-chip" onClick={() => seedSlots(r.cars)} style={{
                background: '#0d0d0d', border: '1px solid #1a1a1a', borderRadius: 6,
                color: '#666', fontSize: 12, padding: '5px 10px', cursor: 'pointer',
                maxWidth: 340, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap'
              }}>{r.labels.join(' vs ')}</button>
            ))}
          </div>
        )}
      </div>

      {loaded.length >= 2 && <ScoreCard loaded={loaded} isPro={isPro} onProGate={() => setShowPro(true)} />}
      {loaded.length > 0 && <SpecTable loaded={loaded} onShare={share} />}

      <Footer />

      {toast > 0 && <div key={toast} className="toast">Link Copied ✓</div>}

      <span className="no-print" style={{
        position: 'fixed', left: 10, bottom: 8, zIndex: 40,
        fontSize: 11, letterSpacing: 1, color: '#2e2e2e',
        fontFamily: "'Barlow Condensed', sans-serif", pointerEvents: 'none', userSelect: 'none'
      }}>{VERSION}</span>
    </div>
  )
}
