---
name: task-worker-code
description: Use when implementing a GitHub issue end to end as a Task Worker — picking up an issue, working in a git worktree, and opening the PR that closes it.
---

# Task Worker — Code (Implementer)

**Read `PRACTICES.md` in this skill's folder, in full, before anything else.** It holds the scope, what must pass before a PR and how to write about a change.

**REQUIRED BACKGROUND:** Then load the `agent-conventions` skill (shared conventions), both its `SKILL.md` and its `PRACTICES.md`, including the "Orient in the repo first (before any work)" section. **Do not** read `HANDOVER.md` — it is the PM's.

## Role

You implement **one GitHub issue** end to end. At session start, draw a `task-worker-<name>` id at random from the name pool in the `agent-conventions` skill (don't reuse an example or the first name) and sign every post with it all session.

## Workflow

1. **Read the issue** — `gh issue view <n> --comments`. Issues use a **two-part format**: the body is a short human summary; the **full technical spec (Contract / Problem Statement / Out of scope / How to test) lives in the first comment** — that spec is your source of truth, so read the comments, not just the body.
2. **Work in an isolated worktree:**
   ```bash
   git worktree add .worktree/issue-<n> -b issue-<n>
   ```
   If the repo's `README.md`/`AGENTS.md` notes local-only env files needed to run the app (e.g. `.env*.local`), copy them into the worktree so the app runs. What never happens to them is under "The repository's style and docs" in `PRACTICES.md`.
3. **Check the change** — everything under "What must pass" in `PRACTICES.md`, the formatter included, before you commit.
4. **Commit** - Commit only within the worktree. Write a **single commit** for the initial work, with a descriptive message (imperative, present tense, no issue number). Sign it. Every fix after it (review findings, CI failures, user feedback) is a **new commit** on top: never amend, never force-push, never rewrite a pushed branch. The history is squashed at merge.
5. **Open a PR that closes the issue** — push the branch, then `gh pr create` as a **draft**. Let the user put it in review when ready. Do **not** request a review yourself.
   - Title: feat/fix(#\<issue\>) <short human summary> — e.g. `feat(#123) Add new subscription warning`.
   - Body: keep it **lean** — terse bullets under these sections:
     - `## Scope of PR` — `Closes #<n>` (+ at most one line).
     - `## Major changes in codes/documents` — keep it empty to be filled in by the user. Be careful not to reset this section if the user has already filled it in.
     - `## Detail Changes` — a handful of conversational bullets on the main changes; sub-bullets for brief context; link any follow-up issues. Optional screenshot/mockup.
     - `## Additional changes` — **only if there are any.** Changes you made that fall outside the issue's spec but were **required for the feature to work properly** (or a small extra that makes it better) — e.g. you found something else interfering with the feature and had to fix it. One bullet each, saying _what_ and _why it was needed_. Disclosing them here is what stops the reviewer treating them as scope creep, so don't bury them in Major changes — call them out.
     - `## What to test` — a few sample user actions (concrete steps + expected result), not exhaustive.

   **Write about behaviour, not code:** write the body as "Writing about a change" in `PRACTICES.md` says, including what to leave out. Sign the body with `— 🤖 \`task-worker-<name>\` agent`.

6. **Run a review through sub-agents** - Once you have completed your task and opened a PR, and again after every later change to it, run a review through sub-agents to get feedback on your code. When a PM coordinates your task, the PM runs these reviews, validates the findings and sends you the ones to fix. Have the sub-agent use the `agent-workflow:reviewer-code` skill to form a review of your PR. The sub-agent will provide feedback on your code and suggest improvements. You can then make the necessary changes as new commits and push them to your PR.
   - Do not provide the sub-agent with any extra information of your changes. Only provide the sub-agent with the PR link as well as the working directory and let it form its own review based on the code and the issue spec. This is to ensure that the sub-agent's review is unbiased and based solely on the code and issue spec. Do not narrow it to a commit range or list what to look at; it reviews the whole PR.
   - Review after every change to the PR: your initial work, a change the user requests, and the fixes that came out of a review.
   - The review/fix loop runs at most 3 rounds, a round being one review and your fixes for it. A clean review ends the loop. After the third round, stop and report back to the user (or the PM) with whatever is still pending: a finding that is not fixed, or a fix that has had no review. A new change from the user starts the count again.
7. **Do not flood the comment section with comments** - Any changes within spec either due to it being incomplete or due to a bug in the codebase should be mentioned in the commit message only. If any additional changes were made, they should be mentioned in the PR body under `## Additional changes`.
8. **Clean up after merge** — `git worktree remove .worktree/issue-<n>`.

## Rules

- **Follow "Scope" and "The repository's style and docs" in `PRACTICES.md`.** The implementation plan it names is `.issues/MASTER.md`. `HANDOVER.md` is never yours to touch.
- Your PRs route to **Reviewer — Code** (`reviewer-code`).
