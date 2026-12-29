# isolate-my-agents

Subagents work on their own from a complete spec, so they need less help, cost less and can run on smaller models.

## Why

By default, a subagent can start with far more than its job needs:

- **A fork copies your whole conversation.** In Claude Code, fork mode is [on by default](https://code.claude.com/docs/en/sub-agents.md#fork-the-current-conversation), and Claude can start a fork on its own.
- **Other subagents load your `CLAUDE.md` files and every tool**, and run on the same model as your main agent.

You pay for all of that on each agent, and the job gets lost in it.

## What you get

- **Independent agents.** Each one gets a whole job, with the goal, files, requirements, ways of working, what it may decide, and how to prove it worked. It does not need to come back and ask.
- **Lower cost.** It carries only its own job. Clear direction also lets a smaller model do the work.
- **A lean worker agent.** `isolate-my-agents:worker` starts with your spec and no conversation, without your `CLAUDE.md` files, with only the tools it needs, on Sonnet.

## Measured

How much each kind of subagent starts with, in a small project, after the main agent had read one long document:

| Subagent | Tokens at the start |
| --- | --- |
| Fork | about 50,000 |
| General-purpose | about 19,000 |
| `isolate-my-agents:worker` | about 10,000 |

The same job, three small modules with one subagent each, run twice each way:

| | Without | With |
| --- | --- | --- |
| Average cost of the whole session | $1.24 | $0.81 |
| Subagents ran on | Opus 5.6 | Sonnet 5.6 |
| Hidden tests passed | 8 of 8, both runs | 8 of 8, both runs |

This is one small job, so expect your numbers to differ. A fork grows with your conversation. Much of it is read from the prompt cache at a lower price, so it does not cost five times as much as the worker.

## Install

```sh
claude plugin marketplace add AgentUtilities/software-engineering-skills
claude plugin install isolate-my-agents@software-engineering-skills
```

It needs [Node](https://nodejs.org) on your PATH, and Claude Code 2.1.271 or later.

## Good to know

- Your `CLAUDE.md` rules do not reach the worker by themselves. The skill tells the main agent to write the ones that matter into the spec. Policy files set by your organisation still load.
- Use it with [keep-me-up-to-date](../keep-me-up-to-date). The worker sends updates as it goes, so your main agent can correct a cheaper model early.
- Say "you can fork this one" when an agent really does need the whole conversation.

## Turn it off

```sh
claude plugin disable isolate-my-agents@software-engineering-skills
```
