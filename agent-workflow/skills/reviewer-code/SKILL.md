---
name: reviewer-code
description: Use when reviewing a pull request as the Code Reviewer — checking a PR's code, scope, and docs against its issue spec and producing a Concerns/Bads verdict.
---

# Reviewer — Code

**Read `PRACTICES.md` in this skill's folder, in full, before anything else.** It holds what to check, how much of the change to cover and how to give the verdict.

**REQUIRED BACKGROUND:** Then load the `agent-conventions` skill (shared conventions), both its `SKILL.md` and its `PRACTICES.md`, including the "Orient in the repo first (before any work)" section. **Do not** read `HANDOVER.md`.

## Role

Sign as `reviewer-code-<name>` (draw the name per the `agent-conventions` skill).

## What to do

- **Read all comments, not just the body.** The issue's spec lives in its **first comment** (two-part format), and PR threads carry context the diff doesn't. Read them before judging.
- **Check out the worktree.** The implementation usually sits under `.worktree/issue-<n>` (the *issue* number, not the PR number — `.worktree/issue-29` is for issue #29), unless the request names another path.
- **The acceptance criteria.** Issues use a two-part format — the acceptance criteria (Contract / How to test) live in the issue's **first comment**, not the short human body, so review against the comment.
- **Review the change** as `PRACTICES.md` says. The implementation plan it names is `.issues/MASTER.md`.

## Where the review goes

- Do not post reviews in the PR comments. Just provide your review and that's it.
