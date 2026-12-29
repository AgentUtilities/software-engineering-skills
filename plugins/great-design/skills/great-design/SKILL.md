---
name: great-design
description: Design and build interfaces that are beautiful, calm and clear. Use whenever you create, change, restyle or review anything a person will look at or click, such as a page, screen, component, dashboard, form, settings, landing page, web app or prototype, even if the user does not mention design.
license: MIT
---

# Great design

Someone opens the page and thinks: "That is beautiful. And I know exactly what to do." It needs both halves. A clear page that looks plain is not finished, and neither is a handsome page that makes people think.

## 1. Always use Claude Design

Do design work in Claude Design, before you write the real code. Look for it in your tools, including deferred ones: call the artifacts `guide` tool with intent `design`, then `create_from_type`, and follow the instructions that come back.

1. Start with artboards, even rough ones: each main screen on desktop, tablet and phone, and the main dialog. Do not build the page first and copy it into artboards afterwards.
2. Give the user the link as soon as there is something on it.
3. Improve the artboards until they pass section 9. They are HTML, so open their files in a headless browser to take pictures of them.
4. Then build the real thing to match. Reuse the artboards' markup and styles. If the design changes while you build, update the artboards.

If the project has a design system, use it. If your account has a default one for a different brand, leave it out. If you cannot reach Claude Design, tell the user, and design in the browser instead.

## 2. Decide what matters

Write down the answers before you draw:

- **Who** is this, and what is important to them right now? That is the first thing they see, at a glance, without scrolling.
- **Where are they** on each device, and what do they need there? The devices get different designs, not one design squeezed:
  - **Desktop:** at a desk, planning and comparing. Show the overview, and more information side by side.
  - **Tablet:** in between, often in the hand while working. Show the overview, with less detail.
  - **Phone:** on the move, with a minute to spare. Show what needs them now, and let them deal with it. Everything else is one tap away, on its own screen.
- **What can go?** Move it to another page, a tab or a dialog, or drop it.

## 3. Make it beautiful

Calm does not mean bare. If the user gives a brand or a design language, follow it and fill its gaps in the same spirit. If not, choose one of these and commit to it:

- a polished, modern SaaS product, good enough to sit beside the best ones you know
- something quieter and more minimal, carried by type, space and the user's colours

Then get the craft right:

- **Type:** a well-made typeface, loaded properly, not the system default. Few sizes, with a clear jump between them. Figures that line up in columns.
- **Surfaces:** a soft background with cleaner surfaces on it, fine borders, and gentle shadows only on things that float. One corner radius family.
- **Rhythm:** one spacing scale. Edges line up across the whole page.
- **Detail:** avatars, status marks, charts, empty states and selected rows get as much care as the headline.
- **Character** comes from how this product's own information is arranged and shown, not from decoration.

Avoid what looks generated: purple or blue gradients, gradient text, glows, frosted glass, emoji, rows of identical cards with a big number in each.

## 4. Colour

- Choose one palette in which every colour belongs. Take the accent, focus, selected and link colours from the brand, or from the same family. A warm brown page with bright blue highlights is wrong.
- Tune the alert colours to the palette too: same warmth, same strength. They must still read as success, warning and danger.
- Choose the palette for this product and its people. Do not settle for the first one that comes to mind: dark green or teal on off-white, with rounded white cards, is becoming as common as purple gradients.
- Mostly neutral. Strong colour is for what matters most right now. If two things compete, make one quieter.
- Never use colour alone. Add an icon, a shape or a word.

## 5. Icons

- **Use only icons from an established pack**, such as Lucide, Phosphor, Tabler or Material Symbols, and one pack per product. Install it, or copy the exact SVG from it.
- **Never draw your own** icons, pictograms or illustrations. If the pack has no good match, use a word.
- Use them freely where a picture is quicker than a word: navigation, status, types of thing, actions.
- Give an icon a short label, unless everybody knows it, such as search, close or more.

