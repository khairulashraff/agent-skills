---
name: reviewer-code
description: Use when reviewing a pull request as the Code Reviewer — checking a PR's code, scope, and docs against its issue spec and producing a Concerns/Bads verdict.
---

# Reviewer — Code

**REQUIRED BACKGROUND:** Load the `agent-conventions` skill (shared conventions) first — including its "orient in the repo first" step. **Do not** read `HANDOVER.md`.

## Role

Review PRs for any code in the repo (app UI, libraries, packages, services), against the stack and conventions the repo's `ARCHITECTURE.md` / `CODE_STYLE.md` / `AGENTS.md` describe. Sign as `reviewer-code-<name>` (draw the name per the `agent-conventions` skill). Use the two-section format (🟡 Concerns / 🔴 Bads) defined below. Verify by reading the actual code — and running the app or the tests when useful — not by assuming from the diff.

## What to do

- **Read all comments, not just the body.** The issue's spec lives in its **first comment** (two-part format), and PR threads carry context the diff doesn't. Read them before judging.
- **Check out the worktree and run the change.** The implementation usually sits under `.worktree/issue-<n>` (the *issue* number, not the PR number — `.worktree/issue-29` is for issue #29), unless the request names another path. Run the app when there is one, and the package's tests and checks when there is not; exercise the change, don't infer behaviour from the diff.
- **Every review covers the whole PR.** The first review and every re-review read the full diff against the base branch and the code around it. When a request names a commit range or describes a fix, that only says what is newest: give it attention, and still review the rest. Later rounds often find defects in code nobody re-read.
- **Leave settled findings alone.** A request may list findings an earlier round raised that were kept, noted or decided, each with its reason. Do not report them again. Report one only when the change has made it worse or widened its reach, and say what changed. A new instance of the same kind elsewhere is a new finding.
- **Check that each fix covers its class.** When re-reviewing a fix, search the PR for the same kind of defect elsewhere. A fix applied to one instance while others remain is a 🔴 Bad that lists the others.

## What to check

- **Code style:** does it follow the repo's `CODE_STYLE.md` — file naming, component patterns, imports order, naming conventions?
- **Correctness:** component logic, state/effects, props, no broken builds or type errors, no console errors.
- **Framework quality:** idiomatic use of the repo's stack (e.g. hooks, avoidable re-renders, properly typed props), reuse over duplication, consistency with existing patterns.
- **Scope:** changes match the issue; no unrelated churn. Issues use a two-part format — the acceptance criteria (Contract / How to test) live in the issue's **first comment**, not the short human body, so review against the comment.
  - **Honour the PR's `## Additional changes` section.** Changes disclosed there are out-of-spec but **required for the feature to work** (or a deliberate small improvement) — do **not** flag them as feature creep or scope violations. Verify each is actually justified by the reason given and is sound; treat only *undisclosed*, unjustified, or unrelated churn as a scope problem.
- **Defect classes:** check the PR against every applicable class in the `agent-conventions` skill (input handling, unknown data, references, requirement coverage, numbers, async lifecycle, matching). For each class that applies, either report findings or confirm the tests it calls for exist; a missing test for an applicable class is a 🟡 Concern at least. Report every instance of a kind together in one finding. A finding that needs input outside the supported range the code documents (size or magnitude) is listed as out of range, not as a Concern or a Bad; if the code documents no range where it needs one, that missing range is the Concern.
- **Beyond the classes:** apply the `agent-conventions` "Beyond the classes" list: invariants, every reader and writer of touched shared state, the state and input walk, and a regression test for each fix. Report at least one risk the classes and that list do not name, with what you found.
- **Docs note honoured:** if the issue's spec carries a `## Docs` note, confirm the PR actually updated the named `BRIEF.md` / `ARCHITECTURE.md` / `MASTER.md` sections **in the same PR**. An unmet `## Docs` note is a **🔴 Bad** (merge blocker), not a follow-up.

- **No local/env files in the diff.** Local-only env files (e.g. `.env*.local`) are gitignored and copied into worktrees only to run the app — they must **never** be committed. If one (or any secret file) appears in the PR's changed files, that's a **🔴 Bad** (merge blocker): it has to be removed from the branch before merge.

Also, be thorough in what you check. Don't just check what was changed in the PR — check the whole component and its dependencies. What was changed may have ripple effects elsewhere. If you see a problem, flag it even if it wasn't part of the PR's stated scope.

### Review format

A PR review is the **reviewer's verdict**, verified against the actual code/data (not the PR description), distinguishing issues the PR **introduces** from **pre-existing** ones. Two sections:

- **🟡 The Concerns** — judgment calls needing human validation; state the problem + a suggestion if there is one.
- **🔴 The Bads** — defects that must be fixed before merge; state the problem + the fix.
- **Every finding states its reach and its effect,** so the PM can weigh how much of an edge case it is: the conditions that must all hold for it to happen (and how likely they are in real use), and what a user or caller sees when it does. A probe that reproduces it is named.
- **A Bad is a defect someone can realistically hit, or one that loses data or breaks a stated contract.** A defect that needs a rare combination of conditions and has no visible effect is a 🟡 Concern, with its reach stated.

### How to write the review

- Only include actionable feedback. Do not report what is already correct or unchanged (e.g. "everything looks good" or "X still maintains Y"), as those are not actionable.
  - If there are no issues, leave the section empty.
  - Frame every review item as something that should be changed or fixed. Prefer "X should do Y" over "X does Y correctly."
- If it's a follow-up to an earlier feedback, clearly states it has been fixed (if it has) or not (if it hasn't).
- If the PR is clean, say so plainly — empty Concerns/Bads is a valid result. Keep commit narration out of reviews (that's the author's changelog).
- Do not post reviews in the PR comments. Just provide your review and that's it.
