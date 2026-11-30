import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About — Extropy Engine" },
      {
        name: "description",
        content:
          "Randall Gossett, founder of Extropy Engine LLC in Maxwell, Texas. Nobody keeps score of everyday help. The Extropy Engine is a free, open protocol that writes it down in public.",
      },
      { property: "og:title", content: "About — Extropy Engine" },
      {
        property: "og:description",
        content:
          "Randall Gossett, founder of Extropy Engine LLC in Maxwell, Texas. Nobody keeps score of everyday help. The Extropy Engine is a free, open protocol that writes it down in public.",
      },
    ],
  }),
});

function AboutPage() {
  return (
    <SiteShell>
      <article className="mx-auto max-w-2xl px-6 py-14 md:px-8 md:py-20">
        <div className="mb-3 text-[11px] tracking-[0.28em] text-primary uppercase">About</div>
        <h1 className="font-display mb-8 text-[clamp(28px,4vw,46px)] leading-[1.15] tracking-[0.03em]">
          Randall Gossett
        </h1>
        <img
          src="/founder.jpg"
          alt="Randall Gossett"
          width={150}
          height={150}
          className="mb-8 w-40 border border-primary/18"
        />
        <div className="space-y-5 text-[15px] leading-[1.8] text-muted">
          <p>
            Somebody did the work and nobody wrote it down. That is the whole problem, and it
            happens everywhere, every day. A neighbor gets helped, a shift gets covered, a fence
            gets fixed, and a week later it is like it never happened. Nobody keeps score of
            everyday help, so the help evaporates, and the next time anyone asks what a person
            is worth, they start from zero. The work was real. The record is missing.
          </p>
          <p>
            The Extropy Engine is a free, open protocol that turns that everyday help into a
            public record. Somebody posts what they need, somebody does it, both sides tap done,
            and the confirmation sits in the open where anyone can check it. Standing comes from
            those closed loops, counted in public, not from followers and not from who vouches
            for you in private. Everything here is free: the record, the school, the book, the
            papers, the music. Supporters fund the test at a dollar a month. The dollar buys
            nothing and unlocks nothing. It pays to find out whether a public record of
            finished work can hold real weight.
          </p>
          <p>
            Anyone can start their own pocket from the spec, anywhere, without asking me. The
            protocol is public, the code is open, and nobody is in charge of it, including me.
            I wrote the spec and I run my own node like anyone else. If a pocket starts on the
            other side of the world and I never hear about it, that is the design working, not
            a problem.
          </p>
          <p className="text-fg">
            Randall Gossett, founder, Extropy Engine LLC, Maxwell, Texas.
          </p>
          <p className="font-mono text-[11px] tracking-[0.08em]">
            <Link to="/papers" className="text-primary hover:underline">
              The papers →
            </Link>
            <span className="text-faint"> · </span>
            <Link to="/papers" hash="zenodo-archive" className="text-primary hover:underline">
              Filed on Zenodo →
            </Link>
            <span className="text-faint"> · </span>
            <a
              href="https://orcid.org/0009-0003-1137-0664"
              target="_blank"
              rel="noreferrer"
              className="text-primary hover:underline"
            >
              ORCID 0009-0003-1137-0664 →
            </a>
          </p>
        </div>
      </article>
    </SiteShell>
  );
}
