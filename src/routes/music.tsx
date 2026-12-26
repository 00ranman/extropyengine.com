import { createFileRoute, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";
import { AlbumFeature } from "@/components/album-feature";
import { MusicSection } from "@/components/home-sections";
import { SiteShell } from "@/components/site-shell";

export const Route = createFileRoute("/music")({ head: () => ({
    meta: [
      { title: "Lladnaros: Systems Theory as Music" },
      { name: "description", content: "Music by Lladnaros, Randall Gossett's recording project: songs built to teach systems theory, streaming everywhere, lyrics on this site." },
    ],
  }),
  component: MusicPage });

function MusicPage() {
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
      <h1 className="sr-only">Lladnaros: Systems Theory as Music</h1>
      <AlbumFeature />
      <MusicSection />
      <p className="mx-auto max-w-2xl px-6 py-10 text-center text-lg">
        <a href="/dollar" className="text-primary underline underline-offset-4">The music funds the work</a>
      </p>
    </SiteShell>
  );
}
