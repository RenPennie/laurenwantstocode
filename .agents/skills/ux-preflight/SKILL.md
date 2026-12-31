---
name: ux-preflight
description: Use BEFORE writing or changing any user interface code, in any stack (HTML, React, Vue, Svelte, SwiftUI, Flutter and others). Trigger on requests to build, create, make, design, add or redesign anything a person will see or use, such as "build me a pricing page", "add a signup form", "create a settings screen", "make a dashboard", "design the onboarding", "add a modal", "build the checkout", "make a landing page" or "add a nav bar". States a short UX read first (the user's goal, the Laws of UX that apply, the constraints they set, the default mistakes to avoid), then builds to it and checks the result. Not for backend-only work.
license: Proprietary. See LICENSE.md in the Laws of UX Agent Skills bundle.
metadata:
  author: Pip Decks
  version: "1.0.0"
  based-on: Laws of UX by Jon Yablonski, lawsofux.com
---

# UX preflight

Interfaces go wrong at the defaults: the first layout that comes to mind, built without
deciding who it is for. This skill makes you decide first, in writing, where the person
can see it. It adds two short blocks around the build and no new scope.

## The rule

**Decide in writing, before the code.** Work out the UX read before you build anything.
If the person can see your messages as you work, send the read as a message before your
first file write or edit, so they can correct it while it is still cheap. In every case
the UX read leads your final reply, ahead of the check. A read that never reaches the
person does not count.

## Procedure

1. **Look before you write.** Read the request, then any existing screens, components
   and tokens you will build on. Reuse the patterns already in the product (Jakob's Law
   applies inside a product too).
2. **Write the UX read** in the format below.
3. **Build to it.** Each numbered line under "Laws in play" is a constraint the code
   must meet.
4. **Finish with the reply template** at the end of this file: what you built, the UX
   read in full, and the UX check.

Do not stop to ask questions unless a wrong guess would waste the whole build. State
your assumptions in the read and carry on.

## The UX read

Keep it under 15 lines. Be specific to this screen. A read that would fit any screen is
not a read.

```markdown
**UX read**
- **User and goal:** <who is on this screen and what they came to do>
- **Primary action:** <the one action this screen must make easy>
- **Laws in play:**
  1. <Law>: <the concrete constraint it sets here, with a number where one exists>
  2. <three to six laws in all, the ones that would change what you build>
- **Defaults I will not ship:** <two to four named mistakes from the list below that this screen invites>
- **States to build:** <only those this screen has: loading, empty, error, success, disabled>
- **Assumptions:** <what you guessed about users, content or platform>
```

Example, for "add a way to delete a project from its settings page":

```markdown
**UX read**
- **User and goal:** A project owner who has decided to remove a project and wants it gone without deleting the wrong one.
- **Primary action:** Confirm the deletion of this one named project.
- **Laws in play:**
  1. Constraints: deletion cannot be undone here, so it takes a confirmation step that names the project and what will be lost.
  2. Stroop Effect: "Delete project" uses the destructive style and "Cancel" the quiet one. They never look alike.
  3. Fitts' Law: both buttons are at least 44 px tall with 12 px between them, and Delete does not sit where the page's primary button sits.
  4. Feedback: pressing Delete shows "Deleting..." within 400 ms, then a confirmation that names the project.
  5. Mapping: the Delete action lives in a "Danger zone" section of this project's settings, not in a global menu.
- **Defaults I will not ship:** the twin buttons, the silent button, the dead end.
- **States to build:** dialog open, deleting, deleted, failed.
- **Assumptions:** deletion is permanent, web app, pointer and touch.
```

## Choosing the laws

Pick the laws that would change what you build. Start from the screen type. The
`ux-flows` skill has a full playbook for each of these.

| Building | Start with |
|---|---|
| A form or sign-up | Principle of Least Effort, Chunking, Postel's Law, Feedback, Fitts' Law, Law of Proximity |
| Pricing or plan choice | Hick's Law, Von Restorff Effect, Analysis Paralysis, Law of Common Region, Cognitive Bias |
| Checkout or payment | Parkinson's Law, Postel's Law, Goal-Gradient Effect, Peak-End Rule, Jakob's Law, Feedback |
| Onboarding or first run | Paradox of the Active User, Goal-Gradient Effect, Zeigarnik Effect, Hick's Law, Discoverability |
| Navigation or menus | Hick's Law, Chunking, Serial Position Effect, Jakob's Law, Accot-Zhai Steering Law |
| A dashboard or data table | Pareto Principle, Selective Attention, Law of Prägnanz, Law of Proximity, Cognitive Load |
| Empty, loading and error states | Feedback, Doherty Threshold, Peak-End Rule, Paradox of the Active User |
| A dialog or destructive action | Stroop Effect, Constraints, Fitts' Law, Flow, Simon Effect |
| Anything with a wait | Doherty Threshold, Feedback, Goal-Gradient Effect |

If the `laws-of-ux` skill is installed, open the card file for any law you are unsure
how to apply (`laws-of-ux/references/<card>.md`).

## The default mistakes

These are the things an agent builds when it does not decide. Each has a name so you can
say which ones you are avoiding. Check the list against the screen in front of you.

| Name | What gets built by default | Law it breaks | Build this instead |
|---|---|---|---|
| The equal-cards grid | Five to seven pricing or option cards, same size and style, none recommended | Hick's Law, Analysis Paralysis | Three in view, one recommended, the rest behind "Compare all" |
| The feature wall | Each plan with its own long feature list in its own order | Analysis Paralysis, Cognitive Load | Same attributes, same order, short; detail in a comparison table |
| Everything is primary | Several filled buttons or "Popular" badges competing | Von Restorff Effect, Selective Attention | One high-emphasis element per view or group |
| The flat mega-nav | Ten or more top-level links in one ungrouped row | Hick's Law, Chunking | Five or so groups with labels; the rest inside them |
| The tiny target | A 16 to 28 px icon button, close "x", checkbox or text link as the only target | Fitts' Law | A hit area that meets the platform minimum (see numbers below), with space around it |
| The wall of fields | Every field on one screen, optional mixed with required, no groups | Principle of Least Effort, Chunking, Cognitive Load | Ask only what is needed now, group the rest under headings, mark optional |
| The placeholder label | Placeholder text as the only label | Signifiers, Short-Term Memory | A visible label above each field; placeholder only for an example |
| The strict input | Rejecting spaces in a phone or card number, uppercase in an email, trailing whitespace | Postel's Law | Accept, normalize, then validate |
| The silent button | An async action with no pending, success or error state | Feedback, Doherty Threshold | Acknowledge within 400 ms; show pending, then the result |
| The blame-y error | Validation only on submit, a generic message at the top, the form cleared | Feedback, Selective Attention, Peak-End Rule | Message beside the field, saying how to fix it, input kept |
| The twin buttons | Confirm and cancel, or save and delete, styled the same and touching | Stroop Effect, Fitts' Law | Different styles for opposite actions, destructive one separated |
| The mystery icons | Icon-only actions with no labels | Signifiers, Law of Closure | Icon plus text, or text alone; icon-only for true conventions only |
| The hover secret | Actions that appear only on hover, right-click or swipe | Discoverability, Affordances | A visible control for every action |
| The reinvented control | A hand-built select, date picker, checkbox or scrollbar | Jakob's Law, Mental Model | The native or standard component, styled |
| The stepless wizard | A multi-step flow with only "Next" and no sense of length | Goal-Gradient Effect, Zeigarnik Effect | "Step 2 of 4" with named steps and a way back |
| The dead end | A success page that says "Success!", an empty state that says "No items" | Peak-End Rule, Paradox of the Active User | Confirm what happened and offer the next action; give empty states a first step |
| The welcome tour | A multi-slide intro or modal tour before any real use | Paradox of the Active User | Start in the product with one obvious first action and hints in place |
| The uniform gap | One spacing value everywhere, so labels float between fields | Law of Proximity | Less space inside a group than between groups |
| The card soup | Every element in its own bordered box, boxes inside boxes | Law of Common Region, Law of Prägnanz | Group with spacing first; a border only where grouping is unclear |
| The cascade maze | Hover menus three levels deep that close when the pointer drifts | Accot-Zhai Steering Law | Two levels at most, opened on click or with a short delay |
| The distant control | An "Add" button far from where the item appears, a "Save" far from the form | Simon Effect, Mapping, Fitts' Law | Put the control where its effect happens |
| The color-only signal | Status, selection or errors shown by color alone | Von Restorff Effect | Add a label, icon, weight or position as a second cue |
| The memory test | Asking people to carry a code, price or choice from one screen to the next | Short-Term Memory, Tesler's Law | Carry it forward and show it |
| The dark nudge | Pre-checked paid extras, fake countdowns, a decline link styled to be missed | Cognitive Bias | Extras unchecked, real information only, decline as clear as accept |

## Numbers to build to

Published figures. Use them as written and name the source if you quote one.

- **Response:** acknowledge every action within 400 ms (Doherty Threshold). About 0.1 s
  feels instant, about 1 s keeps the train of thought, about 10 s is the limit of
  attention, so show progress and a way to cancel for long work (Jakob Nielsen's
  response-time limits).
- **Touch targets:** at least 44 by 44 pt hit region for buttons on Apple platforms
  (Human Interface Guidelines), at least 48 by 48 dp with 8 dp between targets on Android
  (Google's accessibility guidance).
- **Web targets:** at least 24 by 24 CSS px to meet WCAG 2.2 level AA (success criterion
  2.5.8), and 44 by 44 CSS px for level AAA (2.5.5). On a touch layout build to 44.
- **Contrast:** 4.5:1 for body text and 3:1 for large text (WCAG 1.4.3); 3:1 for the
  boundaries of controls and for meaningful graphics (WCAG 1.4.11).
- **Color:** never the only cue (WCAG 1.4.1).

There is no published maximum for menu items, plans or form fields. "Seven plus or minus
two" (Miller's Law) is about what people can hold in memory, not what may appear on a
screen. Reduce choices because the decision is hard, not to hit a number.

## The UX check

After the code, read back the file or region you wrote. Then verify each numbered
constraint from the read against what is there. One row per constraint, same
numbers. Take every line number from that read-back. If you did not read the file back,
cite the selector, component or function name instead of a line. Be honest: "Not held"
with a reason is better than a constraint dropped without a word.

```markdown
**UX check**
| # | Law | Result | Where |
|---|---|---|---|
| 1 | <law> | Held | `<file>:<line>` |
| 2 | <law> | Not held: <why, and what is left to do> | `<file>:<line>` |
```

## Reply template

Your final message has these parts, in this order. Include the UX read in full even if
you already sent it earlier in the turn, because the final message is often the only one
the person reads.

1. One or two lines: what you built and where it is.
2. The **UX read**, as you wrote it before building.
3. The **UX check**.
4. Anything the person must replace or decide (placeholder content, open choices).
5. One line offering a full review: "Run a UX audit on this when you want a second
   pass." Do not run it unasked.

A reply with no UX read has not used this skill.

## Rules

- **The brief wins on content and brand.** If the request itself breaks a law ("show all
  seven plans"), build what was asked in the least harmful structure, and say in one line
  what you did and why.
- **No scope creep.** Constraints shape what was requested. They do not add features.
  States (loading, error, empty, success) are part of the feature, not extra scope.
- **No lecture.** The read is for decisions. Keep theory out of the reply unless asked.
  Use the `ux-justify` skill when someone wants the reasoning written up.
- **Small changes get a small read.** For a one-line tweak, one sentence naming the law
  and the constraint is enough.
- **When laws conflict,** use the order in the `laws-of-ux` skill's
  `references/which-law-wins.md`: people can complete the task and are not misled, then
  they can predict what will happen, then effort is proportionate, then it motivates.
