export const hoaPage = {
  title: "Take the jobs. Keep the book.",
  kicker: "HOA takeover",
  lead: "You're paying dues and still doing their jobs. That's the whole plot. So we run the jobs ourselves, on the Extropy Engine, on laptops in spare rooms. The site is the idea. The app is on GitHub. Clone it. Run it. Yard's not mowed — anybody wanna mow it? Measure the change and record it. Checking the yard again is work too. Reduce entropy. Everything gets done as a community. They become letterhead. Votes to dissolve come later if you want the stamp. Meantime we make them irrelevant.",
} as const;

export const hoaStory = [
  {
    t: "The truck is a monopoly on the scorebook",
    d: "One PDF. A teacher fined for a flowerbed. Same photo three times. $200 for a weed on a hydrant. That's not standards. That's one office holding the only copy of what happened.",
  },
  {
    t: "We keep our own book",
    d: "Every closed job staples to the last one. Nobody can pull page three. That's the DAG. Their fine is a screenshot. Our book is the season. Anyone on a node can audit it.",
  },
  {
    t: "Smart contracts instead of executives",
    d: "You don't need a president with a mint key. If the common isn't mowed, post it. Measure the agreed cut and keep the result. Check it again even after a pass. If this, then that. A vending machine for a decision. No \"we'll look at it next quarter.\" No clerk losing the paper behind the copier. The gavel is an if-then.",
  },
  {
    t: "Community, not a fine mill",
    d: "Hey — this yard's not mowed. Anybody wanna mow it? Compare before and after. A verified improvement can earn XP. Garden MICRO. Lights MICRO. Mediation when two neighbors actually talk. Everything gets solved as a community building for the community.",
  },
  {
    t: "Make them irrelevant first",
    d: "When we're already covering the grass, the lights, the ditch, they can't collect meaning even if they still collect the check. Keep writing the old dues so they can't lien the house. Starve them of function. Show, over time, that we do a better job than they ever did. Then the votes can come in to dissolve. Maybe. Until then they're a costume.",
  },
] as const;

export const hoaWrap = [
  { hoa: "Common grass / landscape", engine: "Measure the cut. Check the grounds again next week." },
  { hoa: "Lights, gates, access", engine: "Dead bulb is a loop. Not a ticket from a Canyon." },
  { hoa: "Drainage / storm / freeze", engine: "Same loop. Evidence on the DAG." },
  { hoa: "Trash / bulk / dumpster", engine: "Check the pickup. Record what was left." },
  { hoa: "Community garden", engine: "A MICRO you can start this week without asking the truck." },
  { hoa: "Neighbor dispute", engine: "Keep the readings, both signatures and the next inspection." },
  { hoa: "Vendor / work order", engine: "A MICRO crew. If a neighbor can do it, the vendor theater dies of unemployment." },
  { hoa: "Board / executives", engine: "If-then rules the neighborhood votes in. No mint key." },
  { hoa: "Dues / liens / deed rules", engine: "Keep paying until the paper changes. Unpaid assessments can still lien the house." },
] as const;

export const hoaLegal = {
  title: "The paper",
  body: [
    "Texas Property Code Chapter 209 applies whether they like it or not. §209.0041: 67% of the votes allocated to owners can amend the declaration. That statute supersedes a higher number in their papers. If they already wrote a lower %, that lower % wins. That's the dissolve door. Not a Facebook poll. §209.006: notice and a chance to cure before a fine. Recycled photos live here. §209.0093: 67% can strip foreclosure-for-dues; 10% can petition a special meeting for that vote.",
    "Wyoming is the filing that actually exists for this shape: DAO LLC (W.S. 17-31) and DUNA (decentralized unincorporated nonprofit association, 2024). You live in Texas. You file the optional wrapper in Wyoming when you need a checking account or a name the county understands. The Engine does not wait for that stamp. The DFAO runs on the laptops either way. A lawyer does the filing. This is not legal advice.",
    "Get their recorded CC&Rs, bylaws, articles, plat. Owners can demand dedicatory instruments. Hays County clerk has the recording. Drop the PDFs in the Sunset Oaks docs folder on GitHub when you have them — that's the rest of the pressure map. The City may have required an HOA on the plat. That would be a second lock.",
  ],
  dues: "Keep writing the old check until the paper changes. Unpaid assessments can still lien the house. Same as fiat: we run next to it until it is a costume. Starve them of jobs, not of a skipped bill.",
} as const;

export const hoaRun = {
  title: "The app is on GitHub. Not on this server.",
  lead: "Hostinger organizes the ΔS. The job board, the DAG, the crews — those run on a box you plug in. A phone does not run this. A phone can open a page that talks to your box. It cannot be the node, and it does not get to be the node by calling a server somewhere else.",
  clone: "git clone https://github.com/00ranman/extropy-engine.git",
  light: "cd extropy-engine/packages/neighborhood-app && node server.mjs",
  lightAfter: "Open http://localhost:4016 — that's the board, on your computer. Next house on the LAN can hit your IP. The JSON file on disk is the book until the full Engine stack is up.",
  full: "curl -fsSL https://raw.githubusercontent.com/00ranman/extropy-engine/main/scripts/join-hoa-meso.sh | bash",
  fullAfter: "Docker Desktop first. That boots the Engine: SignalFlow, loop ledger, XP mint, DFAO registry, and the neighborhood app. Name the MESO. Next laptop: same command, same name.",
  repo: "https://github.com/00ranman/extropy-engine",
  app: "https://github.com/00ranman/extropy-engine/tree/main/packages/neighborhood-app",
  sunset: "/hoa/sunset-oaks",
} as const;

export const hoaFb = `You're paying dues and still doing their jobs. That's the whole plot.

So we keep our own book.

Yard's not mowed? Anybody wanna mow it? Agree on the cut. Measure the grass before and after. Keep the readings and both signatures on a ledger nobody in that office admins. That's a community actually building for the community.

Check again next week. The grass grows back. Neighbors can earn XP for an inspection that resolves real uncertainty, even when the lawn still passes. A signature alone proves no change.

The idea is here. The app is on GitHub — you clone it, you run it on a computer in the spare room. Not on a phone. Not on some company's server. A phone can connect to that computer. That is all the phone does.

Keep writing the old dues check so they can't lien the house. We empty their job jar. When we're the ones keeping the place running, they're letterhead. Texas: 67% of owners can amend the declaration. Wyoming is the DAO filing if we ever need a checking account. Function now. Paper when we have the count.

Don't egg the truck. Run the node.

https://extropyengine.com/hoa
https://github.com/00ranman/extropy-engine`;
