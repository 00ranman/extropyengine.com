import { createFileRoute } from "@tanstack/react-router";
import { BookHero } from "@/components/home-sections";
import { SiteShell } from "@/components/site-shell";

export const Route = createFileRoute("/book")({ head: () => ({
    meta: [
      { title: "Unf*ck the World for a Dollar — the Book" },
      { name: "description", content: "Randall Gossett's book on the Extropy Engine: how a public receipt for finished work replaces trust and bosses. Free to read, like everything here." },
    ],
  }),
  component: BookPage });

function BookPage() {
  return (
    <SiteShell>
      <BookHero />
    </SiteShell>
  );
}
