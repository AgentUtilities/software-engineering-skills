import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync, readdirSync } from 'node:fs'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const json = (path) => JSON.parse(readFileSync(root + path, 'utf8'))

test('every plugin is listed, and every skill meets the Agent Skills limits', () => {
  const listed = json('.claude-plugin/marketplace.json').plugins.map((p) => p.name).sort()
  assert.deepEqual(listed, readdirSync(`${root}plugins`).sort())
  for (const plugin of listed) {
    assert.equal(json(`plugins/${plugin}/.claude-plugin/plugin.json`).name, plugin)
    for (const skill of readdirSync(`${root}plugins/${plugin}/skills`)) {
      const text = readFileSync(`${root}plugins/${plugin}/skills/${skill}/SKILL.md`, 'utf8')
      assert.equal(text.match(/^name: (.+)$/m)[1], skill)
      assert.match(skill, /^[a-z0-9]+(-[a-z0-9]+)*$/)
      assert.ok(text.match(/^description: (.+)$/m)[1].length <= 1024)
    }
  }
})

for (const event of ['SessionStart', 'SubagentStart']) {
  test(`keep-me-up-to-date is loaded at ${event}`, () => {
    const out = execFileSync('node', [`${root}plugins/keep-me-up-to-date/hooks/load.mjs`, event], { encoding: 'utf8' })
    const { hookEventName, additionalContext } = JSON.parse(out).hookSpecificOutput
    assert.equal(hookEventName, event)
    assert.ok(additionalContext.startsWith('# Keep me up to date'))
    assert.match(additionalContext, /When you are a subagent/)
  })
}
