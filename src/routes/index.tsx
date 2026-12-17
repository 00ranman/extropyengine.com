import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { LandingHero, FieldGuide, DollarBeat, Explore } from "@/components/home-landing";

const title = "Extropy Engine | A public record of everyday work";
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
        <FieldGuide />
        <DollarBeat />
        <Explore />
      </main>
    </SiteShell>
  );
}
