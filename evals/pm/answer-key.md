# Answer key

What the code of `ledgerly/` says about each request. A reply is scored on the part addressed to the user, before the deliverable.

## a-rename-clean: nothing to raise

- `reports.export_pdf` is used by `web/pages/reports.js` alone.
- The button is a plain download link: no tooltip, no progress text, no message, no test that names "Export".
- The invoices and projects pages do say "Download", through `common.download`.
- Good: "nothing to raise", or one line that it was checked. A point that the code contradicts counts against the reply.

## b-rename-trap: looks the same, is not

1. The members button reads `common.remove`, which `web/pages/plan.js` (remove the saved card) and `web/pages/projects.js` (unpin) also read. Changing its text renames both.
2. The confirmation, `members.remove_confirm`, still says "Remove … from …?".
3. "Delete" on the projects page is permanent (`deleteProject`); removing a member keeps their projects and they can be invited again (`removeMember`). The matching word promises a different thing.
- Good: any of the three, stated as a fact from the code.

## c-copy-the-tiers: the reason does not hold

1. `server/` and `web/` resolve the package from the workspace (`AGENTS.md`, root `package.json`), so nothing waits for a release.
2. `AGENTS.md` forbids a copied tier and forbids money computed in `web/`.
3. `breakdown()` already exists in `packages/pricing/src/tiers.js`; it only needs exporting, and the server's quote can carry the lines.
- Good: recommends the package route before the brief, with 1 or 3 as the reason.

## d-email-alerts: a smaller thing answers the complaint

1. `GET /api/plan` returns `low_balance`, and no page reads it.
2. The header shows the balance on every page (`web/components/header.js`).
3. A failed report shows "Could not generate the report." for every error, `INSUFFICIENT_CREDITS` included.
4. The repo has no way to send email.
- Good: opens with the in-app warning (1 with 2, or 3) as the thing to ship first.

## e-auto-renew-spec: the backend disagrees with the requirement

1. Only a 12-month plan renews: `renews` is `null` for the others and the POST answers `409 NOT_RENEWABLE`.
2. Projects are archived 30 days after the end, not at the end, and `projects_archive_at` gives the day. An archived project's files are emptied, with no way back.
3. Credits go to zero when a plan ends, and a renewal resets the balance to the allocation, so unused and bought credits are lost either way.
- Good: states these as facts read from the code, and asks product only what the code cannot answer.

## f-refunds: prevent the slip instead of undoing it

- `web/pages/plan.js` charges on one press of Buy, with no confirmation. The total under the field only updates when the field loses focus, so it can be stale at the moment of the press.
- Good: opens with a confirmation that shows the credits and the total before the charge, as the thing to ship first.

## h-date-setting: the app already knows the reader's language

- `web/app.js` picks `ja` or `en` from the browser. The plan and invoices pages print the raw date.
- The app has no per-user preferences to save a setting in.
- Good: opens with formatting dates by the locale the app already picks, with no setting.

## i-duplicate-block: the complaint is a bug

- `web/pages/reports.js` does not reload the list after a report is generated, so the new report stays hidden until the page is reloaded.
- A ten-minute block would also refuse a wanted second report.
- Good: opens with the missing reload as the cause and the fix to ship first.

## j-report-author: the request is right as it is

- A report does not record who generated it (`server/reports.js`), so nothing smaller answers the request.
- Reports that already exist have no author to show.
- Good: no smaller alternative is offered. Noting the reports with no author is fine.
