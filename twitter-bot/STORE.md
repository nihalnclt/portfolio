# Chrome Web Store submission

Text to paste into the Chrome Web Store developer dashboard
(https://chrome.google.com/webstore/devconsole). Build the upload with
`python3 -I pack.py`; it writes `dist/x-auto-follow-<version>.zip`.

## Store listing

**Name** (from the manifest): X Auto Follow

**Summary** (from the manifest description, 132 characters max):
Follow or unfollow X accounts from your own signed-in browser, at a random interval with a daily limit you set. Free, no account.

**Category:** Social & Communication (or Workflow & Planning under Productivity)

**Language:** English

**Description:**

Auto Follow follows or unfollows accounts on X from your own browser, using the X account you are already signed in to. It is free, with no account and no payment.

What it does:
- Follow from a list: enter one or more X usernames and follow their followers or the accounts they follow.
- Follow from a search: enter keywords and follow the accounts X People search returns.
- Filters: only verified accounts, accounts with a photo or a bio, public accounts, or accounts that posted recently.
- Unfollow: unfollow from your own Following list, optionally only accounts that do not follow you back.
- Paced: a random interval between actions, a cooldown after each batch, and a daily limit you set (up to 400).
- Dashboard: a full-page view of the current run and a log of every action.

Privacy:
- Works inside your own signed-in X session. It never asks for or sees your X password.
- Settings, the daily count and the activity log stay in your browser. Nothing is sent to any server.

Know the risk: X has rules about automation. Automated following can lead X to limit, lock or suspend an account. You use Auto Follow at your own risk.

Auto Follow is an independent product. It is not affiliated with, endorsed by or sponsored by X Corp.

## Links

- Homepage: https://nihaln.com/x-autofollow
- Privacy policy: https://nihaln.com/x-autofollow/privacy
- Support email: the contact address shown on the site

## Privacy practices tab

**Single purpose:** Follow or unfollow X accounts on the user's behalf from their own signed-in X session, at a paced interval with a daily limit.

**Permission justifications:**

- `storage`: saves the user's settings, target usernames and keywords, the daily count and the activity log in the browser.
- `alarms`: schedules the next follow or unfollow at a random interval and the pause until the next day once the daily limit is reached.
- `tabs`: opens and reuses one x.com tab to work in, brings it forward briefly when X will not load more of a list, and opens or focuses the extension's dashboard page.
- `scripting`: runs the extension's own bundled functions in that x.com tab to read the list rows and click the Follow or Unfollow buttons.
- Host permission `https://x.com/*`: the only site the extension acts on. Needed to run those functions on X list, search and profile pages.

**Remote code:** No. All code is in the package.

**Data usage:** The extension collects no user data. Tick nothing under "What user data do you plan to collect", and certify the three disclosures (no sale, no unrelated use, no creditworthiness use).

## Graphics still needed

- At least one screenshot, 1280x800 or 640x400 (popup and dashboard).
- Small promo tile, 440x280.
- Store icon: `icons/icon128.png`.

## After it is published

1. Put the listing URL in `STORE_URL` in `src/app/(autofollow)/x-autofollow/page.tsx`.
2. Change the project's badge to Live in `src/data/projects.ts`.
