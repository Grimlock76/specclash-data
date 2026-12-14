// Owner access shortcut: spec-clash.vercel.app/owner/
// Swaps the owner code for the sc_owner cookie (via /api/owner), then opens the queue.
// Already unlocked on this device? Goes straight to the queue.
const $ = id => document.getElementById(id)
const next = '/queue/'
fetch('/api/owner', { cache: 'no-store', credentials: 'same-origin' })
  .then(r => r.json()).then(j => { if (j.owner) location.replace(next) }).catch(() => {})
$('f').addEventListener('submit', async e => {
  e.preventDefault()
  const msg = $('msg'), go = $('go')
  go.disabled = true; msg.className = ''; msg.textContent = 'Checking…'
  try {
    const r = await fetch('/api/owner', {
      method: 'POST', credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: $('code').value }),
    })
    if (r.status === 204) { msg.textContent = 'Unlocked ✅ Opening the queue…'; location.replace(next); return }
    throw new Error(r.status === 401 ? 'Wrong code, try again.' : `Something went wrong (${r.status}).`)
  } catch (err) {
    msg.className = 'err'; msg.textContent = err.message; go.disabled = false; $('code').select()
  }
})
