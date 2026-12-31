---
name: laws-of-ux
description: Reference for the 54 cards of the Laws of UX deck by Jon Yablonski. Load this BEFORE answering any question that names a UX law or asks which law applies, even when you think you know the answer, because the card files hold the checked numbers with their sources, the caveats and the rules for which law wins. Use when the user mentions "Laws of UX", "UX laws" or a law by name (Fitts' Law, Hick's Law, Jakob's Law, Miller's Law, Doherty Threshold, Gestalt, Von Restorff, Peak-End Rule and others), or asks "which UX law applies", "does this law mean", "how big should a button be", "how many options is too many", "these laws conflict", "which law wins" or "what is the psychology behind this design", or holds a card from the deck. Also the index the other skills in this bundle read when a law is in play.
license: Proprietary. See LICENSE.md in the Laws of UX Agent Skills bundle.
metadata:
  author: Pip Decks
  version: "1.0.0"
  based-on: Laws of UX by Jon Yablonski, lawsofux.com
---

# Laws of UX

The Laws of UX deck has 54 cards in four categories. This skill is the index. Each card
has its own file in `references/`. Open a card's file only when that card is in play.

## Route the request first

| The user wants to | Use |
|---|---|
| Build or change an interface | `ux-preflight` |
| Review code, a running page or a screenshot | `ux-audit` |
| Review a Figma frame | `ux-figma-audit` |
| Apply findings from an audit | `ux-fix` |
| Explain or defend a design decision | `ux-justify` |
| Build a common screen (form, checkout, onboarding, navigation, dashboard, states) | `ux-flows` |
| Plan or synthesize research (the nine UX Method cards) | `ux-methods` |
| Understand a law, pick the laws for a problem, or settle a conflict | This skill |

## How to answer a question about a law

1. Find the card in the index below and open its file.
2. Answer from the file, in plain words, in terms of the user's own screen or problem. A
   definition alone is not an answer: say what the law asks them to do.
3. If two laws pull against each other, open
   [references/which-law-wins.md](references/which-law-wins.md) and state which wins and
   why.
4. Name at most four or five laws for one problem. A list of every law that could apply
   helps nobody choose.
5. Stay inside the deck. If a question is about something the 54 cards do not cover, say
   so instead of stretching a law to fit.

Every law card file has the same sections: In one line, What it asks of an interface,
When it applies, Detect a violation (in code, and in a screenshot or design file),
Example, When laws conflict, and Origin with a citation line.

Numbers in the card files come from the source named beside them. Where no source is
named, the number is a working heuristic. Say which is which when you quote one.

## How the deck fits together

The deck's own advice is to connect cards across categories. Start from a UX Theory
card, then follow its related cards to the psychology behind it, the interaction
principle that applies it, and the method that tests it. The deck's example chain is
Peak-End Rule, then Cognitive Bias, then Conceptual Model, then Journey Mapping.

- **UX Theory (29):** laws and effects that predict how people respond to a design.
- **Psychology Concept (9):** how attention, memory and decision-making work.
- **Interaction Principle (7):** Don Norman's principles for making a product
  understandable.
- **UX Method (9):** research methods for finding out what is true for your users.

Each card file lists its related cards from the deck. Follow them when the user wants to
go deeper, and offer the method card when a question can only be settled by evidence.

## Find a card by situation

