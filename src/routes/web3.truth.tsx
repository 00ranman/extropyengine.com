import { createFileRoute, Link } from "@tanstack/react-router";
import { EssayLayout } from "@/components/essay-layout";

export const Route = createFileRoute("/web3/truth")({
  head: () => ({
    meta: [{ title: "Truth Engine: Receipts Over Claims" }, { name: "description", content: "The truth engine is not a ministry. It is a public record of receipts anyone can re-check, so a claim stands only where the loop actually closed." }],
  }),
  component: Page,
});

function Page() {
  return (
    <EssayLayout backTo="/web3" backLabel="Web3" kicker="Truth" title="Append, don’t overwrite">
      <p>
        Oracles in the last round were a feed you paid to believe. Consensus was whoever rented the
        validators. Truth was a block.
      </p>
      <p>
        Here a claim is a vertex with parents and evidence. SignalFlow on your box proposes a
        proxy from prior closes of that class. You talk. You do not type the mint. Both edges can
        refuse. A later inspection adds a vertex. The old reading stays.
      </p>
      <p>
        Grass grows back. Go measure it again. Finding that the lawn still meets the standard
        can be useful work too. A fresh inspection can earn XP for reducing uncertainty.
        Evidence that the original photo was fake is a reason to contest the original claim.
      </p>
      <p>
        <a href="/math/#inspection" className="inline-flex min-h-[44px] max-w-full items-center font-semibold text-primary underline underline-offset-4">See how the two jobs are measured.</a>
      </p>
      <p>
        Physics constants were proxies too. They move when better data arrives. Same honesty.
      </p>
      <p>
        The attack that the packager is “just a tribe” misses the unit. The mint does not score the
        story, the model, or the jersey you used to get there. Two sermons can propose two ΔS
        numbers. Those are claims. What goes on the graph is whether the loop closed, and whether
        later evidence burns it. Methodology is noise. Ideology is noise. People already want Z.
        They fight about the path. This is how the path gets leftover.
      </p>
      <p>
        That is not a war on stories. Tell them. Keep the art. Build a room with a joke. The
        story is not the ruler. Do not mint a jersey. The close is what happened. The story is
        what you said about it. Mix those and you recapture the metric.
      </p>
      <p>
        Epistemology in this git is mesh review of those vertices, not a priest. A silent look is
        still a look.{" "}
        <Link to="/faq" className="text-primary hover:underline">
          FAQ, measuring stick
        </Link>
        .
      </p>
      <p>
        First hostile door to prove is still a real close a stranger can break. Until then this is
        a wire you can clone, not a finished court.
      </p>
    </EssayLayout>
  );
}
