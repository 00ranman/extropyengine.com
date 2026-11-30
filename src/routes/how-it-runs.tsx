import { createFileRoute, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";
import { CallToArms, EngineSection } from "@/components/home-sections";
import { SiteShell } from "@/components/site-shell";

export const Route = createFileRoute("/how-it-runs")({
  component: HowItRunsPage,
  head: () => ({
    meta: [
      { title: "How It Runs — Extropy Engine" },
      {
        name: "description",
        content:
          "How the Extropy Engine runs: post a need, do the work, both sides tap done, and the closed loop becomes a signed public receipt. Standing comes from closed loops, is never bought, and decays when it is not renewed.",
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
      <CallToArms />
      <EngineSection />
    </SiteShell>
  );
}
