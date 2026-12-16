import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Btn } from "@/components/ui-bits";
import { dollarCheckout, skipBusinessUrl } from "@/content/dollar";

/**
 * The landing page ladder, in the order a cold visitor can hold it:
 * the gripe, the loop (LoopStrip, in home-shop), the receipt, the wall,
 * the dollar, and the doors down to the machinery. Nothing on this page
 * plays music and nothing here speaks the spec. The full strength
 * version lives one click down, where it always lived.
 */

const sectionShell = "border-b border-primary/12 px-[8vw] py-14 max-md:px-[6vw]";

function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[11px] tracking-[0.28em] text-primary uppercase">{children}</p>
  );
}

/**
 * D1.2: the homepage has one proposition (the hero). Every later claim is a
 * proof of it, not a rival pitch, so each one carries its role as a label.
 */
function RoleTag({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[10px] tracking-[0.24em] text-dim uppercase">
      Proof · {children}
    </p>
  );
}

export function LandingHero() {
  return (
    <section className="border-b border-primary/12 px-[8vw] py-16 max-md:px-[6vw] max-md:py-12">
      <div className="mx-auto max-w-2xl text-center">
        <Kicker>Extropy Engine</Kicker>
        <h1 className="font-display mt-3 text-[clamp(28px,5vw,52px)] leading-[1.1] tracking-[0.03em] text-fg">
          Somebody did the work. Nobody wrote it down.
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-muted">
          It happens at every job and every kitchen table. A neighbor gets helped, a shift gets
          covered, a fence gets fixed, and a week later it is like it never happened. No record,
          no standing, and the next time anyone asks what you are worth, you start from zero.
        </p>
        <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
          The Extropy Engine is a public record where finished work gets counted, in the open,
          where anyone can check it. That is the whole idea, and it takes about thirty seconds
          to see how it runs.
        </p>
        <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-fg">
          Start your own pocket of sanity. The protocol is public and open, nobody is in
          charge of it, and anyone can clone it, run a node, and start counting the finished
          work where they live.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Btn href="#loop" primary>
            How it works
          </Btn>
          <Btn href="/start">Start a pocket</Btn>
          <Btn href="/dollar">Fund the test</Btn>
          <Btn href={skipBusinessUrl} external>
            Talk to an AI about the Engine
          </Btn>
        </div>
        <p className="mt-6 font-mono text-[11px] tracking-[0.08em] text-dim">
          The first 100 supporters sit on the founding wall.
        </p>
        <p className="mx-auto mt-4 max-w-md border border-primary/18 px-4 py-3 font-mono text-[11px] leading-relaxed text-dim">
          SPECIMEN RECEIPT · Need: fence line cleared · Written by the one who did the
          work · Return measured: the line walked, nothing left standing · Second mark: a
          neighbor, next morning · Loop: closed on the second mark · XP minted on the
          measured close
        </p>
      </div>
    </section>
  );
}