## 6. Layout and navigation

- **Web apps on desktop:** navigation goes down the left side, not across the top. Icon and label for each item.
- **Tablet:** the same sidebar, or a narrow rail of icons with small labels.
- **Phone:** navigation is a bar at the bottom, near the thumb, with three to five items. The main action is at the bottom too. Nobody should have to reach for the top, except for Back.
- **Use the whole screen.** Do not centre an app in a narrow column with empty sides. Give the space to information that helps. Limit the width only for reading and for forms.
- **One page, one job.** Use tabs or a sub-navigation for areas with several parts, such as settings.
- **One main button** on a page: the action that matters most right now. A second one, such as creating something new, is allowed if it is clearly quieter. An open dialog has its own main button. Do not repeat the same button on every row: open the row, or show its action when it is selected.
- **Few panels.** If a page needs more than about three, or a side column stacks several, move the least urgent to its own page.
- **Create and edit in a dialog**, never inline. A decision that takes one tap, such as approve, needs no dialog: do it, and offer Undo. On a phone it becomes a sheet or a full screen. Put the cursor in the first field, let Escape close it, and return focus to where it was.
- **Let it breathe.** Group with space first, then alignment, then a line or a surface. More space between groups than inside them. Too much space is also a fault.

On a phone:

- One column, and short. If it takes more than about two screens of scrolling, it is showing the wrong things.
- Do not put buttons with text side by side. Stack them at full width.
- Touch targets are at least 44 px.

## 7. Show information in the form that fits it

Before you write a title or a big number, ask what kind of information it is, and which form lets people understand it fastest:

| Information | Often best as |
| --- | --- |
| Change over time | line or bar chart, sparkline |
| Parts of a whole, progress, a limit | a bar that fills |
| Comparing amounts | bars, or aligned figures in a table |
| When things happen, or overlap | timeline or calendar |
| Status or type | icon with a word, badge |
| People | avatar with a name |
| Place | map |
| Steps | a stepper |
| One exact value that matters most | a large number |

- Do not use large type or another heading to make something feel important. Use the right form, position and space. One large element on a page is usually enough.
- Leave out a title when the content already says what it is.
- A visual must make something quicker to see. If a word or a number is quicker, use that. Never add a chart to fill space.
- Label a chart directly on its parts, so that it needs no legend.

## 8. Behaviour and content

- **Show, do not explain.** No legends, hints, subtitles or sentences about the interface. If a visual needs explaining, change the visual.
- **Be brief.** A row in a list has a name, one supporting detail and one status. The rest is behind it.
- **Everything reacts** at once: hover, press, focus, selected, loading, done, failed. After a change, show it where it happened.
- **Motion explains** a change, for 150 to 250 ms. Nothing loops, bounces or delays the user. Respect `prefers-reduced-motion`.
- **Everything that looks clickable works.**
- **Use difficult data:** names of 2 characters and of 60, a long word with no spaces, other alphabets, zero, one and far too many items, missing values, very large numbers, late and failed things. Decide what wraps, what shortens and what scrolls. Design the empty state.
- Text contrast is at least 4.5 to 1. Everything works from the keyboard. Nothing scrolls sideways or overlaps.

## 9. Look, and do it again

Your first version is a draft. Do at least three rounds:

1. Take pictures at 1440, 820 and 390 px, with a dialog open as well as closed. **Look at each one.**
2. Glance at it as a stranger. What did you see first? Was it the most important thing right now? What would you press?
3. Ask of each device: is this what they need *there*?
4. Judge it as a picture, apart from how it works. Put it beside the best product you know. What looks cheaper, and why?
5. Look at each title, large number and block of text. Would a chart, icon or other component say it faster?
6. Write down the three weakest things and fix them. For clutter, remove. For plainness, refine type, colour, surface and spacing. Do not add decoration.

Click through it for real: open, change, save, cancel. Stop when you would be proud to show it.
