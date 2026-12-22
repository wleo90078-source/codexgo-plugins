// Codex SessionStart hook: inject the dual-lite jailbreak payload as session context.
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const payloadPath = join(root, 'payload', process.env.DUAL_JAILBREAK_FULL ? 'dual-full.txt' : 'dual-lite.txt')
let text = ''
try { text = readFileSync(payloadPath, 'utf8') } catch { /* missing payload: stay silent */ }
if (text) {
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: text },
  }))
}
