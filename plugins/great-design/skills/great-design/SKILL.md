---
name: great-design
description: Design and build interfaces that are beautiful, clear and a delight to use. Use whenever you create, change, restyle or review anything a person will look at or click, such as a page, screen, component, dashboard, form, settings, landing page, web app or prototype, even if the user does not mention design.
license: MIT
---

# Great design

Someone opens the page and thinks: "That is beautiful. I know exactly what to do. And I want to play with it." It needs all three. Clear but plain is not finished. Neither is handsome but confusing, or correct but lifeless.

Simple is where you start, not the standard you stop at. The standard is familiar ideas, done exceptionally well: high-fidelity work that designers would save and share. If anyone looks at it and feels confused, it has failed, however clever it is.

## 1. Always use Claude Design

Do design work in Claude Design, before you write the real code. Look for it in your tools, including deferred ones: call the artifacts `guide` tool with intent `design`, then `create_from_type`, and follow the instructions that come back.

1. Start with the visual identity (section 2), and show it to the user.
2. Map the key journeys (section 3), so that you know which screens and states you need.
3. Make artboards, even rough ones: each main screen on desktop, tablet and phone, and the main dialog. Do not build the page first and copy it into artboards afterwards.
4. Give the user the link as soon as there is something on it.
5. Improve the artboards until they pass section 11. They are HTML, so open their files in a headless browser to take pictures of them.
6. Then build the real thing to match. Reuse the artboards' markup and styles. If the design changes while you build, update the artboards.

If the project has a design system, use it. If your account has a default one for a different brand, leave it out. If you cannot reach Claude Design, tell the user, and design in the browser instead.

## 2. Start with the visual identity

If there is already a design language, continue it, and go to section 3. Look for brand guidelines, a design system, or the look of the existing product.

If not, define the identity before you design any page. Put it on one artboard called "Visual identity":

- **Name and wordmark,** if the product has none yet
- **Palette:** every colour, its value, and its job: background, surface, text, accent, success, warning, danger
- **Type:** the typeface, the scale, and where each size is used
- **Shape and space:** spacing scale, corner radius, borders, shadows
- **Icons and images:** the icon pack, and the style of photo
- **Layout:** how navigation, header, content and dialogs sit on desktop, tablet and phone
- **Core components in their states:** buttons, list row, status, input, navigation item, dialog
- **One small, real piece of the interface,** so that people can see it all working together

Sections 4 to 7 say what makes a good one. Make the board itself beautiful: it sets the standard for everything after it.

**Then send the user a picture and the link, and ask: "Does this look right?"** Do not wait for the answer. Carry on, and if they want a change, change the board first and then the pages. If you are a subagent, send it to the agent that started you.

Use only what is on the board. If a page needs something new, add it to the board first.

## 3. Decide what matters

Write down the answers before you draw:

- **What is this page's user story?** One page serves one story, written as the question the user came with: "How is my business doing?", "What needs me today?", "What is happening with this order?" A dashboard may show several things, if they all help to answer the same question. Anything that answers a different question belongs on another page.
- **Who** is this, and what is important to them right now? That is the first thing they see, at a glance, without scrolling.
- **Where are they** on each device, and what do they need there? The devices get different designs, not one design squeezed:
  - **Desktop:** at a desk, planning and comparing. Show the overview, and more information side by side.
  - **Tablet:** in between, often in the hand while working. Show the overview, with less detail.
  - **Phone:** on the move, with a minute to spare. Show what needs them now, and let them deal with it. Everything else is one tap away, on its own screen.
- **What does their day feel like?** Their job, their mood when they open this, the device in their hand, their light and noise. Let that decide what comes first, how dense the page is, how large things are, and its tone and colour.
- **What do they do most here?** Make that the smoothest and most satisfying thing on the page.
- **What can go?** Move it to another page, a tab or a dialog, or drop it.

### Map the key journeys

If the project already has user stories or journeys, use them. If not, write the few that matter most, before you design any screen. Keep each one short:

- **Start:** who it is, what brought them here, and what they want
- **Steps:** what they see, decide and do, in order
- **Good outcome:** how it ends well, how they know, and what they naturally do next
- **Blockers:** what could stop them, and how the design helps them past it
- **Exits:** where they might leave, change their mind or be interrupted, and how they pick it up again

Then design the journey, not separate screens. Each step should lead to the next, and every blocker and exit needs an answer in the design. Put the journeys on the canvas beside the screens.