export function ReceiptBeat() {
  return (
    <section className={sectionShell}>
      <div className="mx-auto max-w-2xl text-center">
        <Kicker>The receipt</Kicker>
        <div className="mt-3">
          <RoleTag>The artifact</RoleTag>
        </div>
        <h2 className="font-display mt-2 text-[clamp(22px,3.4vw,34px)] tracking-[0.03em] text-fg">
          The confirmation is the record
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
          One person writes the entry, alone if it comes to that, and it lands on a public
          record. It is not a review, it is not a star rating, and it does not live on one
          company&apos;s server where it can be quietly edited. The entry stands as a claim
          until the return is measured and a second mark lands on the same line: the other
          side, a neighbor who saw it, a meter, the next pass of the same job. That second
          mark is the close, and the close is the receipt.
        </p>
        <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
          XP comes from closes like that, and XP is only one letter of standing. What a
          reader sees is the stack: XP remaining, the weight of the verification behind it,
          and the local coupling where the work happened, which stays local. Not followers,
          not a profile, not who vouches for you in private. Anyone can walk the record and
          read it for themselves.
        </p>
        <div className="mt-6">
          <RoleTag>The mechanism</RoleTag>
        </div>
        <p className="mx-auto mt-3 max-w-xl border border-primary/18 px-5 py-4 text-[15px] leading-relaxed text-fg">
          No tokens, no staking, nothing to buy or sell. Standing comes from closed loops and
          is never for sale.
        </p>
        <div className="mx-auto mt-6 max-w-xl border border-primary/18 px-5 py-4 text-left">
          <p className="font-mono text-[10px] tracking-[0.24em] text-dim uppercase">
            Specimen — the format from the spec. Not a real record.
          </p>
          <div className="mt-3 space-y-1 font-mono text-[13px] leading-relaxed text-muted">
            <p>Need posted: clear the fallen fence line, 40 ft</p>
            <p>Work done: cleared and hauled, written up by Neighbor B alone</p>
            <p>Return measured: the line walked end to end, nothing left standing</p>
            <p>Second mark: Neighbor A, same line, next morning</p>
            <p>Loop: closed on the second mark, a day later</p>
            <p>XP: minted to Neighbor B on the measured close. An instant close mints zero.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WinningBeat() {
  const claims = [
    "One person can write the record. It closes when the return is measured and a second reading lands on the same line. No measure, no close.",
    "Standing is never for sale and cannot be transferred. It is earned from closed loops or it does not exist.",
    "XP leaks: 1% of what remains, every 10 days, so the score has to be maintained with fresh work.",
    "XP travels. L does not. L is local coupling at the door where the work happened, so standing is a stack, never one number.",
    "A verifier is meant to get yes or no, never the underlying file. The proof circuits are not in Codex v2.1, the signed spec, and are not running anywhere yet.",
    "Your ledger lives on your own node. Keys stay on your box, and the network never receives your raw entries.",
    "Rooms can set their own local rules. No room can rewrite anyone's standing or cash it out.",
  ];
  return (
    <section className={sectionShell}>
      <div className="mx-auto max-w-2xl text-center">
        <Kicker>The point</Kicker>
        <h2 className="font-display mt-2 text-[clamp(22px,3.4vw,34px)] tracking-[0.03em] text-fg">
          What winning looks like
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
          A street where the finished work is just counted. Somebody&apos;s fence got fixed,
          somebody&apos;s shift got covered, somebody&apos;s kid got a ride, and instead of
          evaporating, all of it sits on a public record that anyone on the street can walk
          and read. The people who show up carry standing that proves it, earned loop by
          loop, and it holds on the next street over because the record is a protocol, not
          an app with an owner. Nobody waits for a hero. Nobody asks a platform for
          permission. That is the end state the test is testing for.
        </p>
        <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
          It matters most where work evaporates hardest: in homeless communities and
          nonprofits, where the work never stops and the record is nothing, and in every
          neighborhood crew running on memory and trust.
        </p>
        <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
          Where it stands today: the spec is public, the record is open, supporters fund
          the test, and the first pockets are the ones early readers start themselves.
        </p>
        <div className="mt-6">
          <RoleTag>The protocol claims</RoleTag>
        </div>
        <ul className="mx-auto mt-3 max-w-xl space-y-2 text-left text-[15px] leading-relaxed text-muted">
          {claims.map((c) => (
            <li key={c.slice(0, 24)} className="border border-primary/18 px-5 py-3">
              {c}
            </li>
          ))}
        </ul>
        <div className="mt-7">
          <Btn href="/compare">See how it compares</Btn>
        </div>
      </div>
    </section>
  );
}

export function WallBeat() {
  // D2.5/D3.1: the initial value mirrors public/supporter-count.json
  // (count 1, verified against Stripe 2026-12-02) so the number is baked
  // into the served HTML instead of appearing only after the fetch. The
  // effect below still refreshes it live.
  const [count, setCount] = useState<number>(1);
  useEffect(() => {
    let live = true;
    fetch("/supporter-count.json", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (live && d && typeof d.count === "number") setCount(d.count);
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);
  return (
    <section className={sectionShell}>
      <div className="mx-auto max-w-2xl text-center">
        <Kicker>Already running</Kicker>
        <h2 className="font-display mt-2 text-[clamp(22px,3.4vw,34px)] tracking-[0.03em] text-fg">
          The wall is public, like everything else here
        </h2>
        <div className="mt-6">
          <RoleTag>The urgency</RoleTag>
        </div>
        {/* Randall, Dec 11, 2026: the counter stays hidden while the count
            is small. It returns on its own at 10 supporters. */}
        {count >= 10 && (
          <div className="mx-auto mt-3 flex max-w-md flex-wrap items-baseline justify-center gap-x-3 gap-y-1 border border-primary/18 px-5 py-4">
            <span className="font-display text-3xl tracking-[0.03em] text-fg">{count}</span>
            <span className="text-[15px] text-muted">
              {count === 1
                ? "supporter funds the test right now."
                : "supporters fund the test right now."}{" "}
              The first 100 sit on the founding wall.
            </span>
          </div>
        )}
        <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-muted">
          Every supporter sits on the wall as a number, in the order they showed up. The ladder
          runs ten, a hundred, ten thousand, a million, and it does not top out. No names sold, no tiers, no locked door behind the number.
        </p>
        <div className="mt-7">
          <Btn href="/supporters">See the wall</Btn>
        </div>
      </div>
    </section>
  );
}

export function DollarBeat() {
  return (
    <section className={sectionShell}>
      <div className="mx-auto max-w-2xl text-center">
        <Kicker>The ask</Kicker>
        <h2 className="font-display mt-2 text-[clamp(22px,3.4vw,34px)] tracking-[0.03em] text-fg">
          Everything is free. The dollar funds the test.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
          The record, the school, the book, the music. None of it sits behind the dollar. It is
          free to anyone who shows up, supporter or not, and it stays that way.
        </p>
        <div className="mt-6">
          <RoleTag>The funding mechanism</RoleTag>
        </div>
        <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
          What the dollar buys is the test itself: whether a public record of finished work can
          hold real weight, out in the open, with real people. Tests are not free to run. A
          dollar a month is the smallest way to fund one.
        </p>
        <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
          This page was built to talk you into that dollar, and the method is on the table,
          because there is only the one move: everything free, the test funded a dollar at a
          time, cancel anytime.
        </p>
        <div className="mx-auto mt-8 max-w-xl space-y-2 border border-primary/18 px-5 py-4 text-left text-[15px] leading-relaxed">
          <p>
            <span className="text-fg">Not for paid work.</span>{" "}
            <span className="text-muted">This is for the unpaid work that already happens.</span>
          </p>
          <p>
            <span className="text-fg">Not a marketplace.</span>{" "}
            <span className="text-muted">You cannot hire anyone here.</span>
          </p>
          <p>
            <span className="text-fg">Not a charity.</span>{" "}
            <span className="text-muted">The dollar funds a test. It is not a donation.</span>
          </p>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Btn href={dollarCheckout.monthlyAchUrl} primary external>
            Fund the test: $1 a month
          </Btn>
          <Btn href="/dollar">The whole pitch</Btn>
          <Btn href="/pockets">Start a pocket</Btn>
        </div>
        <p className="mt-5 font-mono text-[11px] tracking-[0.08em] text-dim">
          Bank account sign-up, about a minute. Prefer once a year? The $12 door is on the
          pitch page.
        </p>
        <div className="mx-auto mt-6 max-w-xl space-y-1 text-left text-[14px] leading-relaxed text-muted">
          <p>
            <span className="text-fg">What happens next:</span> you get a receipt and a number
            on the wall.
          </p>
          <p>
            <span className="text-fg">When:</span> immediately. No waiting, no approval step.
          </p>
          <p>
            <span className="text-fg">What success looks like:</span> the first 100 supporters
            fund the test, and the wall shows every one of them.
          </p>
        </div>
      </div>
    </section>
  );
}

export function DeepDoors() {
  const tiles = [
    { label: "The math", href: "/math", note: "What the mint is claiming, line by line", external: false },
    { label: "The spark", href: "/till-spark", note: "The register moment, with examples and the math", external: false },
    { label: "The build", href: "/build", note: "What exists, what is needed, where it is going", external: false },
    { label: "The book", href: "/book", note: "The field guide, free to read", external: false },
    { label: "The papers", href: "/papers", note: "Charters, codex, field notes", external: false },
    { label: "The music", href: "/music", note: "Lladnaros, on its own page, where it belongs", external: false },
    { label: "The code", href: "https://github.com/00ranman/extropy-engine", note: "The repo. Clone it and you are in it", external: true },
    { label: "The comparison", href: "/compare", note: "How this differs from gig apps and aid boards", external: false },
    { label: "The founder", href: "/about", note: "Randall Gossett, and why he built this", external: false },
  ];
  return (
    <section className="px-[8vw] py-14 max-md:px-[6vw]">
      <div className="mx-auto max-w-2xl text-center">
        <Kicker>Downstairs</Kicker>
        <h2 className="font-display mt-2 text-[clamp(22px,3.4vw,34px)] tracking-[0.03em] text-fg">
          For people who want the machinery
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
          Everything past this point is the full strength version: the formula, the spec, the
          code, the book, the music. None of it is required reading. It is here for the ones
          who want to check the work instead of taking the porch version on faith.
        </p>
      </div>
      <div className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tiles.map((t) =>
          t.external ? (
            <a
              key={t.href}
              href={t.href}
              target="_blank"
              rel="noreferrer"
              className="block border border-primary/18 bg-[rgb(20_12_8_/_0.45)] px-5 py-6 transition-all hover:-translate-y-0.5 hover:border-primary"
            >
              <h3 className="font-display text-lg tracking-[0.04em] text-fg">{t.label}</h3>
              <p className="mt-2 text-sm leading-snug text-muted">{t.note}</p>
            </a>
          ) : (
            <Link
              key={t.href}
              to={t.href}
              className="block border border-primary/18 bg-[rgb(20_12_8_/_0.45)] px-5 py-6 transition-all hover:-translate-y-0.5 hover:border-primary"
            >
              <h3 className="font-display text-lg tracking-[0.04em] text-fg">{t.label}</h3>
              <p className="mt-2 text-sm leading-snug text-muted">{t.note}</p>
            </Link>
          ),
        )}
      </div>
      <p className="mt-10 text-center text-xs tracking-[0.15em] text-[#666]">
        Built by Randall Gossett. Everything on this site is free.
      </p>
    </section>
  );
}

export function TillSparkBeat() {
  return (
    <section className={sectionShell}>
      <Link
        to="/till-spark"
        aria-label="The Till Spark: how standing touches a sale, explained in full"
        className="group mx-auto block max-w-2xl border border-primary/18 bg-[rgb(20_12_8_/_0.45)] px-6 py-8 text-center transition-all hover:-translate-y-0.5 hover:border-primary max-md:px-5"
      >
        <Kicker>The Till Spark</Kicker>
        <div className="mt-3">
          <RoleTag>The sale</RoleTag>
        </div>
        <h2 className="font-display mt-2 text-[clamp(22px,3.4vw,34px)] tracking-[0.03em] text-fg">
          Where the record meets the register
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
          Picture $40 of groceries on the belt. The till is not checking a balance, and it is
          not checking a credit score. It is reading the public record of work you have finished
          in your own community, and where that record is real, part of the ticket never has to
          ring in cash. That part is the spark. The till works it out once, for this sale only,
          and it is gone the moment the ticket closes. Nothing to save up, nothing to spend
          later, nothing to sell to anyone.
        </p>
        <p className="mt-5 font-mono text-[11px] tracking-[0.08em] text-primary">
          How the spark works, with examples and the math →
        </p>
      </Link>
    </section>
  );
}

/**
 * D3.5: a proof strip. Three facts, each with a date and a link where a
 * skeptic can check it. Every fact is verifiable from this repo: the
 * Zenodo archive in src/content/site.ts (21 works, latest Loop Theory,
 * 27 Nov 2026), the Codex v2.1 PDF's git history (2026-10-09), and
 * public/supporter-count.json (count 1, verified against Stripe
 * 2026-12-02: one active $1/mo subscription, the only one).
 */
export function ProofStrip() {
  const facts = [
    {
      text: "21 works filed on Zenodo, every one with a DOI. The latest is Loop Theory, filed 27 Nov 2026.",
      label: "Check the DOI",
      href: "https://doi.org/10.5281/zenodo.24616222",
      external: true,
    },
    {
      text: "Codex v2.1 is the last signed spec. The PDF has been in the public record since 9 Oct 2026.",
      label: "Read the Codex",
      href: "/docs/Extropy_Codex_v2.1_Comprehensive.pdf",
      external: false,
    },
    {
      text: "Supporters fund the test at a dollar a month. The count is verified against Stripe.",
      label: "See the wall",
      href: "/supporters",
      external: false,
    },
  ];
  return (
    <section className={sectionShell}>
      <div className="mx-auto max-w-4xl">
        <p className="mb-8 text-center text-[11px] tracking-[0.28em] text-primary uppercase">
          Check it yourself
        </p>
        <div className="grid gap-6 md:grid-cols-3">
          {facts.map((f) => (
            <div key={f.href} className="border border-primary/16 bg-surface/40 px-5 py-6 text-center">
              <p className="text-sm leading-relaxed text-muted">{f.text}</p>
              <p className="mt-4 font-mono text-[11px] tracking-[0.08em]">
                {f.external ? (
                  <a href={f.href} target="_blank" rel="noreferrer" className="text-primary hover:underline">
                    {f.label} →
                  </a>
                ) : (
                  <Link to={f.href} className="text-primary hover:underline">
                    {f.label} →
                  </Link>
                )}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center font-mono text-[11px] tracking-[0.08em] text-dim">
          Also on record:{" "}
          <a
            href="https://orcid.org/0009-0003-1137-0664"
            target="_blank"
            rel="noreferrer"
            className="text-primary hover:underline"
          >
            ORCID 0009-0003-1137-0664
          </a>{" "}
          ·{" "}
          <a
            href="https://scholar.google.com/citations?user=XuxocFgAAAAJ"
            target="_blank"
            rel="noreferrer"
            className="text-primary hover:underline"
          >
            Google Scholar
          </a>{" "}
          ·{" "}
          <a
            href="https://archive.org/details/@lladnaros"
            target="_blank"
            rel="noreferrer"
            className="text-primary hover:underline"
          >
            Internet Archive
          </a>
        </p>
      </div>
    </section>
  );
}

const UNSTOPPABLE_VOTE_URL = "https://unstoppable-project.org/2026/randall-997d";

/**
 * Big Unstoppable Project vote banner at the very top of the landing page.
 * It replaced the Arguing with Strangers album strip on Dec 16, 2026.
 * The standing is a snapshot read live off Randall's Unstoppable page the
 * day the banner was built: currently 2nd in his group. The whole banner
 * is the link, and the button and the QR code go to the same ballot.
 */
export function UnstoppableBanner() {
  return (
    <section className="border-b-2 border-primary bg-surface px-[8vw] py-10 max-md:px-[6vw]">
      <a
        href={UNSTOPPABLE_VOTE_URL}
        target="_blank"
        rel="noreferrer"
        className="group mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-10 gap-y-6"
      >
        <span className="block min-w-64 flex-1 text-center md:text-left">
          <span className="block font-mono text-[11px] font-bold tracking-[0.3em] text-accent uppercase">
            Unstoppable Project · Currently 2nd in his group
          </span>
          <span className="font-display mt-3 block text-5xl leading-none font-bold text-fg max-md:text-4xl">
            VOTE FOR <span className="text-primary">RANDALL</span>
          </span>
          <span className="mt-4 block text-[15px] leading-relaxed text-muted">
            Legend… wait for it… ary takes ten seconds and costs zero dollars, which
            is exactly his price point. Suit up, scan the code or smash the button,
            and put the man in Rolling Stone.
          </span>
          <span className="mt-3 block font-mono text-[12px] leading-relaxed text-dim">
            Voting is free. One vote per person per day. Top 20 voting ends
            December 23, 2026.
          </span>
          <span className="mt-5 inline-block border border-primary bg-primary px-6 py-3 font-mono text-[13px] font-bold tracking-[0.2em] text-ink uppercase transition-colors group-hover:bg-transparent group-hover:text-primary">
            Vote now, it is free →
          </span>
        </span>
        <span className="block shrink-0 border border-primary/40 bg-fg p-3">
          <img
            src="/unstoppable-vote-qr.svg"
            alt="QR code linking to Randall Gossett's Unstoppable Project voting page"
            className="block size-36 max-md:size-28"
          />
          <span className="mt-2 block text-center font-mono text-[10px] font-bold tracking-[0.18em] text-ink uppercase">
            Scan to vote
          </span>
        </span>
      </a>
    </section>
  );
}
