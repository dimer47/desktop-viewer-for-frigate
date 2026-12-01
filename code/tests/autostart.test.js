import { describe, it, expect } from 'vitest'
import { linuxAutostartEntry } from '../src/main/autostart'

describe('autostart Linux', () => {
  it('chemin avec espaces, option --hidden', () => {
    expect(linuxAutostartEntry({ name: 'X', exec: '/opt/Desktop Viewer/app', hidden: true })).toContain('Exec="/opt/Desktop Viewer/app" --hidden\n')
  })
  it('caractères spéciaux échappés', () => {
    expect(linuxAutostartEntry({ name: 'X', exec: '/a$b%c', hidden: false })).toContain('Exec="/a\\\\$b%%c"\n')
  })
})
