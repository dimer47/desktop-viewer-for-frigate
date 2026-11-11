// Pause en arrière-plan : fenêtre principale cachée (réduite, masquée, recouverte, dans la zone
// de notification) ou Mac verrouillé → flux vidéo et images coupés, comme l'économiseur de Chrome.
// Les événements et notifications continuent. Les murs vidéo ne sont jamais mis en pause.
import { ref } from 'vue'
import { dlog } from './debugLog'

export const DELAYS = [0, 30, 60, 120, 300] // secondes avant la coupure, fenêtre cachée

export const paused = ref(false)

/**
 * Faut-il couper ? Verrouillage ou veille : tout de suite. Fenêtre cachée : après le délai.
 * @returns {'pause'|'wait'|'run'}
 */
export function decide({ enabled, hidden, locked, onBattery, batteryOnly }) {
  if (!enabled || (batteryOnly && !onBattery)) return 'run'
  if (locked) return 'pause'
  return hidden ? 'wait' : 'run'
}

// Journal (diagnostic) : console « [pause] » et window.fvPauseLog() dans les outils de développement
const journal = []
let pausedAt = 0, resumedAt = 0
const reported = new Set()
function log(msg) {
  const line = `${new Date().toLocaleTimeString()} ${msg}`
  journal.push(line); if (journal.length > 200) journal.shift()
  console.info('[pause]', msg)
  dlog('pause', msg)
}
if (typeof window !== 'undefined') window.fvPauseLog = () => journal.join('\n')

// Premier flux relu après une reprise : délai de reconnexion par caméra
export function noteResumed(cam) {
  if (!resumedAt || reported.has(cam)) return
  reported.add(cam)
  log(`flux ${cam} relu en ${Date.now() - resumedAt} ms`)
}

let timer = null
const st = { hidden: false, locked: false, onBattery: false }
let conf = { enabled: false, delay: 30, batteryOnly: false }
let hooks = { onPause() {}, onResume() {} }

function why() {
  if (st.locked) return 'Mac verrouillé ou en veille'
  return st.hidden ? 'fenêtre cachée (réduite, masquée, autre bureau ou recouverte)' : 'fenêtre visible'
}

function set(v) {
  if (paused.value === v) return
  if (v) { pausedAt = Date.now(); resumedAt = 0; log(`PAUSE : ${why()}, flux coupés`) }
  else { resumedAt = Date.now(); reported.clear(); log(`REPRISE : ${why()}, après ${Math.round((resumedAt - pausedAt) / 1000)} s de pause`) }
  paused.value = v
  v ? hooks.onPause() : hooks.onResume()
}

function apply() {
  const d = decide({ ...conf, ...st })
  if (d === 'wait') {
    if (paused.value || timer) return
    log(`fenêtre cachée : pause dans ${conf.delay} s`)
    timer = setTimeout(() => { timer = null; set(true) }, conf.delay * 1000)
    return
  }
  if (timer) log('pause annulée : fenêtre revenue avant le délai')
  clearTimeout(timer); timer = null
  set(d === 'pause')
}

export function setIdleConfig(s) {
  const next = { enabled: !!s.pauseHidden, delay: DELAYS.includes(s.pauseDelay) ? s.pauseDelay : 30, batteryOnly: !!s.pauseBatteryOnly }
  if (JSON.stringify(next) !== JSON.stringify(conf)) log(`réglage : ${next.enabled ? `activée, délai ${next.delay} s${next.batteryOnly ? ', sur batterie seulement' : ''}` : 'désactivée'}`)
  conf = next
  clearTimeout(timer); timer = null // délai changé : on repart du début
  apply()
}

export async function initIdle(h) {
  hooks = { ...hooks, ...h }
  st.hidden = document.visibilityState === 'hidden'
  document.addEventListener('visibilitychange', () => { st.hidden = document.visibilityState === 'hidden'; log(`fenêtre ${st.hidden ? 'cachée' : 'visible'}`); apply() })
  Object.assign(st, await window.native.getPower())
  window.native.onPower((p) => {
    if ('locked' in p && p.locked !== st.locked) log(p.locked ? 'Mac verrouillé ou en veille' : 'Mac déverrouillé ou réveillé')
    if ('onBattery' in p && p.onBattery !== st.onBattery) log(p.onBattery ? 'sur batterie' : 'sur secteur')
    Object.assign(st, p); apply()
  })
  apply()
}
