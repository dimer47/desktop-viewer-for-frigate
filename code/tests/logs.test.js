import { describe, it, expect } from 'vitest'
import { mkdtempSync, writeFileSync, readdirSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { expired, makeLogger } from '../src/main/logs'

describe('journal de débogage', () => {
  const now = new Date('2026-11-11T12:00:00Z')
  it('supprime au-delà de 90 jours, garde le reste et les autres fichiers', () => {
    expect(expired(['2026-08-12.log', '2026-08-13.log', '2026-11-11.log', 'notes.txt'], now)).toEqual(['2026-08-12.log'])
  })
  it('écrit une ligne par appel et fait le ménage', () => {
    const dir = mkdtempSync(join(tmpdir(), 'fvlog-'))
    writeFileSync(join(dir, '2020-01-01.log'), 'vieux')
    const w = makeLogger(dir)
    w('[pause] PAUSE\nsur deux lignes'); w('[webrtc] ok')
    const files = readdirSync(dir)
    expect(files).not.toContain('2020-01-01.log')
    expect(readFileSync(join(dir, files[0]), 'utf8').trim().split('\n')).toHaveLength(2)
  })
})
