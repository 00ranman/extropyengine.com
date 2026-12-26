import { useState, type CSSProperties } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  X,
  ClipboardCheck,
  RotateCcw,
  FileText,
  AudioLines,
  Code2,
  BookOpen,
} from "lucide-react";
import { usePublicTotal } from "@/lib/use-public-total";
import { dollarCheckout, skipBusinessUrl } from "@/content/dollar";
import { stops } from "@/content/block";
import { pocketSheetHref } from "@/content/pockets";
import { socials } from "@/content/site";

type GateReading = {
  event: "First check" | "After adjustment" | "Routine check" | "After a storm";
  day: number;
  clicks: 9 | 10;
};

function Receipt() {
  const [history, setHistory] = useState<GateReading[]>([]);
  const last = history[history.length - 1];
  const holds = last?.clicks === 10;
  const next = !last ? "Test the gate 10 times" : holds ? "Check again next week" : "Adjust the latch and retest";

  function inspect(storm = false) {
    // A timed sample is a record of this run. It never replaces the previous one.
    const sample: GateReading = !last
      ? { day: 1, event: "First check", clicks: 9 }
      : !holds
        ? { day: last.day + 1, event: "After adjustment", clicks: 10 }
        : storm
          ? { day: last.day + 1, event: "After a storm", clicks: 9 }
          : { day: last.day + 7, event: "Routine check", clicks: 10 };
    setHistory([...history, sample]);
  }

  const note = !last
    ? "You replaced the hinge. I’ve got a dog who’d like a second opinion."
    : last.event === "First check"
      ? "I had to lift it on the tenth swing. Your repair is still open. My inspection found the miss. That check can earn XP for work we can verify."
      : last.event === "After adjustment"
        ? "Ten clicks. You get credit for the fix. My dog would like to know if it’ll still latch next week."
        : holds
          ? "Still ten. Nobody fixed it twice. We learned it still works. A fresh inspection can earn its own XP if it measurably reduces uncertainty."
          : "Nine today. It passed last time. Both things are true. Keep both readings and reopen the repair. Catching the change is work, too.";

  return (
    <section className="ee-paper" aria-label="Interactive example of a work receipt">
      <div className="ee-line">
        <span>Sample receipt</span>
        <ClipboardCheck aria-hidden />
      </div>
      <h2>Backyard gate</h2>
      <p>Agreed test · 10 straight latches without help. The first swing is a test. The next nine are retests.</p>
      <div className="ee-logs">
        <div><span>Claim</span><strong>Hinge replaced</strong></div>
        <div><span>First check</span><strong>{history[0] ? "9 of 10" : "Pending"}</strong></div>
        <div><span>After adjustment</span><strong>{history[1] ? "10 of 10" : "Pending"}</strong></div>
        {history.length > 2 && (
          <details>
            <summary>Later inspections ({history.length - 2})</summary>
            {history.slice(2).map((r) => (
              <div key={r.day}><span>Day {r.day} · {r.event}</span><strong>{r.clicks}/10</strong></div>
            ))}
          </details>
        )}
      </div>
      <div className="ee-ticks" aria-hidden>
        {Array.from({ length: 10 }, (_, i) => (
          <span key={i} className={!last ? "" : i >= last.clicks ? "miss" : "pass"}>
            {!last ? i + 1 : i >= last.clicks ? <X /> : <Check />}
          </span>
        ))}
      </div>
      <div role="status" aria-atomic="true" className="ee-result">
        <strong>
          {last ? <>Day {last.day} · {holds ? "Verified" : last.event === "First check" ? "Open" : "Reopened"} · {last.clicks}/10</> : "Awaiting check"}
        </strong>
        <p>{note}</p>
      </div>
      <button type="button" onClick={() => inspect()}>{next} <ArrowRight aria-hidden /></button>
      {holds && <button type="button" className="ee-alternate" onClick={() => inspect(true)}>Try it after a storm</button>}
      {last && (
        <div className="ee-receipt-links">
          <a href="/demo/run-a-claim/#inspection">Who earns XP?</a>
          <button type="button" onClick={() => setHistory([])}><RotateCcw aria-hidden /> Reset</button>
        </div>
      )}
    </section>
  );
}

