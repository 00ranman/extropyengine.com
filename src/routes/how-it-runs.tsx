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
          "Agree on a test, measure the result and check it again over time. See how repairs and inspections can each earn XP.",
      },
      { property: "og:title", content: "How It Runs — Extropy Engine" },
      {
        property: "og:description",
        content:
          "A gate can fail its test and the inspection can still succeed. See how the Extropy Engine records both jobs and what happens at the next check.",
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
      <div className="ee-wrap py-5"><a className="font-bold text-primary underline" href="/notebook/">Explore the interactive Engine map and the causal DAG →</a></div>
      <EngineSection />
    </SiteShell>
  );
}
