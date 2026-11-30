import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { Btn } from "@/components/ui-bits";

export const Route = createFileRoute("/compare")({
  component: ComparePage,
  head: () => ({
    meta: [
      { title: "Extropy Engine vs Gig Platforms and Mutual-Aid Boards" },
      {
        name: "description",
        content:
          "Local work runs through gig platforms, mutual-aid boards, and word of mouth. None of them keep a public record. The Extropy Engine is the record layer: who holds the record, what your history is worth, and who can change the rules.",
      },
      {
        property: "og:title",
        content: "Extropy Engine vs Gig Platforms and Mutual-Aid Boards",
      },
      {
        property: "og:description",
        content:
          "Who holds the record of the work you finished? A company, a group admin, or a public record anyone can walk. The comparison, at the category level.",
      },
    ],
  }),
});

const rows: { question: string; gig: string; board: string; engine: string }[] = [
  {
    question: "Who holds the record of finished work?",
    gig: "The company, on its servers, behind your login. When the account closes, the record closes with it.",
    board: "The group and its admins, inside a platform feed built to scroll past, not to be checked.",
    engine: "A public record anyone can walk, kept on nodes the participants run themselves.",
  },
  {
    question: "What is your history worth somewhere else?",
    gig: "Nothing. Your rating lives in the app and dies in the app.",
    board: "Nothing outside the group that saw it.",
    engine: "Standing is part of the protocol. Any pocket can read it, because the record was never one company's property.",
  },
  {
    question: "Who takes a cut?",
    gig: "The platform takes a percentage of the paid work, forever, for holding the record hostage.",
    board: "No cut, but also no record. The help evaporates the same week it happens.",
    engine: "No cut and no sale. Standing is earned from closed loops and is never for sale.",
  },
  {
    question: "What does it cost to use?",
    gig: "Free to join. You pay in fees, and the record of your own work is the product being held.",
    board: "Free, and worth about what a feed remembers.",
    engine: "Free. The spec, the book, and the papers cost nothing, supporter or not.",
  },
  {
    question: "Who can change the rules on you?",
    gig: "The company, whenever its margins say so.",
    board: "The admins, whenever the group mood says so.",
    engine: "Nobody owns the protocol. Rooms set their own local rules, and no room can rewrite anyone's standing.",
  },
];

function ComparePage() {
  return (
    <SiteShell>
      <section className="px-[8vw] py-16 max-md:px-[6vw] max-md:py-12">
        <div className="mx-auto max-w-3xl">
          <p className="text-[11px] tracking-[0.28em] text-primary uppercase">
            The category
          </p>
          <h1 className="font-display mt-3 text-[clamp(28px,5vw,46px)] leading-[1.1] tracking-[0.03em] text-fg">
            Public records for local work
          </h1>
          <p className="mt-5 text-[15px] leading-relaxed text-muted">
            Local work already runs through three shapes: gig platforms, mutual-aid boards,
            and word of mouth. Word of mouth keeps no record at all. The other two keep the
            record locked inside somebody else&apos;s system. The Extropy Engine is a fourth
            shape: the record itself, public, as a protocol anyone can run. This page
            compares the shapes at the category level, because the difference is structural,
            not a feature list.
          </p>

          <div className="mt-10 space-y-8">
            {rows.map((r) => (
              <div key={r.question} className="border border-primary/18 px-5 py-5">
                <h2 className="font-display text-lg tracking-[0.03em] text-fg">
                  {r.question}
                </h2>
                <div className="mt-4 space-y-3 text-[15px] leading-relaxed">
                  <p>
                    <span className="font-mono text-[11px] tracking-[0.18em] text-dim uppercase">
                      Gig platforms ·{" "}
                    </span>
                    <span className="text-muted">{r.gig}</span>
                  </p>
                  <p>
                    <span className="font-mono text-[11px] tracking-[0.18em] text-dim uppercase">
                      Mutual-aid boards ·{" "}
                    </span>
                    <span className="text-muted">{r.board}</span>
                  </p>
                  <p>
                    <span className="font-mono text-[11px] tracking-[0.18em] text-primary uppercase">
                      Extropy Engine ·{" "}
                    </span>
                    <span className="text-fg">{r.engine}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-10 text-[15px] leading-relaxed text-muted">
            The Engine is not a better gig app. It is the record layer the other shapes
            never kept, and it is free, open, and running as a public test right now.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Btn href="/start" primary>
              Start a pocket
            </Btn>
            <Btn href="/dollar">Fund the test</Btn>
            <Btn href="/pockets">What a pocket is</Btn>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
