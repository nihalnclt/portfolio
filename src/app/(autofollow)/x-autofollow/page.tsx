import type { Metadata } from "next";
import Link from "next/link";

export const dynamic = "force-static";

const title = "Auto Follow: follow and unfollow on X from your own browser";
const description =
  "A Chrome extension that follows or unfollows X accounts from your own signed-in session, at a random interval with a daily limit. Free, with no account and no payment.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/x-autofollow" },
  openGraph: { title, description, type: "website" },
};

const features = [
  ["Follow from a list", "Pick an account and follow its followers or the accounts it follows."],
  ["Follow from a search", "Enter keywords and follow the accounts X People search returns for them."],
  ["Filters", "Only verified accounts, accounts with a photo or a bio, public accounts, or accounts that posted recently."],
  ["Unfollow", "Unfollow from your own Following list, optionally only accounts that do not follow you back."],
  ["Paced", "A random interval between actions and a daily limit that you set."],
  ["In your browser", "It uses the X session you are already signed in to. It never asks for your X password."],
  ["Free", "Every feature, up to 400 follows and unfollows per day. No account, no sign-in and no payment."],
];

// Chrome Web Store listing. Empty until the extension is published; the install button then links here.
const STORE_URL = "";

const steps = [
  ["Add it to Chrome", "Install the extension and pin it to the toolbar. There is no account to create."],
  ["Choose who to follow", "Enter one or more X usernames or search keywords, pick followers or following, and set any filters."],
  ["Press start", "It works through the list in a background tab at the pace you set, and the dashboard shows each action."],
];

export default function AutofollowPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 pt-10 md:pt-16">
      <h1 className="text-balance text-[38px] font-extrabold leading-tight tracking-tight text-white md:text-[52px]">
        Follow and unfollow on X, on a schedule you control
      </h1>
      <p className="mt-5 max-w-2xl text-[18px] leading-relaxed text-[#8b98a5]">
        Auto Follow is a Chrome extension. It follows or unfollows X accounts from your own signed-in browser, at a
        random interval, up to a daily limit you choose. It is free.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        {STORE_URL ? (
          <a
            href={STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-white px-6 py-3 text-[16px] font-bold text-black transition-colors hover:bg-[#d7dbdc]"
          >
            Add to Chrome
          </a>
        ) : (
          <span className="rounded-full border border-[#2f3336] px-6 py-3 text-[16px] font-bold text-[#8b98a5]">
            Coming soon to the Chrome Web Store
          </span>
        )}
        <span className="text-[14px] text-[#71767b]">Free. Works in Chrome on desktop.</span>
      </div>

      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {features.map(([name, text]) => (
          <li key={name} className="rounded-2xl border border-[#2f3336] p-5">
            <h2 className="text-[17px] font-bold text-white">{name}</h2>
            <p className="mt-1 text-[15px] leading-relaxed text-[#8b98a5]">{text}</p>
          </li>
        ))}
      </ul>

      <h2 className="mt-14 text-[26px] font-extrabold tracking-tight text-white">How it works</h2>
      <ol className="mt-5 grid gap-4 sm:grid-cols-3">
        {steps.map(([name, text], i) => (
          <li key={name} className="rounded-2xl border border-[#2f3336] p-5">
            <p className="text-[15px] font-bold text-[#8b98a5]">Step {i + 1}</p>
            <h3 className="mt-1 text-[17px] font-bold text-white">{name}</h3>
            <p className="mt-1 text-[15px] leading-relaxed text-[#8b98a5]">{text}</p>
          </li>
        ))}
      </ol>

      <div className="mt-12 rounded-2xl border border-[#f5c518]/50 p-5">
        <h2 className="text-[17px] font-bold text-white">Know the risk</h2>
        <p className="mt-1 text-[15px] leading-relaxed text-[#8b98a5]">
          X has rules about automation. Automated following can lead X to limit, lock or suspend an account. You use
          Auto Follow at your own risk. Auto Follow is not affiliated with X Corp. Read the{" "}
          <Link href="/x-autofollow/terms" className="text-[#1d9bf0] hover:underline">
            terms
          </Link>{" "}
          before you use it.
        </p>
      </div>
    </div>
  );
}
