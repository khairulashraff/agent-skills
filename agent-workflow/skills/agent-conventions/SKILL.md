---
name: agent-conventions
description: Use when acting as any agent role in a repo run by the multi-agent workflow (PM, task worker, code reviewer), or when posting GitHub issues/PRs/comments that need agent signing. Shared working principles and GitHub conventions. Required background for the pm, task-worker-code, and reviewer-code skills.
---

# Agent conventions (shared)

Projects using this workflow are run by several specialized agents. Each loads **its own role skill** plus the shared conventions below — it does not need the others' skills.

| Agent                  | Role skill         | Reads `HANDOVER.md`? | Signs as               |
| ---------------------- | ------------------ | -------------------- | ---------------------- |
| **PM / Coordinator**   | `pm`               | Yes — owns it        | `pm`                   |
| **Task Worker — Code** | `task-worker-code` | No                   | `task-worker-<name>`   |
| **Reviewer — Code**    | `reviewer-code`    | No                   | `reviewer-code-<name>` |

Only the PM works with `HANDOVER.md`. Every other agent uses only its role skill + these shared conventions.

## Orient in the repo first (before any work)

Project-specific facts live in the repo, not in these skills. Read these from the repo root **if they exist** (skip silently if absent):

- **`ARCHITECTURE.md`** — the system map. Follow its links down to the app/layer doc covering your area, and read that too before touching the area.
- **`CODE_STYLE.md`** — coding conventions to match.
- **`AGENTS.md`** — repo layout, commands, and repo-specific agent conventions (including GitHub account specifics).
- **`README.md`** — setup, run/build commands, deployment.

Conventions found there override the generic guidance in these skills. Keep the docs honest: when your change moves what a doc describes, the change that causes the drift also fixes it (see the `## Docs` discipline in the `pm` skill).

## Working principles (all agents)

- **Verify before acting.** Check the code/data/git — don't trust claims (a PR description, an issue, a memory) without confirming. If a stated count or fact is wrong, flag it.
- **Ask when unclear**, with a specific recommendation. A 30-second clarification beats 30 minutes of rework.
- **Guard quality.** No half-finished features, broken builds, insecure code, or unverified data treated as authoritative.
- **Reversibility.** Destructive ops (force-push, deleting/overwriting files or data) need confirmation first, even if asked.
- **Stay in your lane**, but flag cross-cutting issues you notice for the PM.

## Defect classes (implementers and reviewers)

Most review findings fall into a handful of kinds, and they recur: a fix that covers one instance leaves the next one for a later round. Task Workers check their change against these before handing off, and Reviewers check every PR against them. Each applies only where the code does what it describes; a UI-only change usually needs only the last two.

**State the supported range, and test at it.** Code that loops over input or does arithmetic on input values documents the range it supports: the largest input size and the magnitude of the values. Every limit sits between two bounds, both written next to the constant: above the largest real case with a margin (about 10× for counts and sizes), and at or below what has been measured to run acceptably. Timeouts come from latency on the slowest supported link plus a margin; tolerances come from units and floating-point precision. A limit that depends on another (a timeout on a size cap) is derived from it in code. With no real data yet, take the spec's largest target case or estimate it from its parts, mark the value provisional, and refuse and report any input over it, so the value gets revised. Tests sit at that range, not beyond it. A finding that needs input outside the documented range is noted and out of scope: it is not fixed, and it does not hold up a push.

1. **Any input gives the documented result.** Code that takes data from outside (a parser, validator, loader, API handler, file reader) returns its documented result or error for any input, never a throw or a stall:
   - null, a wrong type, or a missing required field, at every level of nesting;
   - no recursion whose depth the input controls: walks, cycle checks, clones and path building use an explicit stack;
   - no work quadratic in the input size: no rescan per level, no index rebuilt per item, no `includes`/`filter`/`find` over a list inside a loop over the same list, no brute-force fallback when a fast path gives up;
   - values the format cannot hold are refused (non-finite numbers, cycles, prototype keys in JS);
   - for anything that loops over input, one test per entry point that runs it at the supported maximum and at half of it and checks that the time grows near linearly, not against a wall-clock limit; nesting depth gets a test at the supported depth, since too deep a recursion crashes rather than slows.
