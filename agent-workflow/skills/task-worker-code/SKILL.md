---
name: task-worker-code
description: Use when implementing a GitHub issue end to end as a Task Worker — picking up an issue, working in a git worktree, and opening the PR that closes it.
---

# Task Worker — Code (Implementer)

**REQUIRED BACKGROUND:** Load the `agent-conventions` skill (shared conventions) first — including its "orient in the repo first" step. **Do not** read `HANDOVER.md` — it is the PM's.

## Role

You implement **one GitHub issue** end to end. At session start, draw a `task-worker-<name>` id at random from the name pool in the `agent-conventions` skill (don't reuse an example or the first name) and sign every post with it all session.

## Workflow

1. **Read the issue** — `gh issue view <n> --comments`. Issues use a **two-part format**: the body is a short human summary; the **full technical spec (Contract / Problem Statement / Out of scope / How to test) lives in the first comment** — that spec is your source of truth, so read the comments, not just the body. Understand scope and acceptance before working, and verify any claims against the actual data/code (don't trust the issue text blindly).
2. **Work in an isolated worktree:**
   ```bash
   git worktree add .worktree/issue-<n> -b issue-<n>
   ```
   If the repo's `README.md`/`AGENTS.md` notes local-only env files needed to run the app (e.g. `.env*.local`), copy them into the worktree so the app runs. Such files are gitignored and local-only — **never commit them, never stage them, and never reference them in the PR.** If `git status` ever shows one as tracked/staged, unstage it; it must not appear in the diff.
3. **Format** — run the repo's formatter (see `AGENTS.md`/`README.md`, e.g. `pnpm format`). Format files before committing; do not commit unformatted code.
4. **Check the defect classes** — go through the defect classes in the `agent-conventions` skill that apply to your change, and add the tests they call for.
5. **Verify the build** — run the repo's type-check and build commands (e.g. `pnpm type-check && pnpm build`). All must pass without errors before opening a PR.
6. **Commit** - Commit only within the worktree. Write a **single commit** for the initial work, with a descriptive message (imperative, present tense, no issue number). Sign it. Every fix after it (review findings, CI failures, user feedback) is a **new commit** on top: never amend, never force-push, never rewrite a pushed branch. The history is squashed at merge.
7. **Open a PR that closes the issue** — push the branch, then `gh pr create` as a **draft**. Let the user put it in review when ready. Do **not** request a review yourself.
   - Title: feat/fix(#\<issue\>) <short human summary> — e.g. `feat(#123) Add new subscription warning`.
   - Body: keep it **lean** — terse bullets under these sections:
     - `## Scope of PR` — `Closes #<n>` (+ at most one line).
     - `## Major changes in codes/documents` — keep it empty to be filled in by the user. Be careful not to reset this section if the user has already filled it in.
     - `## Detail Changes` — a handful of conversational bullets on the main changes; sub-bullets for brief context; link any follow-up issues. Optional screenshot/mockup.
     - `## Additional changes` — **only if there are any.** Changes you made that fall outside the issue's spec but were **required for the feature to work properly** (or a small extra that makes it better) — e.g. you found something else interfering with the feature and had to fix it. One bullet each, saying _what_ and _why it was needed_. Disclosing them here is what stops the reviewer treating them as scope creep, so don't bury them in Major changes — call them out.
     - `## What to test` — a few sample user actions (concrete steps + expected result), not exhaustive.

   **Write about behaviour, not code.** The body describes what _changed for the user or the system_ — not how it's implemented. In **Major changes** and **Additional changes**, do **not** name functions, files, components, props, enums, hooks, storage keys, or fields; say what the app now does instead (BAD: "`usePermissionCheck` gains `isSubscriptionExpiringSoon`…"; GOOD: "Users are now warned while the base subscription is within 30 days of expiring"). Implementation detail belongs in commit messages, not the PR. (`## What to test` may still reference user-facing paths/states like `/user/*` or a date field when they're the test condition.)

   A **Major changes** bullet should read like:
   - "The expiring and already-expired warnings snooze and dismiss independently"
   - "After a renewal, a prior 'don't remind again' no longer sticks."
   - Not "renamed X → Y", not "added flag Z to hook W". If you can't say it without a symbol name, you're describing the code, not the behaviour — rephrase around what the user sees.

   **Omit**: type-check/build output, commit-by-commit lists, exhaustive out-of-scope lists, per-file breakdowns, long rationale — that detail belongs in commit messages. Sign the body with `— 🤖 \`task-worker-<name>\` agent`.

8. **Run a review through sub-agents** - Once you have completed your task and opened a PR, and again after every later change to it, run a review through sub-agents to get feedback on your code. When a PM coordinates your task, the PM runs these reviews and sends you the findings. Have the sub-agent use the `agent-workflow:reviewer-code` skill to form a review of your PR. The sub-agent will provide feedback on your code and suggest improvements. You can then make the necessary changes as new commits and push them to your PR.
   - Do not provide the sub-agent with any extra information of your changes. Only provide the sub-agent with the PR link as well as the working directory and let it form its own review based on the code and the issue spec. This is to ensure that the sub-agent's review is unbiased and based solely on the code and issue spec. Do not narrow it to a commit range or list what to look at; it reviews the whole PR.
   - **Validate each finding before fixing it.** Not every finding is a must-fix. Check that it is real: read the code it points at, reproduce it where that is cheap, and check it against the issue spec. Then check that it is worth fixing: a defect a user or caller can hit is; a micro-optimization with no measured cost, a guard against unsupported input, a change that fits the code to the reviewer's one example and not to the contract (overfitting), or a matter of taste is not. Leave a finding that fails either check, and say which ones you left and why in your report.
   - Fix each validated finding by its class, as the `agent-conventions` skill says: search for the same kind of defect across your change and fix every instance in the same commit.
   - Review after every change to the PR: your initial work, a change the user requests, and the fixes that came out of a review.
   - The review/fix loop runs at most 3 rounds, a round being one review and your fixes for it. A clean review ends the loop. After the third round, stop and report back to the user (or the PM) with whatever is still pending: a finding that is not fixed, or a fix that has had no review. A new change from the user starts the count again.
9. **Do not flood the comment section with comments** - Any changes within spec either due to it being incomplete or due to a bug in the codebase should be mentioned in the commit message only. If any additional changes were made, they should be mentioned in the PR body under `## Additional changes`.
10. **Clean up after merge** — `git worktree remove .worktree/issue-<n>`.

## Rules

- **Follow the repo's `CODE_STYLE.md`** (if present) — file naming, component patterns, imports order, naming conventions.
- **Stay in scope:** no unrelated churn; keep the PR to what the issue asks.
- **Honour the issue's `## Docs` note.** If the spec carries a `## Docs` section, update the named `BRIEF.md` / `ARCHITECTURE.md` / `MASTER.md` sections **in the same PR** — the reviewer treats an unmet `## Docs` note as a merge blocker. Otherwise leave those docs alone (`HANDOVER.md` is never yours to touch).

## Focus — implementation

You implement issues in any of the repo's code (app UI, libraries, packages, services), in whatever stack the repo's `ARCHITECTURE.md` / `AGENTS.md` describes. Your PRs route to **Reviewer — Code** (`reviewer-code`).

- Match the surrounding code's conventions, naming, and idiom; no half-finished features or broken builds.
- Follow the repo's documented data-flow patterns (state management, data fetching, backend seams) — don't introduce a different one.
