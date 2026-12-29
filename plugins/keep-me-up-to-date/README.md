# keep-me-up-to-date

Your agent sends pictures and short updates while it works, and so do its subagents. You can follow along, and catch a wrong turn while it is still cheap to fix.

## What you get

- A picture as soon as there is something to see, and after each visible change.
- Up to three lines with it: what changed, what is wrong or uncertain, and what is next.
- A message straight away when the plan changes or something fails.
- The agent looks at every picture before it sends it, so it finds problems too.

## Why it helps

- **You catch problems early.** You see the rough version, while a change is still cheap.
- **Your main agent does too.** A subagent can carry on happily in the wrong direction. When its updates arrive as it works, the main agent can step in and correct it.
- **You can rely on subagents more.** The main agent steers them on the way, instead of seeing everything at the end and starting another round.

## Install

```sh
claude plugin marketplace add AgentUtilities/software-engineering-skills
claude plugin install keep-me-up-to-date@software-engineering-skills
```

It needs [Node](https://nodejs.org) on your PATH.

## How it works

It is on for every task. A small hook gives [the skill](skills/keep-me-up-to-date/SKILL.md) to the main agent when a session starts, and to each subagent when it starts, because a subagent does not see what the main agent was told.

A subagent cannot talk to you directly. It passes its pictures to the main agent, which passes them on.

Use it with [isolate-my-agents](../isolate-my-agents) to run cheaper subagents, and still catch their mistakes early.

## Turn it off

Say "stop the updates" to stop for one session. To stop for good:

```sh
claude plugin disable keep-me-up-to-date@software-engineering-skills
```
