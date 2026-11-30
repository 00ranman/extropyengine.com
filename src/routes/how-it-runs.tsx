import { createFileRoute, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";
import { CallToArms, EngineSection } from "@/components/home-sections";
import { SiteShell } from "@/components/site-shell";

export const Route = createFileRoute("/how-it-runs")({
  component: HowItRunsPage,
  head: () => ({
    meta: [
      { title: "How the Engine Runs, Step by Step" },
      {
        name: "description",
        content:
          "How the Extropy Engine runs: a need is posted, the work gets done, both sides sign, and the closed loop becomes a public record. Step by step.",
      },
      { property: "og:title", content: "How It Runs — Extropy Engine" },
      {
        property: "og:description",
        content:
          "Post a need, do the work, both sides tap done. The closed loop is the receipt, and standing is minted only on loops that came back.",
      },
    ],
  }),
});

function HowItRunsPage() {
  const hash = useRouterState({ select: (s) => s.location.hash });

  useEffect(() => {
    const id = hash.replace("#", "");
    if (!id) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [hash]);

  return (
    <SiteShell>
      <h1 className="sr-only">How the Engine Runs, Step by Step</h1>
      <CallToArms />
      <EngineSection />
    </SiteShell>
  );
}