export function LandingHero() {
  return (
    <section id="engine" className="ee-hero">
      <div className="ee-wrap ee-split">
        <div>
          <p className="ee-eyebrow">Extropy Engine · Open protocol</p>
          <h1>
            Somebody did the work. <span>Nobody wrote it down.</span>
          </h1>
          <p>
            You spend Saturday fixing my gate for free. I can prove where I bought the hinge, what I paid for
            it and which cashier rang me up. According to the paperwork, the damn thing installed itself.
          </p>
          <p>
            I’m building a public record of the part <strong>you</strong> did. You fix the gate.
            I test it. We write down what happened. Each job can earn standing for what it proves.
            And tomorrow the dog’s going to test it again.
          </p>
          <div className="ee-actions">
            <a className="ee-hot" href="#loop">
              How it works <ArrowRight aria-hidden />
            </a>
            <a href="/start">Start a pocket</a>
            <a href="/dollar">Fund the test</a>
          </div>
          <small>Free to try. No account. No credit card.</small>
        </div>
        <Receipt />
      </div>
    </section>
  );
}

export function FieldGuide() {
  return (
    <>
      <section className="ee-wrap ee-split" id="loop">
        <div>
          <p className="ee-eyebrow">Four examples · Your call</p>
          <h2>Would you sign off on it?</h2>
          <p>
            Pick a job. I’ll tell you what happened, you tell me what counts. Then you get to see what I
            conveniently left out.
          </p>
          <nav aria-label="Choose an example" className="ee-stops">
            {stops.map((s) => (
              <a key={s.id} href={"/start/#" + s.id} style={{ "--spot": s.color } as CSSProperties}>
                <span>{s.number}</span>
                {s.hook}
                <ArrowRight aria-hidden />
              </a>
            ))}
          </nav>
        </div>
        <div className="block-map">
          <img src="/block-map.svg" alt="" width="720" height="480" loading="lazy" />
          {stops.map((s) => (
            <a
              className="block-target"
              key={s.id}
              href={"/start/#" + s.id}
              aria-label={s.number + " · " + s.place}
              style={{ "--spot": s.color } as CSSProperties}
            >
              <span className="block-zone" style={{ clipPath: s.zone }} aria-hidden />
              <span className="block-pin" style={{ left: s.pin[0] / 7.2 + "%", top: s.pin[1] / 4.8 + "%" }}>
                <span>{s.number}</span>
              </span>
            </a>
          ))}
        </div>
      </section>
      <section id="pocket" className="ee-band">
        <div className="ee-wrap ee-split">
          <div>
            <p className="ee-eyebrow">Take it off the screen</p>
            <h2>Start your own pocket of sanity.</h2>
            <p>
              You know that thing at work where everybody agrees it’s a stupid way to do it and then at eight
              tomorrow morning you’re all gonna do it that way again?
            </p>
            <p>Start there. The people stuck doing it are your pocket. You don’t need me in the room.</p>
            <div className="ee-actions">
              <a href={pocketSheetHref} className="ee-hot">
                <FileText aria-hidden />
                Get the one-page guide
              </a>
              <a href="/pockets">About pockets</a>
            </div>
          </div>
          <ol className="ee-steps">
            <li>
              <h3>Agree on the test.</h3>Ten orders. All ten parts delivered. Nobody sends two trucks for the
              same part.
            </li>
            <li>
              <h3>Change one thing.</h3>Whoever’s going puts their name next to the order before they leave.
            </li>
            <li>
              <h3>Check the trip log.</h3>Have somebody else count the trips and deliveries. Keep both sets of
              numbers, especially if you made it worse. Check the next ten even if it worked.
            </li>
          </ol>
        </div>
      </section>
    </>
  );
}

export function WallBeat() {
  const supporters = usePublicTotal("supporters");
  return supporters ? (
    <a href="/supporters">{supporters.value.toLocaleString("en-US")} supporters on the wall</a>
  ) : null;
}

