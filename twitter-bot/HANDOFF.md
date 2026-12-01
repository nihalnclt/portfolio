# Handoff: Auto Follow extension + Pro purchase server

Written 2026-11-18 from a Claude Code session opened in `Mine/playground`.
Two folders are being moved into `Mine/portfolio`: `twitter-bot/` (the Chrome extension)
and `twitter-bot-server/` (server code staged for the portfolio Next.js app, plus this file).

## What this is

A Chrome MV3 extension that follows or unfollows X accounts from the user's own
logged-in session, on a random interval with a daily limit. It is being turned into a
paid product: Free = 10 actions per day, Pro = 400 per day, Pro is a one-time $9.99
purchase through Paddle, tied to a Google sign-in.

## State of the extension (`twitter-bot/`)

- Works as a UI and passes `node --check` on every script. It has had only brief real
  runs against X (an early version logged two successful follows). Everything added since
  (filters, activity check, unfollow, Pro tab, sign-in, purchase) is untested in Chrome.
- X page selectors (`UserCell`, `-follow` / `-unfollow` buttons, `userFollowIndicator`,
  `confirmationSheetConfirm`, `icon-verified`, `icon-lock`, profile avatar and counts)
  were written from memory. Expect to fix some once it runs.
- Files: `manifest.json` (v0.3.0), `background.js` (worker: scheduling, follow/unfollow,
  sign-in, licence), `popup.html/js` (tabs: Follow, Unfollow, Settings, Pro),
  `dashboard.html/js` (full-page status), `state.js` and `config.js` (shared),
  `ui.css` (X-style dark theme), `icons/`, `make-icons.py` (rebuilds icons from a logo).
- `config.js` holds all IDs and limits. `API_BASE` is `https://nihaln.com/autofollow/api`.
- Until the server is live nobody can be Pro, so the owner is capped at 10 per day too.
  Raise `FREE_DAILY` in `config.js` while testing.
- The Pro limit is enforced client-side and can be bypassed by editing the extension.

## State of the server (`twitter-bot-server/`)

In the portfolio app and building. Never run against Paddle. See Progress below.

- `src/` mirrors the portfolio layout (Next.js 14 app router, `@/` = `src/`, standalone
  Docker build). Copy it into the portfolio `src/`.
- Adds `POST /autofollow/api/auth/google`, `GET /autofollow/api/license`,
  `POST /autofollow/api/checkout`, and the page `/autofollow/checkout`.
- No database and no new npm packages. Pro status is answered by asking Paddle for paid
  transactions on customers with the signed-in email.
- Environment variables and Paddle notes are in `SERVER.md` next to this file.
- The portfolio `docker-compose.yml` has no environment section; add an env file and keep
  it out of git.

## External setup already done

- Paddle sandbox: product "Auto Follow Pro" `pro_01m7q06c4anxqmchzaa1tfj5re`, price
  $9.99 USD one-time `pri_01m7q07x3z0x0zprtyr9zhbrjx`.
- Paddle default payment link was deliberately left alone. It is
  `https://localhost:3041/settings/billing`, used by another product on the account.
  The server passes its own checkout URL per transaction instead.
- Google Cloud: project "Auto Follow" (`auto-follow-515109`), sign-in screen "Auto Follow",
  External audience, still in Testing mode. OAuth client "Auto Follow extension"
  (Web application), client ID
  `1024728485798-5sd4ckok1oaq9gcf7r515hoq3fpeaf8b.apps.googleusercontent.com`.

## Progress, 2026-11-18 (session opened in `Mine/portfolio`)

Done:

- Step 1. `twitter-bot-server/src` copied into the portfolio `src`. `pnpm build` passes with
  no type errors. The staged copy in `twitter-bot-server/` was deleted on 2026-11-18;
  the live code is `src/lib/autofollow.ts` and `src/app/(autofollow)/`.
- Env wiring. `docker-compose.yml` loads `.env.autofollow` (git-ignored, docker-ignored).
  The local file exists with everything filled in except `PADDLE_API_KEY` and
  `PADDLE_CLIENT_TOKEN`. `.env.autofollow.example` is the committed template. The file
  must also be created on the deploy server or `docker compose up` fails.
- Extension ID pinned. `twitter-bot/manifest.json` has a `key`, so the ID is
  `kdpebggapciepcpndkmemefbnbbfcndh` from any folder. The matching private key is
  `autofollow-extension-key.pem` in the portfolio root (git-ignored, only needed to pack a
  .crx). The ID was calculated, not yet read off `chrome://extensions`.
