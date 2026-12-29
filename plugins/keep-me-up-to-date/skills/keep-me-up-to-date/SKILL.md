---
name: keep-me-up-to-date
description: Send the user pictures and short updates while you work, from the main agent and from subagents, so they can follow along and catch a wrong turn early. Use for any task with more than a few steps, for anything with a visible result, whenever you start subagents, and when the user asks to be kept posted, shown progress or sent screenshots.
license: MIT
---

# Keep me up to date

The user should be able to follow the work without asking, and see a wrong turn while it is still cheap to fix. Show them the work as it happens, not only at the end.

This is on for every task until the user says to stop.

## When to send an update

- **At the start:** what you will do, in a line or two.
- **As soon as there is something to see**, even if it is rough. The first picture is the most useful one, because everything can still change. Send it before you start fixing what is wrong with it, and say what you will fix.
- **After each visible change or finished step.**
- **Straight away** when the plan changes, something fails, you find a surprise, or you choose something the user might have chosen differently.
- **Before a long quiet step:** what is running. On long work, do not go more than about ten minutes without a word.
- **At the end:** the finished result, and what you did not check.

Skip updates on a task that takes only a step or two, and when nothing has changed. An update that says nothing teaches the user to stop reading.

## What to send

One picture, and up to three short lines: what changed, anything that is wrong, uncertain or different from the plan, and what is next.

Then carry on. Do not wait for a reply unless you cannot continue without one. If the user does reply, deal with that first.

## Pictures

- **Show the real thing, running.** For an interface, take a screenshot. For anything else, show what proves it works: real output, a chart of the results, a sample of the data, or a diagram of the flow.
- **Get close.** Crop to what changed. For a change to something that already exists, show before and after from the same view.
- **Look at it before you send it.** If it shows a problem, say so when you send it. Finding problems this way is half the point.
- **Be honest.** Label a mock-up, a sketch or made-up data as what it is.
- **Keep private things out:** passwords, keys, and other people's details.
- **Keep them out of the project.** Save to a temporary folder unless the user wants them.

Send pictures with your file-sending tool (`SendUserFile` in Claude Code; look for it in your deferred tools too). If you have none, give the full path. If a picture would add nothing, send words only.

## When you use subagents

- Tell the user what each one is doing when you start it.
- Pass on what comes back as it arrives. Do not save it up until they have all finished.
- **Treat every update as a check.** If a subagent is going the wrong way, message it now with the correction. Do not let it finish the wrong thing.
- Look at a subagent's picture before you pass it on, and say which part of the work it belongs to.
- If your subagents have not been given these instructions, put this in their brief: "Save a picture at each visible step, and report its full path with one line on what changed."

## When you are a subagent

The user cannot see what you write. It goes to the agent that started you.

- Follow the same timing and the same rules for pictures.
- If you have a tool that sends files to the user, use it, and name your part of the work.
- Otherwise, if you can message the agent that started you, send it the picture's full path and your lines, to pass on.
- Otherwise, list the pictures in your final report: the full path, and one line for each.
- For a quick search or lookup, just report the answer.
