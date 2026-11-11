import { describe, it, expect } from 'vitest'
import { decide } from '../src/renderer/src/services/idle'

const base = { enabled: true, hidden: false, locked: false, onBattery: false, batteryOnly: false }
describe('pause en arrière-plan', () => {
  it('désactivée : jamais de pause', () => expect(decide({ ...base, enabled: false, hidden: true, locked: true })).toBe('run'))
  it('fenêtre visible : flux actifs', () => expect(decide(base)).toBe('run'))
  it('fenêtre cachée : pause après délai', () => expect(decide({ ...base, hidden: true })).toBe('wait'))
  it('verrouillé : pause immédiate', () => expect(decide({ ...base, locked: true })).toBe('pause'))
  it('batterie seule, sur secteur : pas de pause', () => expect(decide({ ...base, batteryOnly: true, hidden: true })).toBe('run'))
  it('batterie seule, sur batterie : pause', () => expect(decide({ ...base, batteryOnly: true, onBattery: true, hidden: true })).toBe('wait'))
})
