# Implementing an issue

How to implement one issue well: its scope, the repository's style and docs, what must pass, and how to write about the change.

## Scope

- Understand scope and acceptance before working, and verify any claims against the actual data/code (don't trust the issue text blindly).
- **Stay in scope:** no unrelated churn; keep the PR to what the issue asks.
- **Disclose what falls outside the spec.** Describe a change you made outside the issue's spec that was **required for the feature to work properly** (or a small extra that makes it better) — e.g. you found something else interfering with the feature and had to fix it. One bullet each under **Additional changes** in the description of the change, saying _what_ and _why it was needed_. Disclosing it there is what stops the reviewer treating it as scope creep, so don't bury it in **Major changes** — call it out.

## The repository's style and docs

- **Follow the repo's `CODE_STYLE.md`** (if present) — file naming, component patterns, imports order, naming conventions.
- **Honour the issue's `## Docs` note.** If the spec carries a `## Docs` section, update the named `BRIEF.md` / `ARCHITECTURE.md` / implementation plan sections **in the same PR** — the reviewer treats an unmet `## Docs` note as a merge blocker. Otherwise leave those docs alone.
- **Local env files.** Local-only env files (e.g. `.env*.local`) are gitignored and local-only — **never commit them, never stage them, and never reference them in the PR.** If `git status` ever shows one as tracked/staged, unstage it; it must not appear in the diff.

## What must pass

- **Format** — run the repo's formatter (see `AGENTS.md`/`README.md`, e.g. `pnpm format`). Format files before committing; do not commit unformatted code.
- **Check the defect classes** — go through the defect classes in the shared conventions that apply to your change, and add the tests they call for.
- **Verify the build** — run the repo's type-check and build commands (e.g. `pnpm type-check && pnpm build`). All must pass without errors before opening a PR.

## Focus — implementation

You implement issues in any of the repo's code (app UI, libraries, packages, services), in whatever stack the repo's `ARCHITECTURE.md` / `AGENTS.md` describes.

- Match the surrounding code's conventions, naming, and idiom; no half-finished features or broken builds.
- Follow the repo's documented data-flow patterns (state management, data fetching, backend seams) — don't introduce a different one.
- Fix each finding by its class, as the shared conventions say: search for the same kind of defect across your change and fix every instance in the same commit.

## Writing about a change

**Write about behaviour, not code.** A description of a change says what _changed for the user or the system_ — not how it's implemented. In the **Major changes** and **Additional changes** parts of that description, do **not** name functions, files, components, props, enums, hooks, storage keys, or fields; say what the app now does instead (BAD: "`usePermissionCheck` gains `isSubscriptionExpiringSoon`…"; GOOD: "Users are now warned while the base subscription is within 30 days of expiring"). Implementation detail belongs in commit messages, not the PR. (`## What to test` may still reference user-facing paths/states like `/user/*` or a date field when they're the test condition.)

A **Major changes** bullet should read like:
- "The expiring and already-expired warnings snooze and dismiss independently"
- "After a renewal, a prior 'don't remind again' no longer sticks."
- Not "renamed X → Y", not "added flag Z to hook W". If you can't say it without a symbol name, you're describing the code, not the behaviour — rephrase around what the user sees.

**Omit** from that description: type-check/build output, commit-by-commit lists, exhaustive out-of-scope lists, per-file breakdowns, long rationale — that detail belongs in commit messages.
