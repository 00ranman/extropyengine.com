import { useState, type ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Share2, Clipboard, ArrowDown } from "lucide-react";
import { SiteShell } from "@/components/site-shell";
import { Btn } from "@/components/ui-bits";
import {
  dollarCheckout,
  skipBusinessUrl,
  dollarLinks,
  dollarPage as page,
  dollarReports,
  type DollarReport,
} from "@/content/dollar";
import { usePublicTotal } from "@/lib/use-public-total";

export const Route = createFileRoute("/dollar")({
  component: DollarPage,
  head: () => ({
    meta: [
      { title: page.title + " | Extropy Engine" },
      { name: "description", content: page.description },
      { property: "og:title", content: page.title },
      { property: "og:description", content: page.description },
    ],
  }),
});

const linkStyle =
  "font-bold text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent";
const buttonStyle =
  "inline-flex min-h-12 items-center justify-center gap-2 px-4 py-3 text-center text-sm tracking-normal normal-case";
const summaryStyle = "cursor-pointer py-3 font-bold text-fg hover:text-accent";

function Links({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 text-sm">
      {items.map(([label, href]) => (
        <a key={href} href={href} className={linkStyle + " inline-flex min-h-11 items-center py-2"}>
          {label}
        </a>
      ))}
    </div>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section
      id={id}
      aria-labelledby={id + "-title"}
      className="scroll-mt-20 space-y-4 border-t border-primary/25 py-9 md:scroll-mt-32 md:py-12"
    >
      <h2
        id={id + "-title"}
        className="font-brand text-[clamp(24px,4vw,32px)] leading-tight font-bold text-fg"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const asOf = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });

function Report({ entry }: { entry: DollarReport }) {
  return (
    <div className="space-y-3 border-l-2 border-accent bg-accent/5 px-4 py-4">
      <p className="text-sm text-accent">
        <time dateTime={entry.date}>{asOf.format(new Date(entry.date))}</time> · Extropy Engine LLC
      </p>
      <dl className="divide-y divide-accent/20 text-sm">
        <div className="flex items-baseline justify-between gap-3 py-2">
          <dt>Revenue since the company started</dt>
          <dd className="text-lg font-bold text-fg tabular-nums">{usd.format(entry.lifetimeRevenue)}</dd>
        </div>
        <div className="flex items-baseline justify-between gap-3 py-2">
          <dt>Business expenses in {entry.date.slice(0, 4)} so far</dt>
          <dd className="text-lg font-bold text-fg tabular-nums">{usd.format(entry.yearExpenses)}</dd>
        </div>
      </dl>
      {entry.note && <p>{entry.note}</p>}
      {entry.receiptsUrl && (
        <a className={linkStyle} href={entry.receiptsUrl}>
          Check the receipts
        </a>
      )}
    </div>
  );
}

function ShareGate() {
  const [result, setResult] = useState<"idle" | "copied" | "manual">("idle");
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(page.gateUrl);
      setResult("copied");
    } catch {
      setResult("manual");
    }
  }
  async function share() {
    if (navigator.share) {
      try {
        await navigator.share({ title: page.gate.heading, url: page.gateUrl });
        return;
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
      }
    }
    await copyLink();
  }
  return (
    <div>
      <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm font-bold">
        <button
          type="button"
          className="inline-flex min-h-11 items-center gap-2 border border-accent/60 px-4 text-accent hover:bg-accent/10"
          onClick={share}
        >
          <Share2 size={16} aria-hidden="true" /> Send him the gate
        </button>
        <button
          type="button"
          className="inline-flex min-h-11 items-center gap-2 hover:text-fg"
          onClick={copyLink}
        >
          <Clipboard size={16} aria-hidden="true" /> Copy link
        </button>
      </div>
      <div role="status" className="text-sm text-accent">
        {result === "copied" && "Gate link copied."}
        {result === "manual" && (
          <label>
            Copy this link
            <input
              className="mt-2 w-full border border-accent/40 bg-ink p-2 text-fg"
              readOnly
              value={page.gateUrl}
              onFocus={(e) => e.target.select()}
            />
          </label>
        )}
      </div>
    </div>
  );
}

