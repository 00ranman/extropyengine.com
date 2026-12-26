import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { LandingHero, FieldGuide, DollarBeat, Explore } from "@/components/home-landing";

import { EntryPoints, GuideLinks } from "@/components/field-guides";

const title = "Extropy Engine: Work, Written Down in Public";
const description =
  "Fix a gate, save a trip, cover a shift. See how the Extropy Engine records who did the work, who checked it and what changed. Try it free.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <SiteShell>
      <main className="ee-home">
        <LandingHero />
        <EntryPoints />
        <FieldGuide />
        <div className="ee-wrap"><GuideLinks /></div>
        <DollarBeat />
        <Explore />
      </main>
    </SiteShell>
  );
}