| Situation | Cards to open |
|---|---|
| Too many options, people cannot decide | Hick's Law, Analysis Paralysis, Von Restorff Effect |
| The screen feels overwhelming | Cognitive Load, Chunking, Occam's Razor, Law of Proximity |
| People must remember something | Short-Term Memory, Miller's Law, Chunking |
| Buttons or links are hard to hit | Fitts' Law, Accot-Zhai Steering Law |
| People do not notice the important thing | Selective Attention, Von Restorff Effect, Serial Position Effect |
| People do not know what is clickable or what an icon means | Affordances, Signifiers, Discoverability |
| Nothing seems to happen after a click | Feedback, Doherty Threshold |
| It works differently from what people expect | Jakob's Law, Mental Model, Conceptual Model, Cognitive Dissonance |
| Layout does not show what belongs together | Law of Proximity, Law of Common Region, Law of Similarity, Law of Uniform Connectedness, Law of Continuity |
| A form rejects reasonable input | Postel's Law, Constraints, Tesler's Law |
| A form or task takes too long | Principle of Least Effort, Parkinson's Law, Tesler's Law |
| People drop out of a multi-step flow | Goal-Gradient Effect, Zeigarnik Effect, Flow |
| The ending or the error moments are poor | Peak-End Rule, Feedback |
| Controls sit far from what they affect | Mapping, Simon Effect |
| A control's look contradicts what it does | Stroop Effect, Affordances |
| Nobody reads the onboarding | Paradox of the Active User, Discoverability |
| It looks good but tests badly, or the reverse | Aesthetic-Usability Effect |
| A design is steering people, or chasing a metric | Cognitive Bias, Campbell's Law |
| Deciding what to fix or build first | Pareto Principle |
| We do not know what users think or do | The nine UX Method cards, through `ux-methods` |

## All 54 cards

<!-- index:start -->
### UX Theory (29)

| Card | Open it when | File |
|---|---|---|
| Aesthetic-Usability Effect | Judging how much visual polish matters, or whether a good-looking design is hiding problems | `references/aesthetic-usability-effect.md` |
| Doherty Threshold | Anything takes time: a click, a save, a search, a page load | `references/doherty-threshold.md` |
| Fitts' Law | Sizing, spacing or placing anything people click or tap | `references/fitts-law.md` |
| Goal-Gradient Effect | A task has several steps and people may drop out before the end | `references/goal-gradient-effect.md` |
| Hick's Law | People have to choose between options: plans, menu items, buttons, settings | `references/hicks-law.md` |
| Jakob's Law | Tempted to invent a new pattern for something people already know how to use | `references/jakobs-law.md` |
| Law of Common Region | Elements need to read as one group, or a boundary is grouping things that do not belong together | `references/law-of-common-region.md` |
| Law of Proximity | Deciding spacing: what sits close to what | `references/law-of-proximity.md` |
| Law of Prägnanz | A layout, icon or chart is visually complex and people have to work to read its shape | `references/law-of-pragnanz.md` |
| Law of Similarity | Styling elements that do the same job, or different jobs | `references/law-of-similarity.md` |
| Law of Uniform Connectedness | Showing that items form a sequence, a set or a pair | `references/law-of-uniform-connectedness.md` |
| Miller's Law | Someone quotes "seven plus or minus two", or people must hold items in their head | `references/millers-law.md` |
| Occam's Razor | Choosing between a simpler and a more elaborate solution, or deciding what to cut | `references/occams-razor.md` |
| Pareto Principle | Deciding what to prioritize: which features, which fixes, which screen real estate | `references/pareto-principle.md` |
| Parkinson's Law | A task takes people longer than it should, or longer than they expected | `references/parkinsons-law.md` |
| Postel's Law | Accepting anything people type, paste, upload or do | `references/postels-law.md` |
| Peak-End Rule | Designing the high point, the low point or the last moment of a journey | `references/peak-end-rule.md` |
| Serial Position Effect | Ordering items in a list, menu, navigation bar or sequence | `references/serial-position-effect.md` |
| Tesler's Law | Deciding whether the system or the person should handle a hard part of the task | `references/teslers-law.md` |
| Von Restorff Effect | Something needs to stand out: the primary action, a recommended plan, a warning | `references/von-restorff-effect.md` |
| Zeigarnik Effect | People start something and need a reason, or a reminder, to come back and finish | `references/zeigarnik-effect.md` |
| Campbell's Law | A metric is driving the design, or a number is being used to judge whether a design worked | `references/campbells-law.md` |
| Stroop Effect | A control's color, icon, label or position says one thing and its function says another | `references/stroop-effect.md` |
| Simon Effect | Deciding where a control goes relative to the thing it changes or the direction it implies | `references/simon-effect.md` |
| Accot-Zhai Steering Law | People must move a pointer or finger along a path: nested menus, sliders, drag operations | `references/accot-zhai-steering-law.md` |
| Law of Closure | Using partial shapes: simplified icons, cut-off cards, truncated content | `references/law-of-closure.md` |
| Law of Continuity | Aligning elements, or deciding where one section ends and the next begins | `references/law-of-continuity.md` |
| Paradox of the Active User | Writing onboarding, instructions, tours, tooltips or documentation | `references/paradox-of-the-active-user.md` |
| The Principle of Least Effort | Deciding how much to ask of people: fields, steps, reading, clicks | `references/principle-of-least-effort.md` |