function Checkout() {
  const supporters = usePublicTotal("supporters");
  const oneTime = usePublicTotal("oneTime");
  return (
    <Section id="set-the-dollar" title="Set the dollar">
      <p className="text-sm">
        <strong className="text-fg">{page.terms}</strong> {page.disclosure}
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-3 border border-primary/55 bg-surface p-4">
          <h3 className="font-brand text-xl font-bold text-fg">$1 a month</h3>
          <p className="text-sm font-bold text-primary">U.S. bank account</p>
          <p className="grow text-sm">{page.monthly}</p>
          <Btn href={dollarCheckout.monthlyAchUrl} primary className={buttonStyle}>
            Subscribe for $1 a month
          </Btn>
        </div>
        <div className="flex flex-col gap-3 border border-primary/25 p-4">
          <h3 className="font-brand text-xl font-bold text-fg">$12 a year</h3>
          <p className="text-sm font-bold text-fg">Card accepted</p>
          <p className="grow text-sm">{page.yearly}</p>
          <Btn href={dollarCheckout.yearlyCardUrl} className={buttonStyle}>
            Subscribe for $12 a year
          </Btn>
        </div>
      </div>
      <div className="text-sm">
        <h3 className="font-bold text-fg">The Side Door</h3>
        <a className={linkStyle + " inline-flex min-h-11 items-center"} href={dollarCheckout.sideDoorUrl}>
          Contribute once, pick the dollars
        </a>
        <p>{page.once}</p>
      </div>
      <p className="text-sm">
        Questions about a charge or need to cancel?{" "}
        <a className={linkStyle} href="mailto:ran@extropyengine.com?subject=Extropy%20Engine%20billing">
          Email me.
        </a>
      </p>
      {supporters && (
        <a className={linkStyle} href="/supporters">
          {supporters.value.toLocaleString("en-US")} supporters on the wall
        </a>
      )}
      {oneTime && <p>{usd.format(oneTime.value)} in one-time contributions through the Side Door.</p>}
    </Section>
  );
}

