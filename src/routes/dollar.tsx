import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import {
  dollarAffiliate,
  dollarCheckout,
  dollarCheckoutCopy,
  dollarDoors,
  dollarFinePrint,
  dollarMath,
  dollarMoney,
  dollarPage,
  dollarWho,
  skipBusinessUrl,
  type DollarSection,
} from "@/content/dollar";

export const Route = createFileRoute("/dollar")({
  component: DollarPage,
  head: () => ({
    meta: [
      { title: "Unfuck the World for a Dollar — Extropy Engine" },
      {
        name: "description",
        content:
          "Unfuck the World for a Dollar: $1 a month, not a charity, not an investment. Ten thousand of them fund the Extropy Engine. The math is public. Come break it.",
      },
      { property: "og:title", content: "Unfuck the World for a Dollar — Extropy Engine" },
      {
        property: "og:description",
        content:
          "Unfuck the World for a Dollar: $1 a month, not a charity, not an investment. Ten thousand of them fund the Extropy Engine. The math is public. Come break it.",
      },
    ],
  }),
});

function Section({ section }: { section: DollarSection }) {
  return (
    <section className="space-y-4 pt-4">
      <h2 className="font-display text-2xl tracking-[0.04em] text-fg">{section.heading}</h2>
      {section.paragraphs.map((p) => (
        <p key={p.slice(0, 32)}>{p}</p>
      ))}
    </section>
  );
}

function CheckoutButton({ url, label }: { url: string; label: string }) {
  if (url) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noreferrer"
        className="inline-block bg-primary px-5 py-3 text-[12px] font-semibold tracking-[0.14em] text-ink uppercase transition-opacity hover:opacity-85"
      >
        {label}
      </a>
    );
  }
  return (
    <button
      type="button"
      disabled
      aria-disabled="true"
      className="inline-block cursor-not-allowed border border-primary/25 px-5 py-3 text-[12px] font-semibold tracking-[0.14em] text-dim uppercase"
    >
      {label}
    </button>
  );
}

function CheckoutCard({
  name,
  rail,
  body,
  button,
  url,
  badge,
}: {
  name: string;
  rail: string;
  body: string;
  button: string;
  url: string;
  badge?: string;
}) {
  return (
    <article className="space-y-3 border border-primary/18 px-5 py-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-xl tracking-[0.03em] text-fg">{name}</h3>
        <span className="font-mono text-[11px] tracking-[0.12em] text-primary uppercase">
          {badge ? `${badge} · ` : ""}
          {rail}
        </span>
      </div>
      <p>{body}</p>
      <CheckoutButton url={url} label={button} />
    </article>
  );
}

function SupporterCounter() {
  const [count, setCount] = useState<number | null>(null);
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
  // Randall, Dec 11, 2026: the counter stays hidden while the count is
  // small. It returns on its own the moment the count reaches 10.
  if (count === null || count < 10) return null;
  return (
    <>
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border border-primary/18 px-5 py-4">
        <span className="font-display text-3xl tracking-[0.03em] text-fg">{count}</span>
        <span>
          {count === 1 ? "supporter is in." : "supporters are in."} Ten thousand is one rung. The ladder does not top out.
        </span>
      </div>
      <p className="text-[13px] text-dim">
        Early supporters keep their number. The first 100 are Founding Supporters.{" "}
        <Link to="/supporters" className="text-primary hover:underline">
          See the wall →
        </Link>
      </p>
    </>
  );
}

function OneTimeCounter() {
  const [total, setTotal] = useState<number | null>(null);
  useEffect(() => {
    let live = true;
    fetch("/onetime-count.json", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (live && d && typeof d.total_dollars === "number") setTotal(d.total_dollars);
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);
  // Randall, Dec 12, 2026: the one-time tally stays hidden until it
  // reaches $10, same gate as the supporter counter. It returns on its
  // own the moment the total reaches 10.
  if (total === null || total < 10) return null;
  return (
    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border border-primary/18 px-5 py-4">
      <span className="font-display text-3xl tracking-[0.03em] text-fg">${total}</span>
      <span>given one time through the Side Door, no subscriptions attached.</span>
    </div>
  );
}

function DollarPage() {
  const checkoutLive = Boolean(dollarCheckout.monthlyAchUrl || dollarCheckout.yearlyCardUrl);
  return (
    <SiteShell>
      <article className="mx-auto max-w-2xl px-6 py-14 md:px-8 md:py-20">
        <div className="mb-3 text-[11px] tracking-[0.28em] text-primary uppercase">{dollarPage.kicker}</div>
        <h1 className="font-display mb-8 text-[clamp(28px,4vw,46px)] leading-[1.15] tracking-[0.03em]">
          {dollarPage.title}
        </h1>
        <div className="space-y-5 text-[15px] leading-[1.8] text-muted">
          <p>
            {dollarPage.leadBefore}
            <Link to="/math" className="text-primary hover:underline">
              {dollarPage.leadLinkText}
            </Link>
            {dollarPage.leadAfter}
          </p>
          <div>
            <CheckoutButton url={skipBusinessUrl} label="Talk to an AI about the Engine" />
          </div>
          <Section section={dollarWho} />
          <Section section={dollarMoney} />
          <Section section={dollarMath} />
          <section className="space-y-4 pt-4">
            <h2 className="font-display text-2xl tracking-[0.04em] text-fg">{dollarCheckoutCopy.heading}</h2>
            <p>{dollarCheckoutCopy.lead}</p>
            <SupporterCounter />
            <OneTimeCounter />
            <div className="space-y-4">
              <CheckoutCard
                name={dollarCheckoutCopy.monthly.name}
                rail={dollarCheckoutCopy.monthly.rail}
                body={dollarCheckoutCopy.monthly.body}
                button={dollarCheckoutCopy.monthly.button}
                url={dollarCheckout.monthlyAchUrl}
                badge="Main door"
              />
              <CheckoutCard
                name={dollarCheckoutCopy.yearly.name}
                rail={dollarCheckoutCopy.yearly.rail}
                body={dollarCheckoutCopy.yearly.body}
                button={dollarCheckoutCopy.yearly.button}
                url={dollarCheckout.yearlyCardUrl}
              />
              <CheckoutCard
                name={dollarCheckoutCopy.sideDoor.name}
                rail={dollarCheckoutCopy.sideDoor.rail}
                body={dollarCheckoutCopy.sideDoor.body}
                button={dollarCheckoutCopy.sideDoor.button}
                url={dollarCheckout.sideDoorUrl}
              />
            </div>
            {checkoutLive ? null : <p className="text-dim">{dollarCheckoutCopy.pending}</p>}
          </section>
          <section className="space-y-4 pt-4">
            <h2 className="font-display text-2xl tracking-[0.04em] text-fg">{dollarAffiliate.heading}</h2>
            {dollarAffiliate.paragraphs.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
            <CheckoutButton url={skipBusinessUrl} label={dollarAffiliate.button} />
          </section>
          <Section section={dollarFinePrint} />
          <Section section={dollarDoors} />
          <p>
            <a
              href={dollarPage.spotifyArtist}
              target="_blank"
              rel="noreferrer"
              className="text-primary hover:underline"
            >
              Lladnaros on Spotify →
            </a>
          </p>
        </div>
      </article>
    </SiteShell>
  );
}