### Psychology Concept (9)

| Card | Open it when | File |
|---|---|---|
| Cognitive Load | A screen asks people to read, compare, remember or decide too much at once | `references/cognitive-load.md` |
| Cognitive Bias | A design leans on a mental shortcut to steer a decision, or a team is judging its own work | `references/cognitive-bias.md` |
| Cognitive Dissonance | Something looks like it will work one way and then does something else | `references/cognitive-dissonance.md` |
| Mental Model | You are deciding how something should work and people already have an expectation from elsewhere | `references/mental-model.md` |
| Chunking | Long content, long numbers or long lists need to be scanned or remembered | `references/chunking.md` |
| Selective Attention | Important content is being missed, or several things compete for the eye | `references/selective-attention.md` |
| Analysis Paralysis | People face many similar options and stall, or have to compare things that are hard to compare | `references/analysis-paralysis.md` |
| Flow | A task people repeat or concentrate on keeps getting interrupted | `references/flow.md` |
| Short-Term Memory | People have to remember something from one place to use it in another | `references/short-term-memory.md` |

### Interaction Principle (7)

| Card | Open it when | File |
|---|---|---|
| Discoverability | A feature exists but people cannot tell it is there, or the primary action is hard to spot | `references/discoverability.md` |
| Affordances | An element can be used in a way its appearance does not suggest, or looks usable and is not | `references/affordances.md` |
| Signifiers | People cannot tell where to click, what an icon means, or that more content exists | `references/signifiers.md` |
| Feedback | Something happens (or fails) and the interface does not say so | `references/feedback.md` |
| Mapping | It is unclear which control affects which thing, or a control moves the opposite way to its effect | `references/mapping.md` |
| Constraints | People can enter or do something invalid and only find out afterwards | `references/constraints.md` |
| Conceptual Model | People misunderstand what the product is, where their data lives, or what an action will do | `references/conceptual-model.md` |

### UX Method (9)

| Card | Open it when | File |
|---|---|---|
| Card Sorting | Navigation, categories or labels need to match how users group things | `references/card-sorting.md` |
| Design Principles | A team keeps re-arguing the same design decisions and needs agreed rules | `references/design-principles.md` |
| Journey Mapping | You need to see a whole experience across steps and find where it goes wrong | `references/journey-mapping.md` |
| User Personas | The team needs a shared picture of who it is designing for | `references/user-personas.md` |
| Usability Test | You need to know whether real people can use a design, not whether it follows the rules | `references/usability-test.md` |
| User Interview | You need to understand people's goals, context and reasons, not only their clicks | `references/user-interview.md` |
| Affinity Mapping | You have a pile of research notes and need themes and actions out of it | `references/affinity-mapping.md` |
| UX Survey | You need answers from many users about their experience | `references/ux-survey.md` |
| Contextual Inquiry | You need to see how people work in practice, in the place where they do it | `references/contextual-inquiry.md` |
<!-- index:end -->

## Credit

Based on Laws of UX by Jon Yablonski, lawsofux.com. Published by Pip Decks. The card
files are written for agents in new words. They do not reproduce the cards. Use them
alongside the deck.