export function DollarBeat() {
  return (
    <section className="ee-wrap ee-founder" id="dollar">
      <img src="/founder.jpg?v=purple" alt="Randall Gossett" width={782} height={818} loading="lazy" />
      <div>
        <p className="ee-eyebrow">Randall Gossett · The guy asking</p>
        <h2>
          Unfuck the world <span>for a dollar a month.</span>
        </h2>
        <p>
          I bury wire and train dogs for Invisible Fence. That pays my bills. Right now contributions go
          toward building the Engine and running small tests. I’ll publish the results alongside the spec,
          including the ones that make me look like an idiot.
        </p>
        <p>
          When recurring support covers my paycheck and the company bills, I quit the fence job and do this
          full time.
        </p>
        <p>
          <strong>It buys you nothing.</strong> Everything here is free. You can think I’m full of shit and
          still go, “Fuck it, it’s a dollar.”
        </p>
        <small>
          Voluntary contribution to Extropy Engine LLC, a for-profit company. The $1 U.S. bank debit renews
          monthly until you cancel. Paying earns no standing, ownership or return.
        </small>
        <div className="ee-actions">
          <a className="ee-hot" href={dollarCheckout.monthlyAchUrl}>
            Subscribe for $1/month <ArrowUpRight aria-hidden />
          </a>
          <a href="/dollar/#numbers">Check my numbers</a>
        </div>
        <div className="ee-links">
          <a href="/dollar/#set-the-dollar">Annual card or one-time contribution</a>
          <WallBeat />
        </div>
      </div>
    </section>
  );
}

const groups = [
  {
    title: "Check the claims",
    icon: BookOpen,
    links: [
      ["How it runs", "/how-it-runs"],
      ["What’s still broken", "/open-problems"],
      ["Read the papers", "/papers"],
      ["Compare approaches", "/compare"],
    ],
  },
  {
    title: "Run the numbers",
    icon: Code2,
    links: [
      ["The math", "/math"],
      ["Standing at the register", "/till-spark"],
      ["Build status", "/build"],
      ["Source code", "https://github.com/00ranman/extropy-engine"],
    ],
  },
  {
    title: "Read or listen",
    icon: AudioLines,
    links: [
      ["Read the book", "/book"],
      ["Play Lladnaros", "/music"],
      ["Listen to the podcast", "/podcast"],
      ["Meet Randall", "/about"],
    ],
  },
];

export function Explore() {
  return (
    <section className="ee-band">
      <div className="ee-wrap">
        <p className="ee-eyebrow">Go deeper</p>
        <h2>Where do you want to start?</h2>
        <div className="ee-groups">
          {groups.map(({ title, icon: Icon, links }) => (
            <div key={title}>
              <h3>
                <Icon aria-hidden />
                {title}
              </h3>
              {links.map(([name, url]) => (
                <a key={url} href={url}>
                  {name}
                  <ArrowUpRight aria-hidden />
                </a>
              ))}
            </div>
          ))}
        </div>
        <details>
          <summary>Publications and technical references</summary>
          <div className="ee-links">
            <a href="/docs/Extropy_Codex_v2.1_Comprehensive.pdf">Signed Codex v2.1 (PDF)</a>
            <a href="https://doi.org/10.5281/zenodo.24616222">Loop Theory on Zenodo</a>
            <a href="https://orcid.org/0009-0003-1137-0664">ORCID</a>
            <a href="https://scholar.google.com/citations?user=XuxocFgAAAAJ">Google Scholar</a>
            <a href="https://archive.org/details/@lladnaros">Internet Archive</a>
          </div>
        </details>
        <div id="follow">
          <h3>Find me</h3>
          <div className="ee-links">
            {socials.map((s) => (
              <a key={s.href} href={s.href}>
                {s.label}
              </a>
            ))}
          </div>
          <div className="ee-links">
            <a href="/unstoppable">Unstoppable Project voting page</a>
            <a href={skipBusinessUrl} rel="sponsored">
              Ask Skip AI about the Engine (affiliate link)
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