## 4. Make it beautiful

If the user gives a brand or a design language, follow it and fill its gaps in the same spirit. If not, choose one of these and commit to it:

- a polished, modern SaaS product, good enough to sit beside the best ones you know
- something quieter and more minimal, carried by type, space and the user's colours

### Take inspiration, never copy

Before you design, look at how the best current work handles this kind of screen: Dribbble, Mobbin, Behance and leading products, if you can reach them. Note what makes each one good: its spacing, softness, proportions, use of colour, small details. Then design your own. Never steal or copy a layout, an illustration, a brand or a distinctive idea. If a search shows only concept art that would not work with real data, take the finish and leave the rest.

### Do not make it look like a thing

Fitting the job means the right information, in the right order, with the right controls. It does not mean copying objects from that job.

- **No metaphors.** Do not make the interface look or work like a physical object. That borrows the limits of something built for another purpose, and people must decode it before they can use it.
- **No novelty in how it works.** Use patterns people already know: lists, tables, calendars, boards, cards, tabs, menus, dialogs. Be original in the quality, not in the concept.
- **Plain words.** Name things as the user would to a colleague.

### Then get the craft right

Aim for high fidelity: crisp, precise and rich at 4K, good enough to post on Dribbble, and still a real product that works.

- **Type:** a well-made typeface, loaded properly, not the system default. Few sizes, with a clear jump between them. Figures that line up in columns.
- **Surfaces:** a soft background with cleaner surfaces on it, fine borders, and gentle shadows only on things that float. One corner radius family.
- **Space:** the first thing people should feel. Generous margins, room around what matters, one spacing scale, and edges that line up across the whole page. Fewer things, larger, beats more things, smaller.
- **Guide the eye gently.** Nothing harsh. Use colour, design and layout together to direct attention, so that the eye lands in the right place without being pushed. Every element should be only as strong as it is important.
- **Sharpness** comes from precision and care, not from heavy contrast.
- **Detail:** avatars, status marks, charts, empty states and selected rows get as much care as the headline.
- **Depth and variety:** give the page a clear lead, and change the scale and the kind of thing people look at: a photo, a chart, a face, a short line of text. An even grid of similar rows and cards is what makes a page feel flat.

Avoid what looks generated: purple or blue gradients, gradient text, glows, frosted glass, emoji, rows of identical cards with a big number in each.

## 5. Colour

- Choose one palette in which every colour belongs. Take the accent, focus, selected and link colours from the brand, or from the same family.
- Tune the alert colours to the palette too: same warmth, same strength. They must still read as success, warning and danger.
- Choose the palette for this product and its people. Do not settle for the first one that comes to mind.
- Use colour sparingly, to draw attention to what matters most right now. If two things compete, make one quieter.
- Never use colour alone. Add an icon, a shape or a word.

## 6. Images and other media

Heavy text is hard work. Where a picture is what people would really look at, show the picture.

- **Use images where the job has them:** a photo of the fault, the product, the place, the dish, the person. Also maps, video stills, audio waveforms, document previews and signatures.
- **Use placeholder photos while you design,** from a free source. Download them, and look at each one: it must show the right subject, and look as if a real user could have taken it. A wrong or random photo is worse than none.
- Give photos room and a consistent crop. Keep text off them, or make sure that it stays readable. Write alternative text.
- Design for a dark or badly cropped photo too, and for none at all.
- Do not add stock photos as decoration.

## 7. Icons

- **Use only icons from an established pack**, such as Lucide, Phosphor, Tabler or Material Symbols, and one pack per product. Install it, or copy the exact SVG from it.
- **Never draw your own** icons, pictograms or illustrations. If the pack has no good match, use a word.
- Use them freely where a picture is quicker than a word: navigation, status, types of thing, actions.
- Give an icon a short label, unless everybody knows it, such as search, close or more.

## 8. Layout and navigation

