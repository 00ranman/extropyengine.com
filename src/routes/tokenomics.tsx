import { createFileRoute, Link } from "@tanstack/react-router";
import { EssayLayout } from "@/components/essay-layout";

export const Route = createFileRoute("/tokenomics")({
  head: () => ({
    meta: [
      { title: "Tokenomics: Meters, Not Bags — Extropy Engine" },
      {
        name: "description",
        content:
          "Extropy Engine tokenomics: XP is a meter of work actually done, not a bag of coins. Non-transferable, no exchange, nothing to speculate on.",
      },
    ],
  }),
  component: TokenomicsHub,
});

const meters = [
  { href: "/key#xp", letter: "XP", name: "World standing", leak: "Leaks 0.99ⁿ. Does not cash out." },
  { href: "/key#ct", letter: "CT", name: "Community standing", leak: "Same number at compatible tills. Idle leak 0.99ⁿ. Stays on that web." },
  { href: "/key#it", letter: "IT", name: "This-proposal standing", leak: "clip(H_gov · S_gov · κ · CT · β_gov). Burns in the tally." },
  { href: "/key#ep", letter: "EP", name: "Till spark", leak: "Born and burned on that ticket." },
  { href: "/key#cat", letter: "CAT", name: "Skill record", leak: "Feeds β when on-duty. Off the mint." },
] as const;

function TokenomicsHub() {
  return (
    <EssayLayout backTo="/" backLabel="Extropy Engine" kicker="Tokenomics" title="Meters, not bags">
      <p>
        Tokenomics here means how the five meters couple. XP, CT, IT, EP, CAT. Not six. Not an
        exchange. Nothing lists. You cannot send standing to a friend. You cannot cash it out. If
        you came from crypto, that is the disclaimer. Then read the letters.
      </p>
      <ul className="list-none space-y-3 p-0">
        {meters.map((m) => (
          <li key={m.letter}>
            <Link to={m.href} className="text-primary hover:underline">
              {m.letter}
            </Link>
            {" — "}
            {m.name}. {m.leak}
          </li>
        ))}
      </ul>
      <p>
        EP is the one a stranger meets first, so it gets a page of its own:{" "}
        <Link to="/till-spark" className="text-primary hover:underline">
          The Till Spark
        </Link>
        , the sale moment worked out as scenes and examples, not just couplings.
      </p>
      <p>
        Full names live on the{" "}
        <Link to="/key" className="text-primary hover:underline">
          letter key
        </Link>
        . The other letters — R, F, ΔS, Auto H, the leaks — are{" "}
        <Link to="/math" className="text-primary hover:underline">
          math
        </Link>
        , not tokens.
      </p>
      <p>
        Published knobs:{" "}
        <Link to="/defaults" className="text-primary hover:underline">
          Defaults
        </Link>
        {" · "}
        <Link to="/key" hash="it" className="text-primary hover:underline">
          IT
        </Link>
        {" · "}
        <Link to="/docs" className="text-primary hover:underline">
          Docs
        </Link>
      </p>
    </EssayLayout>
  );
}