- Paddle calls checked against the API reference (not yet against the sandbox):
  `/customers?email=`, `/transactions?customer_id=&status=completed,paid`,
  `items[].price.product_id`, request `checkout.url` and response `data.checkout.url` all
  exist as written. Fixed: `per_page=50` was over the maximum of 30.
- Checkout page no longer races paddle.js loading.
- Ran the built server locally. Missing, forged and expired sessions give 401, a bad body
  gives 400, a junk Google token gives 401, a valid session without a Paddle key gives 500.

Found, not fixed:

- Paddle docs say `checkout.url` must be on an approved domain. Whether the sandbox
  enforces this for nihaln.com is unknown until the first real call.
- `/customers?email=` returns only active customers. An archived customer with the same
  email would make customer creation fail.
- `hasPro` reads only the first 30 transactions per customer.

## Sandbox test results, 2026-11-18

- Paddle sandbox API key `autofollow-server` created (Customers and Transactions, read and
  write only; expires 2027-02-16) and a client-side token. Both are in `.env.autofollow`.
- nihaln.com added under Website approval in the sandbox. Before that, transaction create
  failed with `transaction_checkout_url_domain_is_not_approved`.
- Server run locally against the sandbox with hand-signed sessions (Google sign-in skipped):
  `/license` gives `pro: false` before purchase, `/checkout` returns a
  `https://nihaln.com/autofollow/checkout?_ptxn=...` URL, the checkout page opens Paddle
  checkout, a test-card payment completes, `/license` then gives `pro: true`, a second
  `/checkout` gives 409 `already_pro`, and a different email stays `pro: false`.
- Sandbox now holds a test customer `autofollow-test@example.com` with one completed purchase.
- The price is tax-exclusive: an Indian buyer was charged $11.79 ($9.99 + $1.80 GST) while
  the extension says $9.99.

## Next steps, in order

1. Done 2026-11-18: redirect URI
   `https://kdpebggapciepcpndkmemefbnbbfcndh.chromiumapp.org/` added to the Google OAuth
   client (the old one was kept) and the owner's Google account added as a test user.
   Still to do: load `twitter-bot/` unpacked and confirm the ID on its card.
2. Deploy (create `.env.autofollow` on the server first), then run the whole flow from the
   extension: sign in, buy with a Paddle test card, press "I have already paid, check
   again", confirm the limit rises to 400. `/auth/google` has not been tested with a real
   Google token yet.
3. Before going live: publish the Google app, get nihaln.com approved in live Paddle,
   switch `PADDLE_ENV` to production with live IDs and keys, decide on tax-inclusive
   pricing, add refund handling and rate limiting.

## Deployed and hardened, 2026-11-18

- Commit `5ded7bc` is live on nihaln.com (server `suneer@10.199.100.132`,
  `/home/suneer/apps/portfolio`, `docker compose up -d --build`), running with Paddle
  sandbox credentials. The full flow passed from the extension: Google sign-in, test-card
  purchase, licence reports Pro.
- Written after that deploy, not yet deployed: refund handling (a purchase whose refunds plus
  chargebacks cover the full amount paid no longer counts as Pro; partial refunds keep Pro)
  and per-IP rate limits (licence 30, sign-in 10, checkout 5 per minute, answered with 429).
  The refund rule reads `adjustments_totals.breakdown` and has not been tried against a real
  refund; whether Paddle counts pending refunds there is unknown.
- The 400 per day Pro limit cannot be enforced by the server: follows happen in the buyer's
  own browser and the server never sees them.

## Checked on X and Paddle, 2026-11-18 (later)

- Refund rule proven in the sandbox: after a full refund was approved, the live licence for
  `autofollow-test@example.com` went from Pro to Free. A pending refund does not count.
- X selectors checked on the live site by running the extension's page logic by hand (the
  popup itself cannot be driven by automation): `UserCell`, `-follow` / `-unfollow` buttons,
  `Follow @handle` / `Following @handle` labels, `icon-verified`, `userFollowIndicator`,
  `confirmationSheetConfirm`, `AppTabBar_Profile_Link`, `UserName`, the avatar and the
  follower counts all match. One real follow then unfollow of @Engineering succeeded.
- Not checked: `icon-lock` and the follow-request path (no protected account was in the
  lists), the default-avatar check, and the scheduler, alarms and daily counter, which only
  run inside the extension. Profile posts took about 10 seconds to appear in a visible tab;
  the activity filter opens profiles in background tabs, where X may load them slower or
  not at all.

## Path change, 2026-11-18

Everything moved from `/autofollow` to `/x-autofollow` at the owner's request: the API
(`https://nihaln.com/x-autofollow/api`), the checkout page, and new public pages
`/x-autofollow`, `/x-autofollow/terms`, `/x-autofollow/privacy` and `/x-autofollow/refund`.
The old `/autofollow/...` paths redirect to the new ones, so a checkout URL setting that
still uses the old path keeps working. Earlier sections of this file show the old path.

