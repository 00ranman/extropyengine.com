import { createFileRoute, Link } from "@tanstack/react-router";
import { EssayLayout } from "@/components/essay-layout";

export const Route = createFileRoute("/web3/loop")({
  head: () => ({
    meta: [{ title: "The Loop: Work That Comes Back — Extropy Engine" }, { name: "description", content: "The loop is the unit: a claim goes out, the work happens, the measured result comes back. Later checks add evidence. If the loop does not close, nothing mints." }],
  }),
  component: Page,
});

function Page() {
  return (
    <EssayLayout backTo="/web3" backLabel="Web3" kicker="The tx" title="Not a mempool">
      <p>
        A tx here is a signed vertex: actor, loop id, parent hashes, evidence pointer, state. The
        other edge countersigns the reading. A pair of signatures alone cannot establish ΔS. Cost is holding the claim while a later
        vertex can still burn it. No gas.
      </p>
      <p>
        <code>OPEN</code> — work posted.
        <br />
        <code>DONE</code> — someone did it.
        <br />
        <code>CONFIRM</code> — the other edge signs the observed result. A failed test keeps the repair open.
        <br />
        <code>BURN</code> — new vertex. The old row stays. The graph does not edit.
      </p>
      <p>
        Instant self-confirm is worthless on purpose. Slam-shut mints zero in the kernel. The mesh
        package will not let the same box CONFIRM its own DONE.
      </p>
      <p>
        The gate passes today. Test it again tomorrow. A new inspection can earn XP for reducing
        uncertainty whether the gate holds or fails. Link each reading to the earlier work.
        A later failure can reopen the repair without erasing yesterday’s pass.
      </p>
      <p>
        <a href="/demo/run-a-claim/#inspection" className="inline-flex min-h-[44px] max-w-full items-center font-semibold text-primary underline underline-offset-4">Run both checks.</a>
      </p>
      <p>
        Meters sit on top of this wire. They do not become a coin because two boxes talked.{" "}
        <Link to="/key" className="text-primary hover:underline">
          Letter key
        </Link>
        .
      </p>
      <p>
        <Link to="/web3/node" className="text-primary hover:underline">
          Clone a node →
        </Link>
      </p>
    </EssayLayout>
  );
}
