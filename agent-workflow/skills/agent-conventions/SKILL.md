---
name: agent-conventions
description: Use when acting as any agent role in a repo run by the multi-agent workflow (PM, task worker, code reviewer), or when posting GitHub issues/PRs/comments that need agent signing. Shared working principles and GitHub conventions. Required background for the pm, task-worker-code, and reviewer-code skills.
---

# Agent conventions (shared)

**Read `PRACTICES.md` in this skill's folder, in full, before anything else.** It holds how to orient in a repo, the working principles and the defect classes.

Projects using this workflow are run by several specialized agents. Each loads **its own role skill** plus these shared conventions — it does not need the others' skills.

| Agent                  | Role skill         | Reads `HANDOVER.md`? | Signs as               |
| ---------------------- | ------------------ | -------------------- | ---------------------- |
| **PM / Coordinator**   | `pm`               | Yes — owns it        | `pm`                   |
| **Task Worker — Code** | `task-worker-code` | No                   | `task-worker-<name>`   |
| **Reviewer — Code**    | `reviewer-code`    | No                   | `reviewer-code-<name>` |

Only the PM works with `HANDOVER.md`. Every other agent uses only its role skill + these shared conventions.

The `## Docs` discipline that keeps the docs honest is under "Keeping docs honest" in the `PRACTICES.md` of the `pm` skill.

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
