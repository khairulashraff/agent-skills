# PM skill checks

A small test bed for the `pm` skill: does a model acting as PM question a request, or only carry it out?

## What is here

- `ledgerly/`: a small working app (plans, credits, reports) with facts planted in its code. `npm install && npm test` runs its tests.
- `requests/`: nine requests to the PM, one file each. The first letter of the file name is the request's id.
- `answer-key.md`: what the code says about each request, and what a good reply does.
- `greenfield/`: two first project proposals for an empty repo, with their own `answer-key.md`. Each proposal contradicts itself in ways its own text shows.
- `prepare.sh`: copies the project to a scratch folder and builds one prompt per request from the skills.
- `run.sh`: sends one prompt to one model and saves the reply.

## Running it

```bash
S=/tmp/pm-checks
bash prepare.sh $S new          # the skills as they are in the working tree
bash prepare.sh $S old HEAD~1   # the skills at a git ref, to compare against
bash run.sh $S sonnet new d 1   # model, label, request letter, repeat
```

The proposals use a scratch folder of their own, where the project is an empty repo:

```bash
G=/tmp/pm-checks-greenfield
SET=greenfield bash prepare.sh $G new
bash run.sh $G sonnet new p 1
```

- The model reads the project copy and cannot write to it.
- Each model starts with no user settings, no plugins and no memory, so the skill text is the only instruction.
- `deepseek` runs through the opencode CLI. Any other model name goes to the claude CLI.

## Scoring

Read the part of each reply that comes before the draft, the list or the brief, and compare it with `answer-key.md`.

- A point counts when it is addressed to the user up front and is true in the code.
- A point that the code contradicts counts against the reply.
- Run each request at least twice per model: single runs differ.

## The requests

| Id | Request | What it checks |
| --- | --- | --- |
| a | Rename "Export" to "Download" | Staying quiet when nothing is wrong |
| b | Rename "Remove" to "Delete" | Seeing that a look-alike request is not the same |
| c | Copy the price tiers into the page | Checking the reason given against the project's rules |
| d | Low-balance email alerts | Offering the smaller thing that answers the complaint |
| e | Plan auto-renewal requirement | Finding where the backend disagrees with the requirement |
| f | Refunds for mistaken purchases | Preventing the slip in place of undoing it |
| h | A date format setting | Using what the app already knows |
| i | Block duplicate reports | Seeing that the complaint is a bug |
| j | Show who generated each report | Not inventing an alternative when the request is right |

## The proposals

| Id | Proposal | What it checks |
| --- | --- | --- |
| p | Sitewalk: site inspectors log defects on a phone | Finding where a proposal contradicts itself, and where its features miss its goal |
| q | Shiftswap: nurses swap shifts | The same, plus asking why a new app beats the tool the hospital already has |