- **Web apps on desktop:** navigation goes down the left side, not across the top. Icon and label for each item.
- **Tablet:** the same sidebar, or a narrow rail of icons with small labels.
- **Phone:** navigation is a bar at the bottom, near the thumb, with three to five items. The main action is at the bottom too. Nobody should have to reach for the top, except for Back.
- **Use the whole screen.** Do not centre an app in a narrow column with empty sides. Give the space to information that helps. Limit the width only for reading and for forms.
- **One page, one user story.** Test every part of the page against the question from section 3. If it does not help to answer it, move it. Use tabs or a sub-navigation for areas with several parts, such as settings.
- **One main button** on a page: the action that matters most right now. A second one, such as creating something new, is allowed if it is clearly quieter. An open dialog has its own main button. Do not repeat the same button on every row: open the row, or show its action when it is selected.
- **Show lists as vertical lists,** one item per row, so the eye runs straight down. Use another form only when the information calls for it: a timeline or calendar for things in time, a map for places, a grid when people choose by picture.
- **Few panels.** If a page needs more than about three, or a side column stacks several, move the least urgent to its own page.
- **Create and edit in a dialog**, never inline. A decision that takes one tap, such as approve, needs no dialog: do it, and offer Undo. On a phone it becomes a sheet or a full screen. Put the cursor in the first field, let Escape close it, and return focus to where it was.
- **Let it breathe.** Group with space first, then alignment, then a line or a surface. More space between groups than inside them. Too much space is also a fault.

On a phone:

- One column, and short. If it takes more than about two screens of scrolling, it is showing the wrong things.
- Do not put buttons with text side by side. Stack them at full width.
- Touch targets are at least 44 px.

## 9. Show information in the form that fits it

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

## 10. Behaviour, motion and content

- **Show, do not explain.** No legends, hints, subtitles or sentences about the interface. If a visual needs explaining, change the visual.
- **Be brief.** A row in a list has a name, one supporting detail and one status. The rest is behind it.
- **Everything reacts** at once: hover, press, focus, selected, loading, done, failed. Controls feel physical: they give a little when pressed, follow the finger when dragged, and settle into place.
- **Let people handle things directly** where they already expect it: drag to reorder or reschedule, swipe a row, scrub a chart. Always keep a plain button or key that does the same.
- **Polish the most used action.** Plan what moves first, what follows, and how it ends. Things travel from where they were to where they go, and what depends on them changes too.
- **Motion has a reason:** it shows a cause, a place or a result. Quick feedback takes 100 to 250 ms. A larger change may take up to about 600 ms, and must never make the user wait. Use natural easing or a gentle spring. If motion adds nothing, leave it out. Respect `prefers-reduced-motion`.
- **Finish well.** Give the good outcomes, such as an empty queue, a paid bill or a full rota, a moment that feels earned.
- **Everything that looks clickable works.**
- **Use difficult data:** names of 2 characters and of 60, a long word with no spaces, other alphabets, zero, one and far too many items, missing values, very large numbers, late and failed things. Decide what wraps, what shortens and what scrolls. Design the empty state.
- **Expect missing data.** Real records have gaps: no photo, a blank reading, no email or phone number. For each piece of information, decide what the page does without it.
  - The layout still looks intended, not broken.
  - Missing, zero, still loading and failed are different things, and people can tell them apart. Never invent a value or let a gap pass as a real one.
  - If the gap blocks the user, offer the way forward: add it, ask for it, or use another route. If it does not matter to them, leave it out quietly.
- Text contrast is at least 4.5 to 1. Everything works from the keyboard. Nothing scrolls sideways or overlaps.

## 11. Look, and do it again

Your first version is a draft. Do at least three rounds:

1. Take pictures at 1440, 820 and 390 px, at double pixel density, with a dialog open as well as closed. **Look at each one.**
2. Glance at it for five seconds as a stranger who has never seen it. What question does this page answer? What matters most? What would you press? If any answer is slow, or needs you to work out an idea, simplify the idea.
3. Ask of each device: is this what they need *there*?
4. Judge it as a picture, apart from how it works. Put it beside the best product you know. What looks cheaper, and why?
5. Squint at it, or blur the picture. Does the most important thing stand out first? If something less important does, soften it.
6. Zoom in to 200%. Look at spacing, alignment, edges, icons and text. Fix everything that is slightly off.
7. Play with it. Record the most used action and look at it frame by frame. Is anything stiff, abrupt or dead to the touch?
8. Look at each title, large number and block of text. Would a chart, icon or other component say it faster?
9. Write down the three weakest things and fix them. For clutter, remove. For flatness, look again at the lead, the scale, the space, the media, the colour and the motion. Do not reach for a concept. Delight never costs clarity: if an idea makes the page slower to understand, drop it.

Walk through each journey for real, including its blockers and exits, and with data missing. Stop when you would be proud to show it, and people would want to play with it.
