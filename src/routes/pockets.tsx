import { createFileRoute, Link } from "@tanstack/react-router";
import { GuideLinks } from "@/components/field-guides";
import { EssayLayout } from "@/components/essay-layout";
import {
  pocketListEmpty,
  pocketSheetHref,
  pocketStart,
  pocketWhat,
  pocketsList,
  pocketsPage,
  type PocketSection,
} from "@/content/pockets";

export const Route = createFileRoute("/pockets")({
  component: PocketsPage,
  head: () => ({
    meta: [
      { title: "Pockets: Start Your Own — Extropy Engine" },
      {
        name: "description",
        content:
          "A pocket is a local start of the Extropy Engine: your place, your people, your rules from the spec. Anyone anywhere can start one. Here is how.",
      },
    ],
  }),
});

function Section({ section }: { section: PocketSection }) {
  return (
    <section className="space-y-4 pt-4">
      <h2 className="font-display text-2xl tracking-[0.04em] text-fg">{section.heading}</h2>
      {section.paragraphs.map((p) => (
        <p key={p.slice(0, 32)}>{p}</p>
      ))}
    </section>
  );
}

function PocketList() {
  return (
    <section className="space-y-4 pt-4">
      <h2 className="font-display text-2xl tracking-[0.04em] text-fg">{pocketListEmpty.heading}</h2>
      {pocketsList.length === 0 ? (
        <>
          <div className="border border-primary/25 px-5 py-6">
            <p className="font-display text-xl tracking-[0.03em] text-fg">Pocket #1: not formed yet</p>
            <p className="mt-3">{pocketListEmpty.empty}</p>
          </div>
          <p>{pocketListEmpty.notFounder}</p>
        </>
      ) : (
        <ol className="space-y-4">
          {pocketsList.map((pocket, i) => (
            <li key={pocket.name} className="border border-primary/25 px-5 py-6">
              <p className="font-display text-xl tracking-[0.03em] text-fg">
                Pocket #{i + 1}: {pocket.name}
              </p>
              <p className="mt-1 font-mono text-[11px] tracking-[0.12em] text-dim uppercase">
                {pocket.place} · first loop closed {pocket.started}
              </p>
              <p className="mt-3">{pocket.note}</p>
              {pocket.href ? (
                <p className="mt-3">
                  <a href={pocket.href} className="text-primary hover:underline" target="_blank" rel="noreferrer">
                    Their door →
                  </a>
                </p>
              ) : null}
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

function PocketsPage() {
  return (
    <EssayLayout backTo="/" backLabel="Extropy Engine" kicker={pocketsPage.kicker} title={pocketsPage.title}>
      <p>{pocketsPage.lead}</p>
      <Section section={pocketWhat} />
      <PocketList />
      <Section section={pocketStart} />
      <p>When your first loop closes, use the Connect links to tell us about it for the public list.</p>
      <p><a href="/demo/run-a-pocket/" className="text-primary underline">Try a repair and a follow-up inspection with six neighbors →</a></p>
      <div className="flex flex-wrap gap-3 pt-6">
        <a
          href={pocketSheetHref}
          className="inline-block bg-primary px-5 py-3 text-[12px] font-semibold tracking-[0.14em] text-ink uppercase transition-opacity hover:opacity-85"
        >
          Read the Start a Pocket sheet
        </a>
        <Link
          to="/dollar"
          className="inline-block border border-primary/25 px-5 py-3 text-[12px] font-semibold tracking-[0.14em] uppercase transition-colors hover:text-primary"
        >
          The Dollar
        </Link>
      </div>
      <GuideLinks />
    </EssayLayout>
  );
}
