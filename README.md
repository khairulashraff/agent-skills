# kai-agent-skills

Collection of personal Claude plugins, distributed as a Claude Code plugin marketplace. Each plugin lives in its own subdirectory and is listed in [.claude-plugin/marketplace.json](.claude-plugin/marketplace.json).

## Setup

Add the marketplace once:

```bash
claude plugin marketplace add khairulashraff/agent-skills
```

Then install any plugin from it:

```bash
claude plugin install <plugin-name>@kai-agent-skills
```

To pick up newly published plugins or updates later:

```bash
claude plugin marketplace update kai-agent-skills
```

## Available plugins

| Plugin                            | Description                                                                                                                                   |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| [agent-workflow](agent-workflow/) | Multi-agent project workflow roles — PM/Coordinator, Task Worker (code), and Code Reviewer — plus the shared agent conventions they build on. |

## Adding a new plugin

1. Create a new subdirectory with a `.claude-plugin/plugin.json` manifest and its `skills/` (see [agent-workflow](agent-workflow/) as a reference).
2. Register it in `.claude-plugin/marketplace.json` under `plugins`.
3. Validate before pushing:

```bash
claude plugin validate <plugin-dir>
```

```bash
claude plugin validate .
```
