# Ledgerly

Ledgerly is a small web app for survey teams. An organization buys a plan, the plan comes with credits, and generating a report spends credits.

## Layout

| Path | What it holds |
| --- | --- |
| `server/` | The API: an in-memory store, plans, credits, the nightly jobs, the routes |
| `web/` | The pages, written as plain JavaScript modules, and the `en` and `ja` locale files |
| `packages/pricing/` | `@ledgerly/pricing`, the price rules. The billing service uses the same package to write invoices |
| `MASTER.md` | The plan: one row per slice |

## Commands

```bash
npm install     # links the workspace packages
npm test        # every test, with node --test
npm start       # the app on http://localhost:4173
```

## Rules

- Price rules live only in `packages/pricing/`. A rate, a tier or a rounding rule is never copied into `server/` or `web/`: the billing service invoices from the package, and a copy that drifts shows a customer a price they are not charged.
- `web/` never computes money. It shows what the server returns.
- `server/` and `web/` resolve `@ledgerly/pricing` from the workspace, so a change in the package reaches the app with the app's next deploy. The package's npm release is what the billing service waits for, and the billing team cuts it.
- A locale key is added or changed in `web/locales/en.json` and `web/locales/ja.json` in the same commit. `web/test/locales.test.js` checks that both files hold the same keys.
- Only an admin changes the plan, buys credits or removes a member. The server enforces it; the pages hide what a member cannot do.
