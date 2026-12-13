import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";

export const Route = createFileRoute("/supporters")({
  component: SupportersPage,
  head: () => ({
    meta: [
      { title: "Supporters: the Founding Wall — Extropy Engine" },
      {
        name: "description",
        content:
          "The public wall of Extropy Engine supporters, by number only. The first 100 are Founding Supporters. Everything is free; the dollar funds the work.",
      },
      { property: "og:title", content: "Supporters — Extropy Engine" },
      {
        property: "og:description",
        content:
          "The public wall of Extropy Engine supporters, by number only. Every supporter keeps their number. The first 100 are Founding Supporters. Everything here is free either way; the dollar funds the work.",
      },
    ],
  }),
});

function useSupporterCount() {
  // The initial values mirror public/supporter-count.json (count 1,
  // updated 2026-11-19) so the count and the wall are baked into the
  // served HTML instead of appearing only after the fetch. The effect
  // below still refreshes both live.
  const [state, setState] = useState<{ count: number; updated: string }>({
    count: 1,
    updated: "2026-11-19T06:15:00Z",
  });
  useEffect(() => {
    let live = true;
    fetch("/supporter-count.json", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (live && d && typeof d.count === "number") {
          setState({
            count: d.count,
            updated: typeof d.updated === "string" ? d.updated : "2026-11-19T06:15:00Z",
          });
        }
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);
  return state;
}

function useOneTimeTotal() {
  const [total, setTotal] = useState<number>(0);
  useEffect(() => {
    let live = true;
    fetch("/onetime-count.json", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (live && d && typeof d.total_dollars === "number") {
          setTotal(d.total_dollars);
        }
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);
  return total;
}

function formatDate(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function NumberGrid({ from, to }: { from: number; to: number }) {
  const numbers: number[] = [];
  for (let n = from; n <= to; n += 1) numbers.push(n);
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {numbers.map((n) => (
        <div key={n} className="border border-primary/18 px-4 py-3">
          <div className="font-mono text-[10px] tracking-[0.18em] text-dim uppercase">Supporter</div>
          <div className="font-display text-2xl tracking-[0.03em] text-fg">#{n}</div>
        </div>
      ))}
    </div>
  );
}

function FoundingGrid({ count }: { count: number }) {
  const slots: number[] = [];
  for (let n = 1; n <= 100; n += 1) slots.push(n);
  return (
    <div className="grid grid-cols-4 gap-2 sm:grid-cols-5">
      {slots.map((n) => {
        const filled = n <= count;
        return (
          <div
            key={n}
            className={filled ? "border border-primary/18 px-3 py-2" : "border border-primary/8 px-3 py-2 opacity-60"}
          >
            <div className="font-mono text-[9px] tracking-[0.18em] text-dim uppercase">
              {filled ? "Supporter" : "Open"}
            </div>
            <div className={`font-display text-lg tracking-[0.03em] ${filled ? "text-fg" : "text-dim"}`}>#{n}</div>
          </div>
        );
      })}
    </div>
  );
}

function Wall({ count }: { count: number }) {
  if (count <= 0) {
    return <p>Nobody is on the wall yet. Number 1 is open.</p>;
  }
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <h2 className="font-display text-2xl tracking-[0.04em] text-fg">Founding Supporters</h2>
        <p>The first 100 numbers. When the count passes 100, this section is full and stays full.</p>
        <FoundingGrid count={count} />
      </section>
      {count > 100 ? (
        <section className="space-y-4">
          <h2 className="font-display text-2xl tracking-[0.04em] text-fg">Supporters</h2>
          <NumberGrid from={101} to={count} />
        </section>
      ) : null}
    </div>
  );
}

function SupportersPage() {
  const { count, updated } = useSupporterCount();
  const oneTimeTotal = useOneTimeTotal();
  return (
    <SiteShell>
      <article className="mx-auto max-w-2xl px-6 py-14 md:px-8 md:py-20">
        <div className="mb-3 text-[11px] tracking-[0.28em] text-primary uppercase">The Wall</div>
        <h1 className="font-display mb-8 text-[clamp(28px,4vw,46px)] leading-[1.15] tracking-[0.03em]">
          Supporters
        </h1>
        <div className="space-y-5 text-[15px] leading-[1.8] text-muted">
          <p>
            Every supporter gets a number when they come in, in the order they came in, and the number stays
            theirs. No names on this wall. The number is the record.
          </p>
          <p>
            A number is not a perk and it buys nothing. Everything on this site is free whether your number is
            up here or not. The dollar does not gate a single page, paper, or song. It funds the work so the
            work can stay free.
          </p>
          {/* Counter hidden under 10 supporters (Randall, Dec 11, 2026);
              it returns on its own at 10. */}
          {count >= 10 && (
            <p className="font-mono text-[12px] tracking-[0.14em] text-dim uppercase">
              {count} supporter{count === 1 ? "" : "s"} on the wall · Count updated {formatDate(updated)}
            </p>
          )}
          {/* One-time tally hidden under $10 (Randall, Dec 12, 2026);
              it returns on its own at 10. */}
          {oneTimeTotal >= 10 && (
            <p className="font-mono text-[12px] tracking-[0.14em] text-dim uppercase">
              Plus ${oneTimeTotal} given one time through the Side Door
            </p>
          )}
          <Wall count={count} />
          <p>
            The ladder runs ten, a hundred, ten thousand, a million, and it does not top out. If you want a number, it is one dollar a month.
          </p>
          <p>
            <Link to="/dollar" className="text-primary hover:underline">
              Get your number →
            </Link>
          </p>
        </div>
      </article>
    </SiteShell>
  );
}
