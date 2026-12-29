---
name: isolate-my-agents
description: Make subagents independent and cheap. Give each one a complete, self-contained spec and none of the conversation, so it can do the whole job alone, prove it worked, and run on a smaller model. Use every time you are about to start a subagent, split work between agents, delegate, parallelise or choose a model for an agent.
license: MIT
---

# Isolate my agents

A subagent should be able to do its whole job alone: start, finish, and prove it worked, without coming back to you. That makes it independent, and it makes it cheap, because it carries only its own job and can run on a smaller model.

So it should know its job completely, and nothing else.

Follow this every time you start a subagent.

## Give it a whole job

- Hand over a complete piece with a clear result, not one step of yours. It does its own reading, building, testing and fixing.
- Split work so that no two agents change the same files, or need each other's answers.
- Do not delegate what you could finish in less time than it takes to write the spec.

## Start it clean

- **Never fork.** A fork carries the whole conversation. In Claude Code, do not use `subagent_type: "fork"`.
- Use the `isolate-my-agents:worker` agent if you have it. It starts with only your spec: no conversation, and none of the user's or project's `CLAUDE.md` rules.
- Use a different agent only when the work needs a tool or skill the worker does not have.

## Write the spec

Decide first, then delegate. You have the context, so make the choices that need it. The subagent then only has to follow clear direction.

Be exact about what must be true, and how to prove it. Do not dictate every line of code.

```text
Goal
  What to build or change, and what it is for. One or two sentences.

What you need to know
  The facts and decisions this job depends on. Say what was decided, not how.

Files
  Read: full paths, and an existing file to copy the style of.
  Change: full paths. Do not touch anything else.

Requirements
  A numbered list. Each one can be checked. Include names, signatures, formats,
  limits, edge cases, and what to do when something fails.

How to work
  The rules that apply to this job, written out: style, principles, libraries to
  use or avoid. Include any rule from CLAUDE.md or the user that matters here.

Decide yourself
  What it may choose without asking.

Prove it works
  The exact commands to run, and the result that means success. For anything
  visible, what to take a picture of and what it must show.

Report back
  What you need to hear, and nothing more.
```

Before you send it, read it as a stranger who has only this text and the files. If they would have to ask a question, or guess, answer that in the spec. Words such as "as discussed", "the usual way" and "the bug above" mean something is missing. Then cut anything the job does not need.

## Choose the model

A clear spec is what lets a smaller model do the work. Pass `model` when you start the agent:

- **Smallest** (`haiku`): mechanical work with one right answer, such as renames, lookups, moving code, or filling in a pattern.
- **Middle** (`sonnet`, the worker's default): most building, fixing and testing.
- **Same as you:** only when the work needs judgement that you cannot settle in the spec.

## Check what comes back

- Run the proof yourself. A report is a claim, not a result.
- If something is wrong, message the same agent with the exact correction. It already knows the job, so that is cheaper than starting again.
- If it guessed, your spec had a gap. Fix the spec before you use it for another agent.
- If it fails twice, use a larger model or do it yourself.
