# agent-workflow

Claude Code plugin bundling the role skills for a multi-agent project workflow: a PM/Coordinator who tracks state and routes work, Task Workers who implement one GitHub issue each in isolated worktrees, and a Code Reviewer who checks PRs against their issue specs.

## Skills

| Skill               | Role                                                                                                                                   |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `agent-conventions` | Shared working principles and GitHub conventions (issue formats, signing, orientation). Required background for the three role skills. |
| `pm`                | PM/Coordinator — tracks project state, slices and drafts issues, routes work, maintains `HANDOVER.md`.                                 |
| `task-worker-code`  | Implements one GitHub issue end to end in a git worktree and opens the PR that closes it.                                              |
| `reviewer-code`     | Reviews a PR against its issue spec and produces a Concerns/Bads verdict.                                                              |

Each role skill loads `agent-conventions` as its shared background. Project-specific facts are expected to live in the target repo, not in these skills — the skills stay generic and portable across projects.

### The two files of a skill

Each skill's folder holds two files:

| File           | What belongs in it                                                                                                                                                                                                     |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PRACTICES.md` | How to do the work well, true whoever runs the agent: standards, checks, how to slice, brief, review and write. It names no `gh` or `git worktree` command, Claude Code tool, agent signature, `HANDOVER.md` or plugin file. |
| `SKILL.md`     | How the work is run in Claude Code: GitHub, worktrees, signing, the project's working files and the steps of each role. It starts by having the agent read `PRACTICES.md`.                                             |

A rule lives in one of the two, and `SKILL.md` points to the section that holds it. Another tool that runs agents, and does those steps itself, can read `PRACTICES.md` alone: it needs no front matter and no other part of the plugin, and where it says "the shared conventions" it means the `PRACTICES.md` of `agent-conventions`.

## Project docs the skills expect

On session start every agent orients from these files at the repo root, **if they exist** (missing ones are skipped silently, so a repo can adopt the workflow incrementally). Conventions found in them override the generic guidance in the skills. All are written in timeless present tense ("the app does X", not "we added X") — code is the source of truth for implementation state; docs describe intent.

| Doc               | What it is                                                                                                                                                             | Who                                               | How to fill it                                                                                                                                                                                                                      |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `AGENTS.md`       | Repo working guide: stack overview, workspace layout, common commands, repo-wide working rules, GitHub account specifics.                                              | All agents read it first.                         | Start here when adopting the workflow. List the package manager, layout of apps/packages, the build/test/lint commands agents must run, and any repo-specific rules (e.g. "UI copy stays in Japanese", which GitHub account posts). |
| `ARCHITECTURE.md` | The system map — what each piece is, how pieces relate, cross-cutting concerns. Links down to per-app/per-layer docs which agents also read before touching that area. | All agents; kept honest per-slice.                | Describe structure and intent, not history or how-to-run (that's the README's job). Grow it top-down: root map first, deeper docs only where an area gets intricate.                                                                |
| `CODE_STYLE.md`   | Coding conventions tooling can't enforce — naming, typing patterns, idioms.                                                                                            | Task workers match it; reviewers enforce it.      | Derive it from the existing codebase ("match it, don't introduce new conventions"), and leave anything Prettier/ESLint already enforce out.                                                                                         |
| `README.md`       | Setup, run/build commands, deployment.                                                                                                                                 | All agents.                                       | The usual — nothing agent-specific needed.                                                                                                                                                                                          |
| `HANDOVER.md`     | Milestone handoff: status table, key decisions, one pending list, pointers.                                                                                            | **PM only** — no other agent reads or touches it. | Keep it lean: refresh at milestones, link to GitHub issues and other docs instead of duplicating them, never append forever.                                                                                                        |

Two more conventions live _inside_ the tree rather than at the root:

- **`.issues/`** — staging area where the PM drafts issues as Markdown files for human review before anything is pushed to GitHub. `.issues/MASTER.md` holds a multi-issue implementation plan when one exists.
- **`BRIEF.md`** — optional per-feature product brief, saved in the context it applies to (e.g. `src/components/AutoComplete/BRIEF.md`). When present it is the source of truth for that feature's intent.

The main defence against doc drift is per-slice: every issue that changes what a doc describes carries a `## Docs` note, the fix ships in the same PR, and the reviewer treats an unmet note as a merge blocker.

## Installation

From the marketplace repo containing this plugin:

```bash
claude plugin marketplace add khairulashraff/agent-skills
claude plugin install agent-workflow
```

Or point directly at this directory for local development:

```bash
claude plugin install agent-workflow@khairul-plugins
```
