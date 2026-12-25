# Lead control centre

The super admin (`/super-admin`, or `/` on `admin.<domain>`) answers three questions: who needs a reply, where leads come from, and what they did on the site first.

## How a visit becomes a lead's history

1. `src/lib/journey.ts` runs on public pages. It records pages, reading time and a short list of clicks, and sends them to `/api/t`. It never records what is typed.
2. `src/lib/visitStore.ts` keeps one document per visit in `visits`. Every page and click has a fixed number, so a beacon that arrives twice changes nothing.
3. The contact form sends the visit id. `saveSubmission` works out the first and last source, then ties the visits to the lead.
4. WhatsApp messages from the site end with `Ref: XXXXXX`. Typing that code when adding a lead by hand links the same way.

## Privacy rules

`/privacy` describes these, so change both together.

- Global Privacy Control or Do Not Track: nothing is recorded.
- Europe: nothing is stored on the device.
- Visits without a lead are deleted after `VISIT_DAYS` (180). Linked visits go when the lead is deleted.
- Our own browsers: open the site once with `?bx=off`. Test forms sent from there are marked as tests.

## Numbers

All rules live in `src/lib/leads/` and are covered by `npm test`.

- A lead counts once: tests, spam and repeat enquiries are left out (`isCounted`).
- Days are Indian calendar days. Reply time counts only 8 am to 11 pm IST.
- Rates stay hidden below `MIN_SAMPLE` visitors.

## Working on it safely

`.env.local` points at the live database. Use `npm run sandbox` instead: it starts a throwaway MongoDB, fills it with invented data and opens the site on port 3117 with email and analytics switched off. Add `-- --empty` to see the empty screens. The local login is in `scripts/sandbox.mjs`.
