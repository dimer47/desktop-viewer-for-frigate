// Entrée d'autostart Linux (spécification Desktop Entry).
// Exec : chemin entre guillemets ; « " », « ` », « $ » et « \ » échappés, puis « \ » doublé
// (valeur de type chaîne), et « % » doublé.
export function linuxAutostartEntry({ name, exec, hidden }) {
  const quoted = `"${exec.replace(/(["`$\\])/g, '\\$1').replace(/\\/g, '\\\\').replace(/%/g, '%%')}"`
  return `[Desktop Entry]\nType=Application\nName=${name}\nExec=${quoted}${hidden ? ' --hidden' : ''}\nTerminal=false\n`
}