## Paddle live, 2026-11-18

- Owner chose to proceed with Paddle despite the policy finding below.
- Created in the live account: product "Auto Follow Pro" `pro_01m7q5176kndt7qm2pwpmvnnyw`,
  price $9.99 USD one-time `pri_01m7q52k0g9ba0z308rx6kaqsp` (maximum quantity 1), API key
  "autofollow live" (Customers and Transactions read and write, expires 2027-02-16) and
  client-side token "autofollow live". All live settings are in `.env.autofollow.live`
  (git-ignored, local only).
- nihaln.com was submitted for website approval and rejected the same day. Paddle's reason:
  the domain was classified as a personal website and blog, which it does not support. The
  email says the rest of the account is unaffected and that the decision can be appealed
  or a different domain submitted.
- The server still runs on sandbox credentials. Do not switch to production until a domain
  is approved.

## Switched from Paddle to Creem, 2026-11-18

- Owner dropped Paddle after the domain rejection and asked for Creem (store
  "X autofollow", identity check "In review" at the time).
- `src/lib/autofollow.ts` now calls Creem. The Paddle checkout page is gone; Creem hosts
  the checkout and returns the buyer to `/x-autofollow/success`. See `SERVER.md`.
- The refund policy page was removed at the owner's request. The terms say Creem handles
  refunds as Merchant of Record.
- Creem test mode: product "Auto Follow Pro" `prod_2SPmgqy0dMxhGdEYRzMrFy` ($9.99
  one-time, tax added on top) and API key "autofollow-server-test" with narrow
  permissions. Both are in the local `.env.autofollow`.
- Tested locally against Creem test mode: licence Free before purchase, checkout URL
  created with the email locked, test-card payment completed, licence Pro afterwards,
  second checkout answers 409, another email stays Free.
- Paddle leftovers still exist: sandbox and live products, API keys and tokens in the
  Paddle account, and `.env.autofollow.live` on the owner's machine with the live Paddle key.

## Follow sources, 2026-11-18

- Measured on X with the owner's login: a followers list stops at 50 accounts and a
  following list at about 48. X's own page requests the followers list once, receives 50
  accounts, and does not request a second page when scrolled to the end. A direct
  "next page" request was not sent, so a server-side cap is likely but not proven.
- People search (`/search?q=...&f=user`) uses the same row layout and loaded 300 accounts
  for one keyword without reaching an end.
- The extension now works through a queue of sources: for each target account its chosen
  list, then its other list, then each People search keyword. It logs `finished ...` and
  `next: ...` when it moves on, and stops with `list_finished` after the last source.
- It clicks X's Retry button when a list fails to load, and acts only on rows in the main
  column (the "Who to follow" sidebar uses the same markup).
- None of this has been run inside the extension in Chrome yet.

## Open risks the owner has been told about

- Selling a follow-automation tool breaks X's automation rules; buyers' accounts can be locked.
- The logo contains X's trademark.
- Paddle live, checked 2026-11-18: Paddle's "what am I not allowed to sell" page prohibits
  "Automated Social Media Marketing, including but not limited to those that purport to
  increase/ optimize engagement" and products that enable infringement of trademarks or
  terms and conditions. Auto Follow fits both. Nothing was submitted to the live account,
  which also carries macroom.app and webyz.io. The Add domain form also requires terms of
  service, a privacy notice and a refund policy on the site; none exist for Auto Follow.

## Payments switched off, free for everyone, 2026-12-01

- Owner asked to disable all payments for now and publish to the Chrome Web Store.
- Extension v0.4.0: `CONFIG.PAYMENTS` is `false` in `config.js`. Everyone gets up to 400 per
  day, the Pro tab is removed from the popup, and sign-in, licence and checkout calls are
  refused. The `identity` permission and the `https://nihaln.com/*` host permission were
  removed from the manifest so the store review sees only what is used. Re-enabling payments
  needs the flag, both permissions and the Pro tab back.
- Server: `PAYMENTS_ENABLED` is `false` in `src/lib/autofollow.ts`; `POST /checkout` answers
  503 `payments_disabled`. The sign-in and licence routes are unchanged.
- `/x-autofollow`, the terms and the privacy notice now describe a free extension with no
  account. The install button shows "Coming soon" until `STORE_URL` is set in the page.
- `pack.py` builds the store zip into `dist/` (git-ignored) without the manifest `key`.
  `STORE.md` holds the listing text and permission justifications.
- Not done: the store submission itself, screenshots and promo tile. v0.4.0 has not been
  loaded in Chrome.