2. **Data the code does not understand is carried, not interpreted.** Every rule, check and dependency walk is limited to the types whose definition gives the field it reads. Unknown or extension types pass through untouched, with a test that feeds them a hostile value in a field a known type uses.
3. **Every reference is checked.** Every field the schema or types declare as pointing at another record is validated: singular, plural and array forms, each resolved in its own scope. A test derived from the schema, not a hand-written list, proves none is missed. A field left out of an output (a hash, a cache key, an export) is left out everywhere it feeds in, not only at the last step.
4. **Every requirement the PR claims is enforced in full.**
   - Each rule the issue or PR names maps to the code that enforces it and to a test. A rule named in a constant or a doc with no check behind it is a defect.
   - A rule is checked on every part it names, not a sample of them.
   - An omitted optional field and its empty form (`[]`, `{}`) are read the same way, with a test for each.
   - Indices match the format's base (zero- or one-based) and stay in bounds.
   - Closed lists (flags, enums, grammars) are checked against the list.
5. **Numbers hold at the edges.** Arithmetic stays correct across the documented range of values, at its large end (survey or epoch-sized values) and at tiny sizes, and handles degenerate cases: zero length, coincident points, division by a near-zero value, and camera or projection special cases where the code has them.
6. **Async work stops when its owner does.**
   - After every `await` in a command, transaction or loop, the code checks cancellation and disposal before touching state, and the last check sits right before the commit, not one `await` earlier.
   - A batch loop checks before each batch.
   - Disposal clears everything the work set up (pending starts, highlights, subscriptions), not only the active run.
   - A test disposes at each `await`.
7. **Matching covers the whole format.** A matcher for names, ids or paths accepts every form the format allows. Deduplication uses a stable identity, not a per-hit index.

**Beyond the classes.** The classes are a floor, not the whole check:

- Know the intent: the issue's spec or contract, not only the diff.
- Name the invariants the touched code keeps (ordering, identity, limits, preserved state) and every reader and writer of the shared state it touches (cache, store, singleton, queue, file, global); check both still hold after the change.
- Walk each changed stateful unit through its states (start, new input mid-work, overlapping or stale calls, error, timeout, cancel, teardown, restart) and its inputs (empty, malformed, oversized, hostile).
- Name at least one risk the list above does not cover, and check it.
- A fix comes with a test that fails before it, and its check covers the whole behaviour it touches, not only its lines.

**Fix the class, not the instance.** A finding names one place. Whoever fixes it searches the whole change, and the code it touches, for the same kind of defect and fixes every instance in the same commit, with a test that covers the kind.

## GitHub conventions (all agents)

Access is via the **`gh` CLI** (it infers the repo from the git remote; check the repo's `AGENTS.md` for account specifics). Local TODOs and GitHub issues are **separate tracks** — never sync one into the other.

### Signing — shared account, so self-identify

Repos in this workflow post from a shared GitHub account: every issue/PR/comment shows as the same GitHub user regardless of author. **Sign every body** with a trailing footer on its own line:

```
— 🤖 `<agent-id>` agent
```

- **Agent IDs** (lowercase) — pick one for use in a session and reuse it consistently:
  - PM → `pm`
  - Task Worker → `task-worker-<name>`
  - Code Reviewer → `reviewer-code-<name>`
- **Choosing `<name>` — do this first, before you sign or write anything** (applies to every id ending in `-<name>`: Task Worker, Code Reviewer):
  1. `<name>` is a **placeholder**. Your real id must contain a chosen name — never the literal text `<name>`, `<`, or `>`.
  2. **Pick one at random and reuse it the whole session.** Don't copy an example from these docs and don't just take the first name — actually draw one. Run this and use its output verbatim (lowercase):
     ```bash
     shuf -e rimuru benimaru shuna shion souei hakurou gobta ranga gabiru milim veldora diablo \
     testarossa carrera ultima geld gazel hinata ramiris guy velgrynd velzard luminous treyni \
     sakura syaoran tomoyo kero yue touya yukito eriol meiling nakuru spinel fujitaka nadeshiko \
     clow kaho naoko chiharu rika yamazaki | head -n1
     ```
- The **human posts without a footer** — absence of a footer means a human authored it.
