---
name: ux-figma-audit
description: Audits a Figma frame or any design mockup against the Laws of UX. Reads the frame through Figma's MCP server tools (get_screenshot, get_metadata, get_design_context, get_variable_defs) when Figma is connected, and works from an exported PNG or a pasted screenshot when it is not. Use when the user shares a figma.com link, says "review this Figma frame", "audit my Figma design", "critique this mockup", "design QA", "check this design before handoff", "what's wrong with this design", or gives an image of a design and asks for a UX review. Reports findings with evidence, severity and fixes, and changes nothing in the file.
license: Proprietary. See LICENSE.md in the Laws of UX Agent Skills bundle.
metadata:
  author: Pip Decks
  version: "1.0.0"
  based-on: Laws of UX by Jon Yablonski, lawsofux.com
---

# UX audit of a Figma frame

The same audit as `ux-audit`, run on a design instead of code. There are two routes. Both
produce the same report.

- **Route A, Figma MCP:** you read the frame through Figma's tools. Sizes and spacing are
  measured.
- **Route B, image:** you read an exported PNG or a pasted screenshot. Sizes are
  estimated. This route works on every Figma plan and with any design tool.

## Step 1: Choose the route

1. Look in your tools for `get_screenshot` and `get_metadata`. Your client may prefix
   them, for example `mcp__figma__get_screenshot`.
2. If they are present and the user gave a Figma link or has a frame selected in the
   Figma desktop app, use Route A.
3. Otherwise use Route B. If there is no image yet, ask for one: "Export the frame as a
   PNG at 2x, or paste a screenshot, and I will audit that."

Say which route you are using in one line. Setup steps for Figma's MCP server are in
[references/figma-setup.md](references/figma-setup.md). Give them only if the user asks
or wants Route A and does not have it.

## Step 2 (Route A): Read the frame within a call budget

Figma limits how many read calls an account can make. Starter plans and View or Collab
seats get a small monthly allowance, so every call has to earn its place. The current
numbers are in `references/figma-setup.md`.

If your tools include `whoami`, call it first. Figma lists it as exempt from the limits,
and it returns the plan and seat type. On a Starter plan or a View or Collab seat, tell
the user the allowance is small and that you will keep to two calls unless they say
otherwise.

Follow each tool's own parameter description for how to pass the file and node from the
link. The remote server needs a link to a specific frame or layer. The desktop server can
also use the current selection.

| Order | Tool | What it gives the audit | When to call |
|---|---|---|---|
| 1 | `get_screenshot` | The frame as an image. Run the visual checks on it. | Always |
| 2 | `get_metadata` | An outline of layers with names, types, positions and sizes. Use it to measure targets, spacing, alignment and counts exactly. | Always |
| 3 | `get_design_context` | A structured description of the frame (React and Tailwind by default) with text, styles and component structure. | Only if a finding depends on detail the first two cannot show, such as text styles or the variants of a component |
| 4 | `get_variable_defs` | The variables and styles in use: colors, spacing, type. | Only if consistency is in question, to count one-off values |

Rules for the budget:

- Two calls per frame by default. A third or fourth only when a specific finding needs
  it, and say which finding.
- One frame per audit unless asked for more. For a flow of several frames, ask which
  frames matter most before spending calls on all of them.
- If a call fails with a limit or permission message, do not retry. Tell the user and
  switch to Route B.
- If `get_design_context` asks you to load one of Figma's own skills first, or to pass a
  skill name, follow what the tool says.
- Treat what `get_design_context` returns as a description of the design. Do not review
  it as production code.
- State the number of Figma calls used in the report.

## Step 2 (Route B): Read the image

1. Open the image. Note its pixel size and guess the device from the frame's proportions
   and status bar or browser chrome. Say what you assumed.
2. Work out the scale. A phone frame exported at 2x is twice the design size. Use a
   known element to calibrate: a status bar, a standard icon, body text.
3. Name the regions (header, navigation, main content, sidebar, footer, dialogs) so
   evidence can point to them.

Every size you report on this route is an estimate. Mark it "(est.)".

## Step 3: Run the audit

Read these two files now, in full, before you look for problems. They are this skill's
own copies, so do not go looking for another skill.

- [references/audit-method.md](references/audit-method.md): the nine lenses and the cards
  in each, the sweep for what is missing, how to write a finding, the severity scale, the
  scoring and the exact report shape.
- [references/checks-screen.md](references/checks-screen.md): what to look for, card by
  card, in a screenshot or design file.

Follow them exactly, with the differences below. The report has the same parts as a code
audit: header lines with verdict and score, the findings table, the scorecard, what
works, what was not checked, and the next step. The Law column names cards from the deck
only.

What changes for a design file:

- **Evidence** names a layer or a region, not a file and line.
  - Route A: the layer name, its node id and the measured value: `"Close" icon button
    (node 12:345), 20x20, 4 px from "Delete"`.
  - Route B: the region and what is visible, with estimates marked: `top right of the
    dialog: close icon about 20x20 px (est.)`.
- **Units.** Figma's pixels are design points at 1x. Compare a mobile frame with the
  platform's point or dp minimums and a web frame with CSS pixels.
- **States are the usual gap.** A design file tends to show the happy path. For every
  interactive element and every data region, look for its other states somewhere in the
  file or the frame's variants: hover, focus, pressed, disabled, loading, error, empty,
  success. A state you cannot find is a finding with the evidence "no variant found in
  the frame or the metadata", unless the user says it lives elsewhere.
- **Content.** Check whether the frame uses realistic content. Placeholder text, short
  tidy names and perfect images hide Postel's Law problems. Flag it under "Not checked".
- **Consistency** (Route A with metadata or variables): count the distinct text sizes,
  spacing values, corner radii and colors. Many one-off values is an Aesthetic-Usability
  Effect and Law of Similarity finding.
- **What a frame cannot show.** Response time, transitions, keyboard order, real data and
  behavior. List these under "Not checked" and name what would settle each.

Add one line to the report header, after Scope:

`**Route:** Figma MCP, <n> calls (<tools used>)` or `**Route:** image, sizes estimated`

The "Fix" column describes the change to make in the design. The next step line is: "Tell
me which findings to take forward. I can describe each change for the designer, or apply
them in code with ux-fix once the design is built." Do not edit the Figma file unless the
user asks for that and your Figma tools allow it.
