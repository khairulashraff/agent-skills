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
