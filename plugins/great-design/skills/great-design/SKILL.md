---
name: great-design
description: Design and build interfaces that are calm, clear and beautiful. Use whenever you create, change, restyle or review anything a person will look at or click, such as a page, screen, component, dashboard, form, settings, landing page or prototype, even if the user does not mention design.
license: MIT
---

# Great design

Someone opens the page and thinks: "Yes, that makes sense. I know exactly what to do here." Then they notice that it is beautiful.

You get there by deciding what matters, taking the rest away, and looking at the result again and again.

## 1. Decide before you draw

Answer these first:

- **Who** is looking, and what have they come to do?
- **Where should they look first?** Name one thing. Everything else is quieter than that.
- **What can go?** Move it to another page, a tab or a dialog, or drop it.
- **What makes this product itself?** Find one idea in the subject, such as a shape, a layout, or a way to show its data, that would make no sense in a different product. Build the page around it.

If the user gives a brand or a design language, follow it, and fill its gaps in the same spirit. If not, start from a simple, clean, modern SaaS product, with colour and character that suit the subject.

## 2. The rules

**One page, one job**
- If a page has more than one main operation, it is too cluttered. Split it.
- Use tabs or a sub-navigation for areas with several parts, such as settings.
- One main button on a page. Put rarely used actions in a menu.

**Show, do not explain**
- No legends, hints, subtitles or sentences that describe the interface. If something needs explaining, redesign it.
- Text is for content, names, values and actions. Keep labels to a word or two.
- Use an icon where it is quicker to recognise than a word, with one meaning each and from one set. Put a label with it unless everybody knows it, such as search or close.
- Show amounts, time and progress as shapes, not only numbers.

**Edit in a dialog**
- Create and edit in a modal dialog, never inline. The page stays calm, and the user has one thing to do.
- On a phone, the dialog becomes a sheet or a full screen.
- Put the cursor in the first field. Escape closes it. Focus goes back to where it was.

**Let it breathe**
- Group with space first, then alignment. Use a line or a box only when space is not enough. Do not put boxes in boxes.
- Give more space between groups than inside them. Use one spacing scale throughout.
- Too much space is also a fault. Things that belong together must look it.

**Colour means something**
- Mostly neutral. One accent, for the thing that matters most.
- Use status colours only for status, and never colour alone: add an icon, shape or word.
- If two things compete for attention, make one quieter.

**Always react**
- Everything the user does gets an immediate, visible response: hover, press, focus, selected, loading, done, failed.
- After a change, show it where it happened. The new row arrives, the total moves, the item leaves.
- Animate to explain a change, for 150 to 250 ms. Nothing loops, bounces or delays the user. Respect `prefers-reduced-motion`.
- Everything that looks clickable works.

**Do not look generated**
- No purple or blue gradients, gradient text, glows, frosted glass, emoji as icons, or rows of identical cards with a big number in each, unless the brand calls for it.
- Do not decorate. If you can remove it and lose nothing, remove it.

## 3. Use difficult data

Perfect sample data hides bad design. Fill the page with realistic data that is awkward on purpose:

- names of 2 characters and of 60, a long word with no spaces, accents and other alphabets
- zero, one, and far more items than fit
- missing values, very large numbers, things that are overdue or have failed

Decide what wraps, what shortens and what scrolls. Design the empty state too.

## 4. Every screen

Design for phone, tablet and desktop. Do the phone with the most care.

- **Phone, 390 px:** one column. Do not put buttons with text side by side: stack them at full width. Avoid rows of icon-only buttons, which are slow to understand. Touch targets are at least 44 px. The main action is within reach of a thumb.
- **Tablet, 820 px:** a layout of its own, not a stretched phone or a squashed desktop.
- **Desktop, 1440 px:** use the width to help, not to fill it. Keep lines of text readable.

Nothing scrolls sideways or overlaps. Text contrast is at least 4.5 to 1. Everything works from the keyboard.

## 5. Look, and do it again

Your first version is a draft. Do at least three rounds:

1. Take screenshots at all three sizes, with a dialog open as well as closed. **Look at each one.**
2. Glance at it for a moment, as a stranger. What did you see first? Was it the thing you named in step 1? What would you press?
3. Write down the three weakest things. Look for clutter, words that explain, things competing, cramped or empty areas, cut-off text, and anything that looks like every other generated page.
4. Fix them. Prefer to remove or simplify, not add.

Click through it for real: open, change, save, cancel. Stop when a round finds nothing worth fixing and you would be proud to show it.
