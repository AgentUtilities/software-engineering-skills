import { readFileSync } from 'node:fs'

/**
 * Agents load a skill only when they think of it, and subagents never see what the main
 * session was told. This puts the skill in front of both from the start.
 */
const skill = readFileSync(new URL('../skills/keep-me-up-to-date/SKILL.md', import.meta.url), 'utf8')
const additionalContext = skill.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '').trim()
console.log(JSON.stringify({ hookSpecificOutput: { hookEventName: process.argv[2], additionalContext } }))
