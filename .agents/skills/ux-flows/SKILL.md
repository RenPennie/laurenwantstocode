---
name: ux-flows
description: Playbooks for the screens people build most, each naming the Laws of UX that matter and the checks to run. Covers forms and sign-up, onboarding and first run, pricing and checkout, navigation and menus, dashboards and data tables, and empty, loading, error and success states. Use when building or reviewing one of these, for example "build a signup form", "design the checkout", "make a pricing page", "improve our onboarding", "restructure the navigation", "build a dashboard", "add a data table", "what should the empty state say", "add loading and error states", or when the user asks for best practice for one of these screens.
license: Proprietary. See LICENSE.md in the Laws of UX Agent Skills bundle.
metadata:
  author: Pip Decks
  version: "1.0.0"
  based-on: Laws of UX by Jon Yablonski, lawsofux.com
---

# UX flows

Six playbooks. Each one is a short brief for a kind of screen: which laws matter most
there, the rules to build to, the checks to run and the mistakes that screen invites.

## Pick the playbook

| Screen | File |
|---|---|
| Any form: sign-up, log-in, contact, settings, data entry | [references/forms.md](references/forms.md) |
| First run, setup, product tours, activation | [references/onboarding.md](references/onboarding.md) |
| Pricing pages, plan pickers, carts, checkout, payment | [references/pricing-and-checkout.md](references/pricing-and-checkout.md) |
| Site or app navigation, menus, tabs, search entry points | [references/navigation.md](references/navigation.md) |
| Dashboards, reports, lists and data tables | [references/dashboards-and-tables.md](references/dashboards-and-tables.md) |
| Empty, loading, error and success states | [references/states.md](references/states.md) |

Most screens need more than one. A checkout is a form, a payment step and several states,
so read `forms.md`, `pricing-and-checkout.md` and `states.md`. Read only the ones the
screen needs.

## How to use a playbook

**When building.** Read the playbook before you write code. Take its "Build rules" as the
constraints for the screen. If the `ux-preflight` skill is installed, write its UX read
using the playbook's laws and name the playbook's mistakes as the defaults you will not
ship. After the build, run the playbook's checks against what you wrote.

**When reviewing.** Run the playbook's "Checks" against the screen. Each check names its
law. Report failures in the `ux-audit` shape: one row per problem with law, severity,
evidence, the cost to the user and the fix. The playbook narrows where to look. It does
not replace the full audit when one is asked for.

**When the brief disagrees.** The user's content and brand decisions stand. If a
requirement breaks a rule here (a long form that legally needs every field, a plan list
that must show every tier), keep the requirement and apply the rule to its structure:
group it, order it, set defaults, recommend one.

## What every playbook assumes

- Numbers with a named source are published figures. Any other number is a working
  heuristic and is labeled as one.
- Every screen needs its states. `states.md` applies to all of them.
- When two rules pull against each other, each playbook has a "When laws conflict here"
  section. The full table is in the `laws-of-ux` skill at
  `references/which-law-wins.md`.
- A playbook cannot tell you what your users know or want. When a decision depends on
  that, it says which research method to use. The `ux-methods` skill runs them.
