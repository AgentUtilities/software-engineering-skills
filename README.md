<div align="center">

# Software Engineering Skills

**Skills to make your agents deliver better software.**

For Claude Code, and other agents that read [Agent Skills](https://agentskills.io).

</div>

## Skills

| Skill | What it does |
| --- | --- |
| **[keep-me-up-to-date](plugins/keep-me-up-to-date)** | Your agent sends pictures and short updates while it works, and so do its subagents. You and your main agent see a wrong turn while it is still cheap to fix, so you can trust subagents with more. |
| **[isolate-my-agents](plugins/isolate-my-agents)** | Subagents work on their own from a complete spec, without your whole conversation. They need less help, cost less, and can run on smaller models. |
| **[great-design](plugins/great-design)** | Interfaces that are beautiful, clear and a delight to use, made for one job, and designed separately for desktop, tablet and phone. |

`isolate-my-agents` and `keep-me-up-to-date` work well together: the first gives a cheaper agent clear direction, and the second lets your main agent correct it early.

Each skill is separate. Install only the ones you want.

## Install

### Claude Code

```sh
claude plugin marketplace add AgentUtilities/software-engineering-skills
claude plugin install keep-me-up-to-date@software-engineering-skills
claude plugin install isolate-my-agents@software-engineering-skills
claude plugin install great-design@software-engineering-skills
```

Then start a new session.

### Other agents

Paste this into your agent:

```text
Install the skills for me from
https://github.com/AgentUtilities/software-engineering-skills

1. Copy these three folders to the place where you load skills from, for all my projects:
   plugins/keep-me-up-to-date/skills/keep-me-up-to-date
   plugins/isolate-my-agents/skills/isolate-my-agents
   plugins/great-design/skills/great-design
2. Add these lines to your own global instructions file:
   "Follow the keep-me-up-to-date skill on every task, and give it to any subagents."
   "Follow the isolate-my-agents skill every time you start a subagent."
3. Tell me which files you changed.
```

## Add a skill

```text
plugins/<name>/
  .claude-plugin/plugin.json
  README.md
  skills/<name>/SKILL.md
```

List it in `.claude-plugin/marketplace.json`, then run the checks:

```sh
node --test tests/*.test.mjs
claude plugin validate . --strict
```

Keep a skill short: say what to do, when, and how to tell it is done. Try it on a real task, with and without the skill, before you add it.

## Licence

[MIT](LICENSE)
