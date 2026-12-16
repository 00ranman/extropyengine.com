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
 * QR code for the vote URL above, inlined as SVG path data (dark modules
 * as horizontal runs on a 41x41 grid) so the banner never depends on a
 * separate image asset being deployed. Extracted from Randall's own QR
 * image and verified to decode to the vote URL.
 */
const UNSTOPPABLE_QR_PATH =
  "M0 0h7v1h-7zM8 0h2v1h-2zM11 0h1v1h-1zM13 0h1v1h-1zM16 0h2v1h-2zM19 0h1v1h-1zM21 0h1v1h-1zM24 0h1v1h-1zM26 0h2v1h-2zM29 0h3v1h-3zM34 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM8 1h1v1h-1zM10 1h1v1h-1zM16 1h1v1h-1zM18 1h2v1h-2zM21 1h2v1h-2zM27 1h2v1h-2zM30 1h1v1h-1zM34 1h1v1h-1zM40 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM10 2h1v1h-1zM15 2h1v1h-1zM19 2h1v1h-1zM21 2h2v1h-2zM26 2h1v1h-1zM30 2h2v1h-2zM34 2h1v1h-1zM36 2h3v1h-3zM40 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h2v1h-2zM12 3h2v1h-2zM16 3h2v1h-2zM19 3h1v1h-1zM21 3h3v1h-3zM25 3h1v1h-1zM29 3h3v1h-3zM34 3h1v1h-1zM36 3h3v1h-3zM40 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM8 4h1v1h-1zM11 4h2v1h-2zM14 4h2v1h-2zM19 4h2v1h-2zM23 4h1v1h-1zM27 4h2v1h-2zM30 4h1v1h-1zM34 4h1v1h-1zM36 4h3v1h-3zM40 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h1v1h-1zM10 5h1v1h-1zM13 5h1v1h-1zM18 5h1v1h-1zM23 5h3v1h-3zM27 5h1v1h-1zM30 5h2v1h-2zM34 5h1v1h-1zM40 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h1v1h-1zM24 6h1v1h-1zM26 6h1v1h-1zM28 6h1v1h-1zM30 6h1v1h-1zM32 6h1v1h-1zM34 6h7v1h-7zM9 7h1v1h-1zM11 7h2v1h-2zM15 7h1v1h-1zM19 7h1v1h-1zM22 7h4v1h-4zM29 7h4v1h-4zM3 8h1v1h-1zM6 8h1v1h-1zM10 8h1v1h-1zM13 8h2v1h-2zM16 8h2v1h-2zM19 8h1v1h-1zM21 8h4v1h-4zM27 8h1v1h-1zM31 8h2v1h-2zM35 8h3v1h-3zM39 8h2v1h-2zM1 9h1v1h-1zM4 9h2v1h-2zM7 9h1v1h-1zM12 9h1v1h-1zM14 9h2v1h-2zM17 9h4v1h-4zM22 9h1v1h-1zM25 9h2v1h-2zM28 9h1v1h-1zM32 9h1v1h-1zM34 9h2v1h-2zM37 9h2v1h-2zM40 9h1v1h-1zM2 10h3v1h-3zM6 10h1v1h-1zM10 10h1v1h-1zM12 10h2v1h-2zM15 10h2v1h-2zM18 10h5v1h-5zM24 10h2v1h-2zM28 10h4v1h-4zM33 10h1v1h-1zM36 10h3v1h-3zM1 11h2v1h-2zM7 11h1v1h-1zM10 11h1v1h-1zM12 11h1v1h-1zM15 11h1v1h-1zM17 11h2v1h-2zM22 11h5v1h-5zM28 11h1v1h-1zM33 11h1v1h-1zM38 11h1v1h-1zM1 12h2v1h-2zM6 12h2v1h-2zM10 12h1v1h-1zM14 12h1v1h-1zM16 12h2v1h-2zM24 12h6v1h-6zM31 12h1v1h-1zM34 12h1v1h-1zM37 12h1v1h-1zM39 12h1v1h-1zM0 13h1v1h-1zM2 13h4v1h-4zM10 13h7v1h-7zM18 13h1v1h-1zM20 13h1v1h-1zM22 13h1v1h-1zM24 13h1v1h-1zM27 13h1v1h-1zM29 13h1v1h-1zM33 13h3v1h-3zM39 13h1v1h-1zM0 14h1v1h-1zM2 14h1v1h-1zM5 14h2v1h-2zM8 14h1v1h-1zM11 14h1v1h-1zM13 14h1v1h-1zM15 14h1v1h-1zM17 14h4v1h-4zM22 14h1v1h-1zM27 14h4v1h-4zM32 14h1v1h-1zM34 14h1v1h-1zM36 14h2v1h-2zM39 14h2v1h-2zM0 15h3v1h-3zM4 15h1v1h-1zM8 15h4v1h-4zM13 15h3v1h-3zM17 15h3v1h-3zM21 15h1v1h-1zM23 15h2v1h-2zM26 15h1v1h-1zM28 15h4v1h-4zM34 15h1v1h-1zM39 15h2v1h-2zM1 16h1v1h-1zM3 16h4v1h-4zM8 16h1v1h-1zM10 16h5v1h-5zM16 16h1v1h-1zM18 16h2v1h-2zM24 16h1v1h-1zM26 16h2v1h-2zM29 16h1v1h-1zM31 16h1v1h-1zM35 16h1v1h-1zM37 16h1v1h-1zM0 17h2v1h-2zM3 17h1v1h-1zM5 17h1v1h-1zM8 17h4v1h-4zM13 17h2v1h-2zM16 17h5v1h-5zM24 17h2v1h-2zM28 17h1v1h-1zM34 17h2v1h-2zM38 17h3v1h-3zM1 18h4v1h-4zM6 18h4v1h-4zM11 18h2v1h-2zM18 18h2v1h-2zM21 18h2v1h-2zM26 18h1v1h-1zM30 18h1v1h-1zM33 18h1v1h-1zM36 18h2v1h-2zM39 18h2v1h-2zM0 19h1v1h-1zM10 19h1v1h-1zM12 19h1v1h-1zM16 19h3v1h-3zM26 19h7v1h-7zM34 19h2v1h-2zM39 19h2v1h-2zM0 20h1v1h-1zM2 20h10v1h-10zM17 20h6v1h-6zM24 20h1v1h-1zM26 20h1v1h-1zM28 20h4v1h-4zM33 20h3v1h-3zM38 20h1v1h-1zM40 20h1v1h-1zM0 21h3v1h-3zM7 21h1v1h-1zM9 21h1v1h-1zM15 21h1v1h-1zM21 21h1v1h-1zM23 21h1v1h-1zM30 21h1v1h-1zM32 21h1v1h-1zM34 21h1v1h-1zM37 21h4v1h-4zM0 22h3v1h-3zM4 22h1v1h-1zM6 22h6v1h-6zM15 22h1v1h-1zM17 22h1v1h-1zM19 22h3v1h-3zM24 22h2v1h-2zM29 22h1v1h-1zM31 22h2v1h-2zM35 22h1v1h-1zM38 22h2v1h-2zM1 23h2v1h-2zM8 23h3v1h-3zM12 23h1v1h-1zM14 23h10v1h-10zM27 23h2v1h-2zM32 23h4v1h-4zM37 23h2v1h-2zM1 24h1v1h-1zM4 24h3v1h-3zM8 24h1v1h-1zM11 24h5v1h-5zM24 24h1v1h-1zM28 24h2v1h-2zM32 24h1v1h-1zM34 24h2v1h-2zM37 24h1v1h-1zM40 24h1v1h-1zM0 25h1v1h-1zM3 25h1v1h-1zM5 25h1v1h-1zM7 25h1v1h-1zM9 25h3v1h-3zM13 25h1v1h-1zM15 25h2v1h-2zM18 25h1v1h-1zM20 25h1v1h-1zM22 25h3v1h-3zM26 25h1v1h-1zM29 25h3v1h-3zM35 25h1v1h-1zM37 25h1v1h-1zM39 25h1v1h-1zM3 26h2v1h-2zM6 26h2v1h-2zM9 26h2v1h-2zM14 26h1v1h-1zM17 26h3v1h-3zM21 26h3v1h-3zM25 26h2v1h-2zM28 26h2v1h-2zM32 26h1v1h-1zM34 26h2v1h-2zM40 26h1v1h-1zM0 27h3v1h-3zM5 27h1v1h-1zM7 27h4v1h-4zM12 27h1v1h-1zM14 27h3v1h-3zM18 27h2v1h-2zM22 27h1v1h-1zM24 27h7v1h-7zM32 27h2v1h-2zM35 27h1v1h-1zM39 27h1v1h-1zM3 28h2v1h-2zM6 28h1v1h-1zM8 28h3v1h-3zM12 28h1v1h-1zM15 28h1v1h-1zM17 28h4v1h-4zM24 28h2v1h-2zM28 28h2v1h-2zM32 28h1v1h-1zM39 28h2v1h-2zM1 29h1v1h-1zM4 29h2v1h-2zM8 29h1v1h-1zM10 29h1v1h-1zM12 29h1v1h-1zM18 29h2v1h-2zM21 29h4v1h-4zM26 29h2v1h-2zM29 29h1v1h-1zM31 29h1v1h-1zM33 29h1v1h-1zM35 29h1v1h-1zM37 29h2v1h-2zM40 29h1v1h-1zM0 30h1v1h-1zM4 30h5v1h-5zM11 30h2v1h-2zM14 30h3v1h-3zM19 30h1v1h-1zM21 30h1v1h-1zM23 30h4v1h-4zM29 30h1v1h-1zM31 30h2v1h-2zM36 30h1v1h-1zM39 30h2v1h-2zM2 31h2v1h-2zM10 31h2v1h-2zM13 31h3v1h-3zM17 31h2v1h-2zM23 31h1v1h-1zM27 31h3v1h-3zM31 31h3v1h-3zM36 31h2v1h-2zM0 32h1v1h-1zM3 32h1v1h-1zM6 32h2v1h-2zM10 32h2v1h-2zM14 32h1v1h-1zM16 32h4v1h-4zM21 32h4v1h-4zM28 32h1v1h-1zM31 32h6v1h-6zM38 32h2v1h-2zM8 33h1v1h-1zM11 33h2v1h-2zM15 33h3v1h-3zM19 33h1v1h-1zM21 33h2v1h-2zM25 33h2v1h-2zM28 33h1v1h-1zM31 33h2v1h-2zM36 33h1v1h-1zM38 33h1v1h-1zM40 33h1v1h-1zM0 34h7v1h-7zM10 34h1v1h-1zM12 34h1v1h-1zM16 34h2v1h-2zM19 34h2v1h-2zM22 34h1v1h-1zM24 34h1v1h-1zM26 34h1v1h-1zM29 34h1v1h-1zM32 34h1v1h-1zM34 34h1v1h-1zM36 34h1v1h-1zM39 34h1v1h-1zM0 35h1v1h-1zM6 35h1v1h-1zM9 35h1v1h-1zM11 35h1v1h-1zM13 35h4v1h-4zM20 35h3v1h-3zM24 35h6v1h-6zM31 35h2v1h-2zM36 35h4v1h-4zM0 36h1v1h-1zM2 36h3v1h-3zM6 36h1v1h-1zM12 36h1v1h-1zM16 36h2v1h-2zM20 36h1v1h-1zM22 36h1v1h-1zM24 36h1v1h-1zM32 36h6v1h-6zM40 36h1v1h-1zM0 37h1v1h-1zM2 37h3v1h-3zM6 37h1v1h-1zM8 37h2v1h-2zM13 37h5v1h-5zM19 37h3v1h-3zM23 37h3v1h-3zM29 37h1v1h-1zM32 37h3v1h-3zM36 37h1v1h-1zM38 37h1v1h-1zM0 38h1v1h-1zM2 38h3v1h-3zM6 38h1v1h-1zM15 38h1v1h-1zM18 38h1v1h-1zM22 38h1v1h-1zM24 38h2v1h-2zM30 38h2v1h-2zM36 38h2v1h-2zM40 38h1v1h-1zM0 39h1v1h-1zM6 39h1v1h-1zM11 39h2v1h-2zM14 39h2v1h-2zM18 39h1v1h-1zM20 39h1v1h-1zM24 39h1v1h-1zM26 39h1v1h-1zM29 39h2v1h-2zM32 39h2v1h-2zM35 39h1v1h-1zM37 39h1v1h-1zM39 39h1v1h-1zM0 40h7v1h-7zM9 40h5v1h-5zM15 40h1v1h-1zM20 40h2v1h-2zM24 40h1v1h-1zM26 40h1v1h-1zM28 40h2v1h-2zM32 40h1v1h-1zM35 40h2v1h-2zM39 40h1v1h-1z";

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
          <svg
            viewBox="0 0 41 41"
            role="img"
            aria-label="QR code linking to Randall Gossett's Unstoppable Project voting page"
            className="block size-36 max-md:size-28"
          >
            <rect width="41" height="41" fill="#fff" />
            <path d={UNSTOPPABLE_QR_PATH} fill="#000" />
          </svg>
          <span className="mt-2 block text-center font-mono text-[10px] font-bold tracking-[0.18em] text-ink uppercase">
            Scan to vote
          </span>
        </span>
      </a>
    </section>
  );
}
