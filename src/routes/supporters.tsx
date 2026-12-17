import { usePublicTotal } from "@/lib/use-public-total";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";

export const Route = createFileRoute("/supporters")({
  component: SupportersPage,
  head: () => ({
    meta: [
      { title: "Supporters | Extropy Engine" },
      {
        name: "description",
        content:
          "The public count starts at ten. Every contribution funds the work. Everything is free either way.",
      },
      { property: "og:title", content: "Supporters | Extropy Engine" },
      {
        property: "og:description",
        content:
          "The public count starts at ten. Every contribution funds the work. Everything is free either way.",
      },
    ],
  }),
});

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

function SupportersPage() {
  const supporters = usePublicTotal("supporters");
  const oneTime = usePublicTotal("oneTime");
  return (
    <SiteShell>
      <article className="mx-auto max-w-2xl px-6 py-14 md:px-8 md:py-20">
        <div className="mb-3 text-[11px] tracking-[0.28em] text-primary uppercase">The Wall</div>
        <h1 className="font-display mb-8 text-[clamp(28px,4vw,46px)] leading-[1.15] tracking-[0.03em]">
          Supporters
        </h1>
        <div className="space-y-5 text-[15px] leading-[1.8] text-muted">
          <p>
            I keep the numbers off this wall until there are ten of us. After that, it’s one number per
            supporter, in the order we showed up. No names.
          </p>
          <p>
            Your number tells you when you got here. It tells me absolutely nothing about how well you fix a
            gate. Standing comes from the work.
          </p>
          {supporters && (
            <section className="space-y-4">
              <h2 className="font-brand text-2xl text-fg">
                {supporters.value.toLocaleString("en-US")} supporters
              </h2>
              {supporters.updated && <p className="text-sm">Updated {formatDate(supporters.updated)}</p>}
              <h3 className="text-fg">Founding supporters</h3>
              <NumberGrid from={1} to={Math.min(100, supporters.value)} />
              {supporters.value > 100 && (
                <>
                  <h3 className="text-fg">Supporters after the first hundred</h3>
                  <NumberGrid from={101} to={supporters.value} />
                </>
              )}
            </section>
          )}
          {oneTime && (
            <p>${oneTime.value.toLocaleString("en-US")} in one-time contributions through the Side Door.</p>
          )}
          <p>
            <Link to="/dollar" className="font-bold text-primary hover:underline">
              See the work and where the dollar goes →
            </Link>
          </p>
        </div>
      </article>
    </SiteShell>
  );
}