function DollarPage() {
  const [latest, ...archive] = dollarReports;
  return (
    <SiteShell>
      <article className="mx-auto max-w-3xl px-5 pb-20 text-[15px] leading-[1.65] text-muted sm:px-9 md:text-base">
        <div className="space-y-4 pt-6 pb-7 md:pt-12">
          <h1 className="font-brand text-[clamp(32px,6vw,54px)] leading-[1.06] font-extrabold tracking-tight text-fg">
            Unfuck the world <span className="block text-primary">for a dollar a month</span>
          </h1>
          <p className="text-base font-bold text-fg md:text-lg">{page.opener}</p>
          <p>{page.lead}</p>
          <p>
            {page.ask} <strong className="text-fg">It buys you nothing.</strong>
          </p>
          <p>
            Extropy Engine LLC is the for-profit research institute behind this page, the Lladnaros catalog, and
            everything else carrying the ring. The dollar funds the institute, and the institute publishes everything
            it builds.
          </p>
          <nav aria-label="Ways to help" className="grid gap-3 sm:grid-cols-2">
            <Btn
              href="#pocket"
              className={
                buttonStyle +
                " border-accent/60 bg-accent/5 text-accent hover:border-accent hover:bg-accent hover:text-ink"
              }
            >
              {page.pocket.heading}
            </Btn>
            <Btn href="#set-the-dollar" primary className={buttonStyle}>
              Put in $1 a month <ArrowDown size={16} aria-hidden="true" />
            </Btn>
          </nav>
          <p>
            <img
              src="/founder.jpg?v=purple"
              alt="Randall Gossett"
              width={782}
              height={818}
              className="float-left mt-1 mr-4 mb-1 h-auto w-24 rounded-lg border border-accent/30 sm:w-28"
            />
            {page.who}
          </p>
          <nav aria-label="More ways to help" className="clear-both">
            <Links items={dollarLinks.quick} />
          </nav>
        </div>
        <Section id="gate" title={page.gate.heading}>
          <p>{page.gate.claim}</p>
          <p>{page.gate.measure}</p>
          <div className="border-l-2 border-primary bg-primary/5 px-5 py-4">
            <p className="font-brand text-3xl font-bold text-primary">Nine.</p>
            <p>{page.gate.result}</p>
          </div>
          <p>{page.gate.fix}</p>
          <p className="font-bold text-fg">{page.gate.standing}</p>
          <p className="text-sm">The gate’s an example.</p>
          <Links items={dollarLinks.proof} />
        </Section>
        <Section id="pocket" title={page.pocket.heading}>
          <p className="font-bold text-accent">{page.pocket.lead}</p>
          <p>{page.pocket.steps}</p>
          <p className="font-bold text-fg">{page.pocket.group}</p>
          <p>{page.pocket.tryIt}</p>
          <Btn href="/start-a-pocket.html" className={buttonStyle}>
            Get the one-page instructions
          </Btn>
          <p>{page.pocket.node}</p>
          <p>{page.pocket.test}</p>
          <Links items={dollarLinks.pocket} />
          <p className="text-sm">
            <a className={linkStyle} href="mailto:ran@extropyengine.com?subject=Pocket%20field%20notes">
              Tell me where it worked or where you bailed
            </a>
            . Leave everybody’s private business out of it.
          </p>
        </Section>
        <Section id="numbers" title="How’s the whole asking-for-money thing going?">
          <Report entry={latest} />
          <p>I publish the numbers every week. You’ll notice I’m still installing fences.</p>
          {archive.length > 0 && (
            <details className="space-y-3">
              <summary className={summaryStyle}>Earlier weeks</summary>
              {archive.map((entry) => (
                <Report key={entry.date} entry={entry} />
              ))}
            </details>
          )}
          <a
            className={linkStyle + " inline-block py-2 text-sm"}
            href="https://github.com/00ranman/extropy-engine/commits/main/"
          >
            See what changed in the code
          </a>
        </Section>
        <Section id="money" title={page.money.heading}>
          <p>{page.money.bills}</p>
          <p>{page.money.tests}</p>
          <p>{page.money.results}</p>
          <p className="font-bold text-fg">{page.money.miss}</p>
          <p>{page.money.time}</p>
          <p>
            The bigger target is <strong className="text-fg">{page.money.goal}</strong> {page.money.next}
          </p>
          <Btn href="#set-the-dollar" className={buttonStyle}>
            Set the dollar
          </Btn>
        </Section>
        <Section id="break-it" title="Read the papers and try to break it">
          <p>{page.challenge}</p>
          <Links items={dollarLinks.papers} />
          <p>
            <a className={linkStyle} href="mailto:ran@extropyengine.com?subject=I%20tried%20to%20break%20it">
              Send me the claim, what you tried and what happened
            </a>
            . {page.check}
          </p>
        </Section>
        <Section id="listen" title="I also made the argument rhyme">
          <p>{page.music.intro}</p>
          <p>{page.music.listen}</p>
          <Links items={dollarLinks.listen} />
          <details className="border-y border-accent/20">
            <summary className={summaryStyle}>More places to listen, plus the podcast</summary>
            <Links items={dollarLinks.platforms} />
          </details>
        </Section>
        <Section id="follow" title="Drag one more person into this">
          <p>{page.share}</p>
          <ShareGate />
          <p>{page.follow}</p>
          <details className="border-y border-accent/20">
            <summary className={summaryStyle}>Find me, the Engine or the music</summary>
            {Object.entries(dollarLinks.social).map(([network, accounts]) => (
              <div key={network} className="py-2">
                <h3 className="text-sm font-bold text-fg">{network}</h3>
                <Links items={accounts} />
              </div>
            ))}
          </details>
        </Section>
        <Section id="skip" title="Ways to help that cost you nothing">
          <p>If you run a small business, take a look at Skip. This is my referral link. Eligible referrals can earn me credit or a cash commission.</p>
          <a href={skipBusinessUrl} rel="sponsored" className="mt-4 inline-flex min-h-11 items-center bg-primary px-5 py-3 font-bold text-ink">
            Sign up for Skip
          </a>
        </Section>
        <Checkout />
      </article>
    </SiteShell>
  );
}
