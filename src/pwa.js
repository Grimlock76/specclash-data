// Keeps the home-screen app up to date without reinstalling it.
// A pinned PWA (iOS especially) often resumes from memory instead of reloading,
// so the service worker never checks for a new deploy. Check whenever the app
// comes back to the foreground, and every 30 minutes while it stays open.
// With registerType 'autoUpdate' a new version installs and the page reloads itself.
import { registerSW } from 'virtual:pwa-register'

registerSW({
  immediate: true,
  onRegisteredSW(_url, reg) {
    if (!reg) return
    const check = () => {
      if (navigator.onLine && !reg.installing) reg.update().catch(() => {})
    }
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') check()
    })
    setInterval(check, 30 * 60 * 1000)
  },
})
