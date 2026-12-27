import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { EssayLayout } from "@/components/essay-layout";

export const Route = createFileRoute("/web3")({
  head: () => ({
    meta: [
      { title: "Web3 as promised — Extropy Engine" },
      {
        name: "description",
        content:
          "Web3 failed because the unit was a bag. This is keys on a box, a signed loop, both edges, no gas. Clone it and run your own.",
      },
    ],
  }),
  component: Web3Hub,
});

function Web3Hub() {
  // /web3 is both the overview and the parent of the five article routes.
  const article = useRouterState({ select: (state) => /^\/web3\/[^/]/.test(state.location.pathname) });
  if (article) return <Outlet />;
  return (
    <EssayLayout backTo="/" backLabel="Extropy Engine" kicker="Web3" title="The thing they advertised">
      <p>
        Web3 was a true sentence with a stupid unit. The sentence: keys on your box, no landlord,
        settlement without a priest. The unit they shipped: a farmable number. Then they charged gas
        to worship it. Every tool had to speak bag. Votes became who held the bag. “Work” became who
        could print the bag. Cryptography was fine. The meter was a casino chip. That is why it was
        stupid. That is why it failed.
      </p>
      <p>
        The unit is a signed loop. Two boxes sign what the test showed. The reading tells you
        what held then. Test it again to find out what still holds. An inspection can earn its
        own XP for what it establishes. A signature alone earns nothing.
        Standing does not leave your hand. No gas. Ethereum
        can stay a toy for people who want a bag. It does not get to be the measuring stick.
      </p>
      <p>
        Clone it today.{" "}
        <a href="https://github.com/00ranman/extropy-engine" className="text-primary hover:underline">
          github.com/00ranman/extropy-engine
        </a>
        . Then <code>node packages/mesh/demo.mjs</code>. Two processes, one loop, one burn.
      </p>
      <ul className="list-none space-y-2 p-0">
        <li>
          <Link to="/web3/node" className="text-primary hover:underline">
            Clone a node
          </Link>
          {" — "}two boxes, ugly discovery, usable today.
        </li>
        <li>
          <Link to="/web3/loop" className="text-primary hover:underline">
            The loop
          </Link>
          {" — "}Record the measured result, then link later checks or challenges.
        </li>
        <li>
          <Link to="/web3/identity" className="text-primary hover:underline">
            Identity
          </Link>
          {" — "}key on the laptop. Looking writes a vertex.
        </li>
        <li>
          <Link to="/web3/governance" className="text-primary hover:underline">
            Governance
          </Link>
          {" — "}voice is this proposal. Not a wallet.
        </li>
        <li>
          <Link to="/web3/truth" className="text-primary hover:underline">
            Truth engine
          </Link>
          {" — "}both edges, append-only, proxy that can be attacked.
        </li>
      </ul>
      <p>
        Letters if you need them:{" "}
        <Link to="/key" className="text-primary hover:underline">
          /key
        </Link>
        . This section is the wire, not a second religion.
      </p>
    </EssayLayout>
  );
}
