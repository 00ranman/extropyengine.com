import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteShell } from "@/components/site-shell";
import { Btn } from "@/components/ui-bits";

const VOTE_URL = "https://unstoppable-project.org/2026/randall-997d";

// Voting opens December 14, 2026 at 10 AM Pacific = 18:00 UTC.
const VOTE_OPENS_MS = Date.parse("2026-12-14T18:00:00Z");

function pad(n: number) {
  return String(Math.max(0, n)).padStart(2, "0");
}

function Countdown() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  if (now !== null && now >= VOTE_OPENS_MS) {
    return (
      <div className="mt-10 border border-primary/18 px-5 py-5">
        <p className="font-mono text-[11px] tracking-[0.14em] text-dim uppercase">
          Voting is open now
        </p>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">
          The ballot is live. The button below and the code beside it both go to the same
          place.
        </p>
      </div>
    );
  }

  const diff = now === null ? null : VOTE_OPENS_MS - now;
  const days = diff === null ? "--" : String(Math.floor(diff / 86_400_000));
  const hours = diff === null ? "--" : pad(Math.floor(diff / 3_600_000) % 24);
  const minutes = diff === null ? "--" : pad(Math.floor(diff / 60_000) % 60);
  const seconds = diff === null ? "--" : pad(Math.floor(diff % 60_000 / 1000));

  const cells: { value: string; label: string }[] = [
    { value: days, label: "Days" },
    { value: hours, label: "Hours" },
    { value: minutes, label: "Minutes" },
    { value: seconds, label: "Seconds" },
  ];

  return (
    <div className="mt-10 border border-primary/18 px-5 py-5">
      <p className="font-mono text-[11px] tracking-[0.14em] text-dim uppercase">
        Voting opens in
      </p>
      <div className="mt-3 flex flex-wrap gap-6">
        {cells.map((c) => (
          <div key={c.label}>
            <p className="font-display text-4xl text-fg tabular-nums">{c.value}</p>
            <p className="mt-1 font-mono text-[11px] tracking-[0.14em] text-dim uppercase">
              {c.label}
            </p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-[15px] leading-relaxed text-muted">
        December 14, 2026 at 10 AM Pacific, noon Central.
      </p>
    </div>
  );
}

export const Route = createFileRoute("/unstoppable")({
  component: UnstoppablePage,
  head: () => ({
    meta: [
      { title: "The Unstoppable Project: Vote for Randall Gossett | Extropy Engine" },
      {
        name: "description",
        content:
          "Randall Gossett entered the Unstoppable Project, a public competition with a $20,000 prize. Voting opens December 14, 2026 and costs nothing. This page has the ballot link, the QR code, and where the money goes if he wins.",
      },
      {
        property: "og:title",
        content: "The Unstoppable Project: Vote for Randall Gossett",
      },
      {
        property: "og:description",
        content:
          "Voting opens December 14, 2026 at 10 AM Pacific. It costs nothing. The prize money splits the way real work splits: part to the build, part to keeping the lights on while the protocol gets its first real test.",
      },
    ],
  }),
});

const links: { label: string; href: string; note: string }[] = [
  {
    label: "Vote",
    href: VOTE_URL,
    note: "His profile at the Unstoppable Project. This is the ballot. Voting costs nothing.",
  },
  {
    label: "The dollar",
    href: "https://extropyengine.com/dollar",
    note: "A dollar a month of voluntary funding for the test. It buys nothing and unlocks nothing. It is not a donation, because Extropy Engine is a company, an LLC, not a nonprofit, and it is not an investment. The spec is free either way.",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/ranman42",
    note: "Randall Gossett, the personal profile.",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/decentframework",
    note: "The music and the build, in short form.",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@Lladnaros",
    note: "Lladnaros. Songs that teach systems theory and do not admit it up front.",
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@lladnaros",
    note: "Same songs, shorter attention span.",
  },
  {
    label: "X",
    href: "https://x.com/lladnaros",
    note: "Where the arguing happens in public.",
  },
];

function UnstoppablePage() {
  return (
    <SiteShell>
      <section className="px-[8vw] py-16 max-md:px-[6vw] max-md:py-12">
        <div className="mx-auto max-w-3xl">
          <p className="text-[11px] tracking-[0.28em] text-primary uppercase">
            The Unstoppable Project
          </p>
          <h1 className="font-display mt-3 text-[clamp(28px,5vw,46px)] leading-[1.1] tracking-[0.03em] text-fg">
            He entered a competition
          </h1>
          <p className="mt-5 text-[15px] leading-relaxed text-muted">
            Randall Gossett entered the Unstoppable Project, a public competition. People
            vote, somebody wins, and the prize is $20,000. Voting opens on December 14,
            2026 at 10 AM Pacific, which is noon Central. Voting costs nothing. It takes
            less time than reading this page.
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            This page exists for one reason: so the link, the QR code, and the reason to
            bother are all in one place when the voting opens.
          </p>

          <Countdown />

          <div className="mt-10 flex flex-wrap items-start gap-8">
            <div className="max-w-sm">
              <div className="bg-white p-5">
                <img
                  src="/unstoppable-qr.svg"
                  alt="QR code linking to Randall Gossett's Unstoppable Project profile"
                  width={296}
                  height={296}
                  className="block h-auto w-full"
                />
              </div>
              <p className="mt-3 font-mono text-[11px] tracking-[0.14em] text-dim uppercase">
                Scan to go straight to the ballot
              </p>
            </div>
            <div className="min-w-56 flex-1 space-y-4">
              <p className="text-[15px] leading-relaxed text-muted">
                On a computer instead of a phone? The button does the same thing the code
                does. Both land on his profile at the Unstoppable Project, which is where
                the vote happens.
              </p>
              <Btn href={VOTE_URL} primary external>
                Vote for Randall
              </Btn>
            </div>
          </div>

          <div className="mt-14 space-y-4">
            <h2 className="font-display text-2xl tracking-[0.04em] text-fg">
              Where the $20,000 goes if he wins
            </h2>
            <p className="text-[15px] leading-relaxed text-muted">
              It splits the way real work splits. Part of it goes to the build: node box
              prototypes, and paying people to help test the network in the open. Part of
              it goes to the unglamorous stuff nobody puts in the pitch: equipment,
              subscriptions, advertising, and the monthly overhead of keeping a company
              running while the protocol gets its first real test.
            </p>
            <p className="text-[15px] leading-relaxed text-muted">
              None of it changes who can read the spec. The Extropy Engine spec stays free
              for anyone, win or lose, voter or not. The money keeps the lights on and the
              work moving. That is the whole pitch.
            </p>
          </div>

          <div className="mt-14 space-y-4">
            <h2 className="font-display text-2xl tracking-[0.04em] text-fg">
              Who is asking
            </h2>
            <p className="text-[15px] leading-relaxed text-muted">
              Randall Gossett installs pet containment systems in yards all over Texas for
              a living. Off the clock he wrote 21 papers and a book nobody assigned him,
              because he got obsessed with why coordination between people keeps breaking
              the same way. The Extropy Engine is what came out of that: an open protocol
              for local work, where finished work leaves a signed public receipt instead of
              a rating inside somebody else&apos;s app.
            </p>
          </div>

          <div className="mt-14">
            <h2 className="font-display text-2xl tracking-[0.04em] text-fg">The links</h2>
            <div className="mt-6 space-y-4">
              {links.map((l) => (
                <div key={l.label} className="border border-primary/18 px-5 py-4">
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-[12px] font-bold tracking-[0.18em] text-primary uppercase hover:underline"
                  >
                    {l.label}
                  </a>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{l.note}</p>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-12 text-[15px] leading-relaxed text-muted">
            December 14, 2026, 10 AM Pacific. If you vote, thank you. If you do not, the
            spec is still free and the test still runs. One of those outcomes involves
            $20,000 of prototypes and paid testing, and he would prefer that one.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Btn href={VOTE_URL} primary external>
              Vote for Randall
            </Btn>
            <Btn href="/dollar">Fund the test instead</Btn>
            <Btn href="/pockets">What a pocket is</Btn>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
