import { readFileSync } from 'node:fs'

/** Agents load a skill only when they think of it. This puts it in front of the main agent from the start. */
const skill = readFileSync(new URL('../skills/isolate-my-agents/SKILL.md', import.meta.url), 'utf8')
const additionalContext = skill.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '').trim()
console.log(JSON.stringify({ hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext } }))
