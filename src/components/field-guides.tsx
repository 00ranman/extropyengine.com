const words = [
  ["Coordination protocol", "/coordination-protocol/"],
  ["Entropy reduction", "/entropy-reduction/"],
  ["Extropy", "/extropy/"],
  ["Randall Gossett", "/randall-gossett/"],
];
const demos = [
  ["Interactive Engine map", "/notebook/"],
  ["Run a Claim", "/demo/run-a-claim/"],
  ["Run a Pocket", "/demo/run-a-pocket/"],
  ["The Sealed Reading", "/demo/sealed-reading/"],
  ["All three demos", "/demo/"],
];

export function EntryPoints() {
  return (
    <div className="ee-wrap grid gap-10 md:grid-cols-2">
      {([["Start with the words", words], ["Try it yourself", demos]] as const).map(([title, links]) => (
        <section key={title}>
          <h2 className="ee-eyebrow">{title}</h2>
          <div className="mt-4 grid gap-2">
            {links.map(([label, url]) => (
              <a key={url} className="border-b border-white/20 py-2 hover:text-primary" href={url}>
                {label} <span aria-hidden>↗</span>
              </a>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

const guides = [
  ["blueprint", "House Autopilot", "Read the Blueprint Comic and compare four builds."],
  ["mesh", "Pocket to Pocket", "Cut a link in the Neighborhood Mesh and test a second route."],
  ["business", "The Business Sensor Layer", "Replay an overnight water leak in a shop."],
  ["stack", "The Fractal Stack", "Zoom from a house to a town. See what happens when work stops."],
  ["together", "How It All Ties Together", "Follow one repair. Pull out a reading and try to seal it."],
];

export function GuideLinks() {
  return (
    <section className="my-10 border-y border-white/20 py-8" id="field-guides">
      <h2 className="font-display text-3xl font-bold text-fg">Five interactive field guides</h2>
      <p className="my-4">One possible house in Maxwell, Texas. Still a plan. Nothing purchased or installed.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <a href="/house/" className="relative block overflow-hidden rounded border border-primary/40">
          <img loading="lazy" width={762} height={506} className="h-full w-full object-cover" src="/fieldwork/house.webp" alt="" />
          <strong className="absolute bottom-0 left-0 block w-full bg-black/85 px-5 py-4 text-white">Explore the house plan →</strong>
        </a>
        <div>
          {guides.map(([slug, title, note], i) => (
            <a key={slug} className="block border-b border-white/20 py-3 hover:text-primary" href={"/house/" + slug + "/"}>
              <strong className="text-primary">0{i + 1} · {title} ↗</strong>
              <span className="mt-1 block text-sm">{note}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
