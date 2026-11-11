// Journal de débogage : actif seulement si le réglage « debugLog » est coché.
// Lignes envoyées au processus principal, qui les écrit dans logs/AAAA-MM-JJ.log (90 jours gardés).
let on = false
export function setDebugLog(v) { on = !!v }
export function dlog(cat, msg) {
  if (!on) return
  try { window.native.log(`[${cat}] ${msg}`) } catch { /* journal indisponible : ignoré */ }
}
// Erreurs non rattrapées de l'interface
if (typeof window !== 'undefined') {
  window.addEventListener('error', (e) => dlog('erreur', `${e.message} (${e.filename}:${e.lineno})`))
  window.addEventListener('unhandledrejection', (e) => dlog('erreur', `promesse rejetée : ${e.reason?.message || e.reason}`))
}
