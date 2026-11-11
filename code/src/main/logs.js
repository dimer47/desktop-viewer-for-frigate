// Fichiers du journal de débogage : un par jour, supprimés après 90 jours
import { appendFileSync, mkdirSync, readdirSync, rmSync } from 'node:fs'
import { join } from 'node:path'

export const KEEP_DAYS = 90
const day = (d) => d.toISOString().slice(0, 10)

// Fichiers à supprimer : nommés AAAA-MM-JJ.log et plus vieux que KEEP_DAYS
export function expired(names, now = new Date(), keep = KEEP_DAYS) {
  const limit = day(new Date(now.getTime() - keep * 86400000))
  return names.filter((n) => /^\d{4}-\d{2}-\d{2}\.log$/.test(n) && n.slice(0, 10) < limit)
}

export function makeLogger(dir) {
  let current = null
  return (line) => {
    const now = new Date(), name = day(now) + '.log'
    if (name !== current) { // nouveau jour (ou premier écrit) : ménage des anciens fichiers
      current = name
      mkdirSync(dir, { recursive: true })
      for (const n of expired(readdirSync(dir), now)) rmSync(join(dir, n), { force: true })
    }
    appendFileSync(join(dir, name), `${now.toISOString()} ${String(line).replace(/[\r\n]+/g, ' ').slice(0, 2000)}\n`)
  }
}
