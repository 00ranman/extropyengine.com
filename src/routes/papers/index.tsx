import { createFileRoute } from "@tanstack/react-router";
import { PapersSection } from "@/components/home-sections";
import { SiteShell } from "@/components/site-shell";

export const Route = createFileRoute("/papers/")({ head: () => ({
    meta: [
      { title: "The Papers: Research Behind the Engine" },
      { name: "description", content: "The Extropy Engine research library: papers on verification, liquidity, decay, and coordination, filed on Zenodo with DOIs. Free to read." },
    ],
  }),
  component: PapersPage });

function PapersPage() {
  return (
    <SiteShell>
      <h1 className="sr-only">The Papers: Research Behind the Engine</h1>
      <PapersSection />
    </SiteShell>
  );
}
