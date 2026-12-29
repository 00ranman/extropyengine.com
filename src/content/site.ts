export const site = {
  name: "Extropy Engine",
  person: "Randall Gossett",
  palindrome: "Sorandall",
  wordmarkLeft: "Extropy",
  wordmarkRight: "Engine",
  tagline: "Start your own pocket of sanity.",
  description:
    "Extropy Engine — protocol, papers, and systems work by Randall Gossett. A free book, three studio albums, and research on entropy reduction and emergence-first governance.",
  year: 2026,
} as const;

export type NavLink = { label: string; href: string };
export type NavItem = NavLink | { label: string; groups: readonly { title: string; links: readonly NavLink[] }[] };

export const primaryNav: readonly NavItem[] = [
  { label: "Start here", href: "/start" },
  { label: "Start a pocket", href: "/pockets" },
  {
    label: "How it works",
    groups: [
      {
        title: "The basics",
        links: [
          { label: "How it runs", href: "/how-it-runs" },
          { label: "The loop", href: "/web3/loop" },
          { label: "FAQ", href: "/faq" },
          { label: "Glossary", href: "/glossary" },
        ],
      },
      {
        title: "Try it yourself",
        links: [
          { label: "Interactive Engine map", href: "/notebook/" },
          { label: "Interactive demos", href: "/demo/" },
          { label: "House and field guides", href: "/house/" },
          { label: "Try the till", href: "/mvt" },
          { label: "Homeowners associations", href: "/hoa" },
          { label: "Clone a node", href: "/web3/node" },
          { label: "Web3", href: "/web3" },
        ],
      },
      {
        title: "Behind the project",
        links: [
          { label: "Build status", href: "/build" },
          { label: "Open problems", href: "/open-problems" },
          { label: "About Randall", href: "/about" },
          { label: "Follow Randall", href: "/#follow" },
          { label: "Supporters", href: "/supporters" },
        ],
      },
    ],
  },
  {
    label: "Library",
    groups: [
      {
        title: "Read first",
        links: [
          { label: "Read the book", href: "/book" },
          { label: "Research papers", href: "/papers" },
          { label: "All documents", href: "/docs" },
          { label: "Distributed Charter", href: "/charter" },
          { label: "Tech Spec v3.5", href: "/docs/extropy-engine-technical-docs-v3.5.pdf" },
          { label: "Codex v2.1", href: "/docs/Extropy_Codex_v2.1_Comprehensive.pdf" },
        ],
      },
      {
        title: "Check the math",
        links: [
          { label: "Math", href: "/math" },
          { label: "Letter key", href: "/key" },
          { label: "Working Formula Sheet", href: "/docs/Extropy_Engine_Formula_Sheet.pdf" },
          { label: "Meter Math", href: "/docs/Meter_Math.pdf" },
          { label: "Defaults", href: "/defaults" },
          { label: "Meters, not bags", href: "/tokenomics" },
        ],
      },
      {
        title: "Verification",
        links: [
          { label: "Closing the Loop", href: "/papers/closing-the-loop" },
          { label: "What an Order Book Does to a Claim", href: "/papers/what-an-order-book-does" },
          { label: "Order book paper (PDF)", href: "/docs/What_an_Order_Book_Does_to_a_Claim.pdf" },
          { label: "Liquidity Corrupts Verification", href: "/papers/liquidity-and-decay" },
          { label: "DAG Architecture", href: "/docs/DAG_Architecture_Breakdown.pdf" },
        ],
      },
      {
        title: "Theory",
        links: [
          { label: "Universal Times v4.2", href: "/docs/Universal_Times_v4.2.pdf" },
          { label: "When the Signal Eats the Source", href: "/docs/When_the_Signal_Eats_the_Source.pdf" },
          { label: "God as Emergent Entropy Reduction", href: "/docs/God_as_Emergent_Entropy_Reduction.pdf" },
          { label: "Emergence-First GUT", href: "/docs/An_Emergence_First_Grand_Unified_Theory_v2_referenced.pdf" },
        ],
      },
    ],
  },
  {
    label: "Music & video",
    groups: [
      {
        title: "Music",
        links: [
          { label: "Play Lladnaros", href: "/music" },
          { label: "Lyrics", href: "/lyrics" },
          { label: "Music videos", href: "https://www.youtube.com/playlist?list=PLDvyw8u2wal2a-d9dfjih8ewRqg5qbbMk" },
          { label: "Lyric videos", href: "https://www.youtube.com/playlist?list=PLDvyw8u2wal23xqocgvMXxevRFFq8S1Kw" },
        ],
      },
      {
        title: "Listen",
        links: [
          { label: "Podcast", href: "/podcast" },
          { label: "Blog", href: "/blog" },
          { label: "Research Pod", href: "/research-pod" },
          { label: "Redacted", href: "/redacted" },
        ],
      },
      {
        title: "Watch",
        links: [
          { label: "Explainer videos", href: "https://www.youtube.com/playlist?list=PLDvyw8u2wal1AnvXoTCL8StWzLdKzR8d_" },
          { label: "YouTube channel", href: "https://www.youtube.com/@Lladnaros" },
        ],
      },
    ],
  },
  { label: "$1 a month", href: "/dollar" },
];

export const book = {
  title: "Unf*ck the World for a Dollar",
  tagline: "They want fire. I bring fungus.",
  byline: "A book by Randall Gossett & Perplexity Computer.",
  description:
    "A field manual for surviving a glitched culture without losing your mind, your ethics, or your sense of humor. Free to read — honor system. If it hits, tip what it’s worth to you.",
  pdf: "/docs/Unfuck_The_World_For_A_Dollar.pdf",
  epub: "/docs/Unfuck_The_World_For_A_Dollar.epub",
  audio:
    "https://elevenreader.io/audiobooks/unf-ck-the-world-for-a-dollar-audiobook/fst6SabYYioSI1EfquSo",
  tip: "/dollar",
  cover: "/cover.jpg",
} as const;

export const spotifyArt = (hash: string) =>
  `https://i.scdn.co/image/ab67616d0000b273${hash}`;

export type MusicLinks = {
  spotify: string;
  apple: string;
  youtube: string;
};

export type Album = {
  year: number;
  title: string;
  tracks: number;
  blurb: string;
  art: string;
  links: MusicLinks;
  kind?: "album" | "ep";
};

export const albums: Album[] = [
  {
    year: 2026,
    title: "Arguing with Strangers",
    tracks: 14,
    blurb: "Fourteen tracks on the mechanics of modern arguments: maps sold as territory, scripts rehearsed before the fight starts, and the loudest stranger in the thread turning out to be the voice in your own head.",
    art: "/music/cover.jpg",
    links: {
      spotify: "https://open.spotify.com/album/559KWKWoLIGtu1CvND67Mm",
      apple: "https://distrokid.com/hyperfollow/lladnaros/arguing-with-strangers",
      youtube: "https://music.youtube.com/playlist?list=OLAK5uy_moh4J6FQauAQVLT1L0MCL9FHyz3h4y4eA",
    },
  },
  {
    year: 2026,
    title: "The Lladnaros EP",
    tracks: 7,
    kind: "ep",
    blurb: "Systems theory smuggled in as sound. If the machine can copy you, you were compressible.",
    art: spotifyArt("4de872d92d4f2385a55828c1"),
    links: {
      spotify: "https://open.spotify.com/album/6N5LplkywFAyXAXlX8J4kb",
      apple: "https://music.apple.com/us/album/the-lladnaros-ep/6786489841",
      youtube: "https://music.youtube.com/playlist?list=OLAK5uy_mEnJiMmWzeucRciwgbi7eYOd6Nj7-KReY",
    },
  },
  {
    year: 2026,
    title: "Unf*ck the World for a Dollar",
    tracks: 18,
    blurb: "The album companion to the book. Bigger tent than three chords.",
    art: spotifyArt("d2bdf809d89a7f17b3066060"),
    links: {
      spotify: "https://open.spotify.com/album/6zfPqSX9aI6xSg5wibMUlq",
      apple: "https://music.apple.com/us/album/unf-ck-the-world-for-a-dollar/1881847933",
      youtube: "https://music.youtube.com/browse/MPREb_PL8FalMLQzm",
    },
  },
  {
    year: 2025,
    title: "The Glitch Was Me",
    tracks: 25,
    blurb: "The origin story in glitch and electronics.",
    art: spotifyArt("f2ab9a76673f72fd5248fa08"),
    links: {
      spotify: "https://open.spotify.com/album/0KASNP03vhiZLTENy3sg8s",
      apple: "https://music.apple.com/us/album/the-glitch-was-me/1844756326",
      youtube: "https://music.youtube.com/browse/MPREb_9lssob7lsKb",
    },
  },
  {
    year: 2025,
    title: "Patterns and Mouth Noises",
    tracks: 14,
    blurb: "Consensus hell and syntax sabotage. Mouth noises, machines, a little hop.",
    art: spotifyArt("9681bd6f34e00e40444dc16c"),
    links: {
      spotify: "https://open.spotify.com/album/12RvKFIT6zbj64UekqdYDZ",
      apple: "https://music.apple.com/us/album/patterns-and-mouth-noises/1832465671",
      youtube: "https://music.youtube.com/browse/MPREb_nCdXQ6PJ0Ry",
    },
  },
];

export type Single = {
  year: number;
  title: string;
  desc: string;
  art: string;
  links?: MusicLinks;
  src?: string;
};

export const singles: Single[] = [
  {
    year: 2026,
    title: "Weaponized Transparency",
    desc: "First line: They want systems / I give them ecosystems. NDA into a beat drop. Talking about systems while fucking with them.",
    art: spotifyArt("4de872d92d4f2385a55828c1"),
    links: {
      spotify: "https://open.spotify.com/search/Lladnaros%20Weaponized%20Transparency",
      apple: "https://music.apple.com/us/search?term=Lladnaros%20Weaponized%20Transparency",
      youtube: "https://music.youtube.com/search?q=Lladnaros%20Weaponized%20Transparency",
    },
  },
  {
    year: 2026,
    title: "Inside the Machine",
    desc: "First line: Timeline says punk was always left wing. Punk sold as merch — recuperation, Dookie, inventory.",
    art: spotifyArt("c5943e8bc994579a352bfee3"),
    links: {
      spotify: "https://open.spotify.com/search/Lladnaros%20Inside%20the%20Machine",
      apple: "https://music.apple.com/us/search?term=Lladnaros%20Inside%20the%20Machine",
      youtube: "https://music.youtube.com/browse/MPREb_JNNF2oQdqOq",
    },
  },
  {
    year: 2026,
    title: "Fake Slop",
    desc: "First line: You're doing that thing where words replace reality again. If it's slop, where's the slop?",
    art: spotifyArt("b1cf7b7204dd0a6e4f7f8ff8"),
    links: {
      spotify: "https://open.spotify.com/search/Lladnaros%20Fake%20Slop",
      apple: "https://music.apple.com/us/search?term=Lladnaros%20Fake%20Slop",
      youtube: "https://music.youtube.com/browse/MPREb_QD9B9qAvaBQ",
    },
  },
  {
    year: 2025,
    title: "Procedural Ghostride",
    desc: "First line: Welcome to the bus with no driver. Incentives, no conspiracy.",
    art: spotifyArt("fd4a3cbf66778ccbae490ea0"),
    links: {
      spotify: "https://open.spotify.com/search/Lladnaros%20Procedural%20Ghostride",
      apple: "https://music.apple.com/us/search?term=Lladnaros%20Procedural%20Ghostride",
      youtube: "https://music.youtube.com/browse/MPREb_f7FCnmlmLiq",
    },
  },
  {
    year: 2025,
    title: "No One’s Lying",
    desc: "Everyone’s telling their truth. The truths don’t fit. Welcome to consensus collapse.",
    art: spotifyArt("7104a2cb05f376b50d5675ae"),
    links: {
      spotify: "https://open.spotify.com/search/Lladnaros%20No%20One%20Lying",
      apple: "https://music.apple.com/us/search?term=Lladnaros%20No%20One%20Lying",
      youtube: "https://music.youtube.com/browse/MPREb_RlDp0FzJL4B",
    },
  },
  {
    year: 2025,
    title: "Kill the Arc",
    desc: "Trained to read everything as narrative — conflict, resolution, hero. Drop the arc and the world stops making the wrong kind of sense.",
    art: spotifyArt("7d747071abf8273075292291"),
    links: {
      spotify: "https://open.spotify.com/search/Lladnaros%20Kill%20the%20Arc",
      apple: "https://music.apple.com/us/search?term=Lladnaros%20Kill%20the%20Arc",
      youtube: "https://music.youtube.com/browse/MPREb_JRiUL7fCl8p",
    },
  },
  {
    year: 2025,
    title: "Clap if You’re Programmed",
    desc: "A roll call for everyone running someone else’s code.",
    art: spotifyArt("7514d55cd0f21570a019f6f3"),
    links: {
      spotify: "https://open.spotify.com/search/Lladnaros%20Clap%20if%20Programmed",
      apple: "https://music.apple.com/us/search?term=Lladnaros%20Clap%20if%20Programmed",
      youtube: "https://music.youtube.com/browse/MPREb_i68cAhcswmq",
    },
  },
  {
    year: 2025,
    title: "Civilizational Facepalm",
    desc: "Left, right, doesn't matter — everyone's running TikTok-tier reasoning and rationalizing the result. The facepalm is bipartisan.",
    art: spotifyArt("8498fb050928b439bc5f829a"),
    links: {
      spotify: "https://open.spotify.com/search/Lladnaros%20Civilizational%20Facepalm",
      apple: "https://music.apple.com/us/search?term=Lladnaros%20Civilizational%20Facepalm",
      youtube: "https://music.youtube.com/browse/MPREb_8aXwLKiQ3a7",
    },
  },
  {
    year: 2025,
    title: "What is God? (Really)",
    desc: "Reframing God as entropy reduction. Not a being — a direction.",
    art: spotifyArt("0ce6e66e89007268851014be"),
    links: {
      spotify: "https://open.spotify.com/search/Lladnaros%20What%20is%20God",
      apple: "https://music.apple.com/us/search?term=Lladnaros%20What%20is%20God",
      youtube: "https://music.youtube.com/browse/MPREb_BrwfCt4Fpjo",
    },
  },
  {
    year: 2025,
    title: "Stan (Recursive Variant)",
    desc: "Devotion as a closed loop. The fan as the algorithm’s training data.",
    art: spotifyArt("6fd5ed206ebfeb4a4a068b3e"),
    links: {
      spotify: "https://open.spotify.com/search/Lladnaros%20Stan%20Recursive",
      apple: "https://music.apple.com/us/search?term=Lladnaros%20Stan%20Recursive",
      youtube: "https://music.youtube.com/browse/MPREb_SDgvD1LQkS5",
    },
  },
  {
    year: 2025,
    title: "Cult of Disagreement",
    desc: "Religion, politics, pop fandoms — pick your flavor, it's all cult. The disagreement is the doctrine.",
    art: spotifyArt("388ab0ca2862e574e1aeb9f6"),
    links: {
      spotify: "https://open.spotify.com/search/Lladnaros%20Cult%20of%20Disagreement",
      apple: "https://music.apple.com/us/search?term=Lladnaros%20Cult%20of%20Disagreement",
      youtube: "https://music.youtube.com/browse/MPREb_h9aVHSssVdX",
    },
  },
  {
    year: 2025,
    title: "I Wrote This With My Eyes Closed",
    desc: "I'm right because I'm trying to be wrong. Assume you're wrong first — that's how you get to right.",
    art: spotifyArt("7d931ac997b671340205d3a7"),
    links: {
      spotify: "https://open.spotify.com/search/Lladnaros%20Eyes%20Closed",
      apple: "https://music.apple.com/us/search?term=Lladnaros%20Eyes%20Closed",
      youtube: "https://music.youtube.com/browse/MPREb_h2syhVxEHIW",
    },
  },
  {
    year: 2025,
    title: "Paradox Eater",
    desc: "A middle finger to the Copenhagen interpretation. Bohr, your wave function can collapse on its own.",
    art: spotifyArt("a04c89b4a08aeb606521fd0d"),
    links: {
      spotify: "https://open.spotify.com/search/Lladnaros%20Paradox%20Eater",
      apple: "https://music.apple.com/us/search?term=Lladnaros%20Paradox%20Eater",
      youtube: "https://music.youtube.com/browse/MPREb_yeVvTZZ5Vxt",
    },
  },
  {
    year: 2025,
    title: "In The Loop",
    desc: "We're hamsters mashing buttons for pellets. We just call the wheel social media.",
    art: spotifyArt("d917b2270bf72957ea473cd2"),
    links: {
      spotify: "https://open.spotify.com/track/7bZkjTRaI0TG8Y01SJWsUq",
      apple: "https://music.apple.com/us/search?term=Lladnaros%20In%20The%20Loop",
      youtube: "https://music.youtube.com/browse/MPREb_VZWfcMIgEui",
    },
  },
  {
    year: 2025,
    title: "The Real Magic",
    desc: "What’s left after you stop pretending. The trick that isn’t one.",
    art: spotifyArt("275a8022b4ebf1692f4132e6"),
    links: {
      spotify: "https://open.spotify.com/track/75SGzqJg1nDpZbw4c6MmB3",
      apple: "https://music.apple.com/us/search?term=Lladnaros%20The%20Real%20Magic",
      youtube: "https://music.youtube.com/browse/MPREb_XruCUBTRkUi",
    },
  },
];

export const artistLinks = [
  { label: "Full Artist Page on Spotify", href: "https://open.spotify.com/artist/0A1tRZXeo8dFeEWFycvjUV" },
  { label: "Apple Music", href: "https://music.apple.com/us/artist/lladnaros/1832295144" },
  { label: "YouTube Music", href: "https://music.youtube.com/channel/UC3iGZhDXGibTldct5mwSUVg" },
  { label: "Amazon Music", href: "https://music.amazon.com/artists/B0FLWNSHT4/lladnaros" },
  { label: "iHeartRadio", href: "https://www.iheart.com/artist/lladnaros-47716118/" },
] as const;

export type Paper = {
  tag: string;
  title: string;
  href: string;
  academia?: string;
};

export const papers: Paper[] = [
  {
    tag: "New · Journal article · 27 Nov 2026",
    title: "Loop Theory: A Notation for Whether the Loop Came Back",
    href: "https://doi.org/10.5281/zenodo.24616222",
  },
  {
    tag: "New · Working paper · 26 Nov 2026",
    title: "The Dollar Is the Test: A Funding Instrument, a Public Wager, and an Advertisement That Discloses Itself",
    href: "https://doi.org/10.5281/zenodo.24574957",
  },
  {
    tag: "Charter · 6 Sep 2026",
    title: "Distributed Charter",
    href: "/charter",
  },
  {
    tag: "Meters · 6 Sep 2026",
    title: "Meter Math (PDF)",
    href: "/docs/Meter_Math.pdf",
  },
  {
    tag: "Tokenomics",
    title: "Meters, not bags",
    href: "/tokenomics",
  },
  {
    tag: "Defaults · 7 Sep 2026",
    title: "H_cap, λ, β — numbers and who may change them",
    href: "/defaults",
  },
  {
    tag: "World line · 7 Sep 2026",
    title: "Meters, routes, twenty years",
    href: "/docs/WORLD_LINE.md",
  },
  {
    tag: "Working paper · 22 Sep 2026",
    title: "What an Order Book Does to a Claim",
    href: "/papers/what-an-order-book-does",
  },
  {
    tag: "Working paper · PDF · 22 Sep 2026",
    title: "What an Order Book Does to a Claim (PDF)",
    href: "/docs/What_an_Order_Book_Does_to_a_Claim.pdf",
  },
  {
    tag: "Working paper · 4 Sep 2026",
    title: "Liquidity Corrupts Verification",
    href: "/papers/liquidity-and-decay",
  },
  {
    tag: "Working lock · 29 Aug 2026",
    title: "Working Formula Sheet",
    href: "/docs/Extropy_Engine_Formula_Sheet.pdf",
  },
  {
    tag: "New · Music / Criticism",
    title: "Closing the Loop",
    href: "/papers/closing-the-loop",
  },
  {
    tag: "New · Codex · V2.1",
    title: "Extropy Codex, Version 2.1, Comprehensive Edition",
    href: "/docs/Extropy_Codex_v2.1_Comprehensive.pdf",
  },
  {
    tag: "Tech Spec · V3.5 · 11 Sep 2026",
    title: "Extropy Engine Technical Specification v3.5",
    href: "/docs/extropy-engine-technical-docs-v3.5.pdf",
  },
  {
    tag: "New · Time · V4.2",
    title: "Universal Times v4.2",
    href: "/docs/Universal_Times_v4.2.pdf",
  },
  {
    tag: "Epistemology",
    title: "When the Signal Eats the Source",
    href: "/docs/When_the_Signal_Eats_the_Source.pdf",
  },
  {
    tag: "DAG Architecture",
    title: "DAG Architecture Breakdown",
    href: "/docs/DAG_Architecture_Breakdown.pdf",
  },
  {
    tag: "Framework · V4",
    title:
      "The Framework: An Emergence-First Theory of Adaptation, Governance, and Everything in Between",
    href: "https://doi.org/10.5281/zenodo.24520535",
  },
  {
    tag: "Philosophy",
    title: "Reality Forks: A Recursive Guide to Rethinking Everything",
    href: "https://doi.org/10.5281/zenodo.24520615",
  },
  {
    tag: "GUT",
    title:
      "An Emergence-First Grand Unified Theory: Systems, Feedback, and Emergent Governance",
    href: "/docs/An_Emergence_First_Grand_Unified_Theory_v2_referenced.pdf",
  },
  {
    tag: "Theology",
    title: "God as Emergent Entropy Reduction: A Falsifiable Framework",
    href: "/docs/God_as_Emergent_Entropy_Reduction.pdf",
  },
];

export const earlierEditions: Paper[] = [
  {
    tag: "Music / Criticism · July 2026",
    title: "Signal, Loop, and Story",
    href: "https://doi.org/10.5281/zenodo.24520482",
  },
  {
    tag: "Codex · V2.0",
    title: "Extropy Codex, Version 2.0, Comprehensive Edition",
    href: "https://www.academia.edu/169680038/Extropy_Codex_Version_2_0_Comprehensive_Edition",
  },
  {
    tag: "Codex",
    title: "Extropy Codex: Comprehensive Technical Specification",
    href: "/docs/Extropy_Codex_Technical_Specification_Final.pdf",
  },
  {
    tag: "Tech Docs · V3.1.2",
    title: "Extropy Engine Technical Docs v3.1.2 (superseded)",
    href: "/docs/extropy-engine-technical-docs-v3.1.2.pdf",
  },
  {
    tag: "Time",
    title:
      "Universal Times: Dual-System Temporal Infrastructure, Entropy Economics & the Post-Calendar Coordination Problem",
    href: "https://doi.org/10.5281/zenodo.24520328",
  },
];

export const zenodoArchive: { kind: string; title: string; doi: string }[] = [
  { kind: "Framework note", title: "God as Emergent Entropy Reduction: A Falsifiable Framework", doi: "10.5281/zenodo.24520249" },
  { kind: "Codex", title: "Extropy Codex, Version 2.1 Comprehensive Edition: A Non-Extractive Contribution Ledger for Verified Entropy Reduction — Full Technical Reference", doi: "10.5281/zenodo.24520302" },
  { kind: "Specification", title: "Universal Times: Dual-System Temporal Infrastructure, Entropy Economics, and the Post-Calendar Coordination Problem", doi: "10.5281/zenodo.24520328" },
  { kind: "Specification", title: "Universal Times v4.2", doi: "10.5281/zenodo.24520353" },
  { kind: "Specification", title: "Extropy Engine v3.1 Technical Specification for Digital Autarky and Measurable Entropy Reduction", doi: "10.5281/zenodo.24520387" },
  { kind: "Specification", title: "Extropy Engine Technical Specification v3.5: A Contribution Ledger for Verified Entropy Reduction", doi: "10.5281/zenodo.24520409" },
  { kind: "Paper", title: "When the Signal Eats the Source", doi: "10.5281/zenodo.24520435" },
  { kind: "Book", title: "Unf*ck the World for a Dollar", doi: "10.5281/zenodo.24520446" },
  { kind: "Working paper", title: "What an Order Book Does to a Claim", doi: "10.5281/zenodo.24520466" },
  { kind: "Paper", title: "Signal, Loop, and Story: A Practice-Based Lyric Analysis and Audit Invitation", doi: "10.5281/zenodo.24520482" },
  { kind: "Paper", title: "Extropy Engine DAG Architecture: Person-as-DAG, Convergence-Based Minting, and Retroactive Updateability via an IOTA Tangle-Inspired Ledger Substrate", doi: "10.5281/zenodo.24520506" },
  { kind: "Paper", title: "Formal Foundations for Emergence-First Governance with Adaptive Goal Evolution and Convergent Validation in Decentralized Systems, Version 4.0", doi: "10.5281/zenodo.24520518" },
  { kind: "Paper", title: "The Framework: An Emergence-First Theory of Adaptation, Governance, and Everything in Between (V4)", doi: "10.5281/zenodo.24520535" },
  { kind: "Paper", title: "Closing the Loop: A Systems Audit of Signal, Story, and Recursion in the Lladnaros Catalog", doi: "10.5281/zenodo.24520553" },
  { kind: "Specification", title: "The XP Timekeeping System: Temporal DAG Infrastructure, Entropy Economics, and the Post-Calendar Coordination Problem", doi: "10.5281/zenodo.24520574" },
  { kind: "Paper", title: "Emergent Sovereignty Framework: Real Magic", doi: "10.5281/zenodo.24520582" },
  { kind: "Paper", title: "AcademicXP: A Peer Review Platform with Physics-Based Evaluation Metrics", doi: "10.5281/zenodo.24520593" },
  { kind: "Book draft", title: "Reality Forks: A Recursive Guide to Rethinking Everything (Complete Draft)", doi: "10.5281/zenodo.24520615" },
  { kind: "Paper", title: "Doctrine of Z: The Blueprint for Emergent Coherence", doi: "10.5281/zenodo.24520639" },
  { kind: "Working paper", title: "The Dollar Is the Test: A Funding Instrument, a Public Wager, and an Advertisement That Discloses Itself", doi: "10.5281/zenodo.24574957" },
  { kind: "Paper", title: "Loop Theory: A Notation for Whether the Loop Came Back", doi: "10.5281/zenodo.24616222" },
];

export type AppStatus = "live" | "dev" | "concept";

export const engineViews = {
  consumer: {
    title: "How a delivery should work",
    kicker: "LocalFlow",
    lines: [
      "Need a ride, a grocery run, a thing done. Post it.",
      "Someone nearby takes it. They do the work. Maybe they brought the car you don’t have.",
      "Measure what came back against the agreed test. If a grocery bag is missing, record that. The delivery stays open.",
      "Sign the reading. Finding the missing bag can be useful work in its own right. Check again when the driver comes back. Count the next delivery too, even if this one came in right.",
      "The prototype can still use an estimate when you confirm a delivery. That entry alone can’t tell you whether anyone counted the bags.",
    ],
  },
  house: {
    title: "What a house sees",
    kicker: "HomeFlow",
    lines: [
      "The household is a DFAO. Chores, IoT, the building. Thermodynamic measurement of the rooms you actually live in.",
      "Wipe the counter again. What had built up? What did the wipe remove? Checking whether it’s still clean is a separate question.",
      "Sensors can supply evidence. The cleaning and the inspection each need a measurable result to earn XP.",
    ],
  },
  quests: {
    title: "What a quest is",
    kicker: "Quest market",
    lines: [
      "Default grain: two to five minutes. Decomposition at the edge, not a priesthood.",
      "Reward can escalate if it sits. Validation-neighborhoods take blind slices. Volunteer role, not a class of people.",
      "A fresh inspection can be a quest. F discounts repeated work in the same class. Copying the last inspection adds no information.",
    ],
  },
  merchant: {
    title: "What a shop sees",
    kicker: "Emergent Product",
    formula: "EP = XP · L + λ · L",
    lines: [
      "Parallel system. Cash still clears. The overlay runs beside it as a check while the DAG learns. Absorption is ρ climbing, not a launch date.",
      "You do not have to work for the shop. CT is community standing on the web — same meter at grocery and laundry if they still speak the language. The shop only owns H: how much of that CT this ticket may use. Random shopping is allowed. It is just worse coupling for the web.",
      "Three standings. XP is the world. CT_W is the town web — same at every compatible till. H_cap is this till this pocket, Auto from signed cash. S is you at this house. β is CAT or on-duty this ticket. L = clip(H_cap · S · κ · CT_W · β, 0, 1). EP = XP · L + λ · L. Official skins show cash and the remainder.",
      "EP = XP · L + λ · L, born and burned in the same sale. λ keeps leaked XP from erasing a real local L. Early mesh: pennies. Staff still get wages.",
      "Cash skipped the old barter trap — the blacksmith who does not need your wheat today. Then cash became the thing people extract. This layer is the trade math without a matching want, and without a pile you can farm. Fiat still rings the rest until the mesh is dense enough that the layer can clear what you owe. Obsolete fiat is an attractor after that, not a year-one switch. Fridge does not lock. A house that juices L to harvest standing is farming; F, contest, and late burn still apply.",
    ],
  },
} as const;

export const engineGame = {
  kicker: "The game",
  title: "It's just a UI for your life",
  lead: "Picture what's on paper as a game that's going worldwide. You can log on through the internet you already have. That's not the only way, and it's not the correct way. Correct way: a cheap laptop, clone the repo, you're a node. Somebody else does the same thing. Nearby, you talk node to node — you don't even have to go through the internet. The internet is there so you can reach people who aren't next door. The nodes exchange signatures today. Zero-knowledge proofs are part of the design. This website is not that network.",
  why: "This is a game. The world already runs on unintended consequences. No special risk here. You don't need the whole object. You need the part for your seat. Other people check it. Then more people talk. Then more people do it. Play it on the life you're already living.",
} as const;

export const engineSignal = {
  kicker: "SignalFlow",
  title: "You do not score yourself",
  lead: "SignalFlow is one layer. It is not the Engine. LocalFlow is one face. It is not the Engine. The protocol you talk to is your assistant — ChatGPT, Claude, Gemini, or a model on your own box — plus your PSLL plus the network. That is how a claim gets packaged.",
  steps: [
    "You mow the lawn. You do not type in a number.",
    "SignalFlow reads the task, the time, your PSLL, and whatever evidence you attached — before/after photos live on the DAG.",
    "It proposes a provisional ΔS with the model you already trust. If-then. Lookers attach later, in parts. Not one stamp.",
    "If it holds, it settles into standing XP. If someone contests — later, even years later — it can still burn.",
  ],
  privacy:
    "Log in with a company and you are tethered to a company. Own hardware is how you stay unknown. A network-hosted model you can run without owning the rack is a later idea, not a product today.",
} as const;

export const engineNode = {
  kicker: "The node",
  title: "Keys stay on the box",
  lead: "Each laptop is an independent node. Hostinger is not the network. Security is: you hold the key, the mesh verifies signatures, and a bad actor cannot silently rewrite someone else's book.",
  did: "You do not apply for a DID. First boot writes a keypair on disk. The name is a did:key — W3C, from the public key, no registrar, no Microsoft, no Google. That is how you get one. Backup the file. Lose it and you are a new node. Standing does not teleport. did:web is optional if you want a domain on the document. Not required.",
  zkp: "The DID is the name. A ZKP is what you show — not the file. Prove one predicate: 21 or not, band ≥ n, confirmed this loop, not slashed, unique in this room. Prover builds the proof. Verifier checks the math. The till gets yes or no. That is a circuit, not a model. Not an LLM. Personal AI is not in this loop. Not your diary. Not the XP pile. ZKP circuits are not in Codex v2.1. Today the handshake is signatures. Same job, thinner proof later.",
  points: [
    { t: "On the box", d: "Keys, PSLL, postgres if you run the full stack — stay local. Do not punch the database at the WAN. You pull git. Nobody remote-admins you unless you handed them the key." },
    { t: "On the wire", d: "LAN talks node to node. WAN is TLS. Handshake is a signed hello plus capabilities. One captured node can lie about its own claims. It cannot quietly rewrite a neighbor's DAG. Other nodes check signatures and causal parents." },
    { t: "Sybil", d: "did:key is cheap on purpose. KYC is not the defense. Standing costs work. A new DID has no XP, no IT, no vote weight. Unique-in-DFAO ZKP is how one person does not vote fifty times in the same room. F punishes farmed loops." },
    { t: "Fake work", d: "Both edges have to agree. Evidence hangs on the vertex. Late burn still hits. Repeat-farming is F. A MICRO can puff a lawn. The DAG plus burn is how we live with that — not a speech about honesty." },
    { t: "Looking", d: "A common person can walk the DAG. They cannot do it silently. A look is a vertex. Stalking-shaped bursts can slash. Tills still get yes/no." },
  ],
  today: "Neighborhood-app writes did:key on first boot. Handshake is HTTPS + signatures, not production P2P. ZKP circuits are not in Codex v2.1.",
} as const;

export const engineWire = {
  kicker: "The pipe",
  title: "TCP is fine. Gossip-as-truth is not.",
  lead: "Don't invent ExtropyTCP. Packets already move. Web3 reinvented discovery, identity, and a global shout. That's not this pattern.",
  points: [
    { t: "Pipe", d: "TCP or QUIC. HTTPS today. libp2p + Noise later if it helps the handshake. Still a pipe. Not a new Layer 4." },
    { t: "LAN first", d: "Next door talks node to node. No DHT for neighbors. The internet is for people who aren't next door." },
    { t: "Proof", d: "ZKP on the wire. Diary on disk. The till gets yes or no. Not the file." },
    { t: "Looking", d: "A fetch is a vertex. Silent GET is a detectable act. That's not HTTP's default. That's the overlay." },
    { t: "Truth", d: "Causal DAG. Both edges agree. Not a lottery for a block. Not gossip as consensus." },
  ],
  today: "Sandbox handshake: HTTPS + Ed25519 signed JSON. Hello, capabilities, DAG replay, heartbeat. No DHT. No NAT magic.",
} as const;

export const engineFilm = {
  kicker: "The schematic",
  title: "Entropy economics",
  lead: "Seven minutes. Consensus vs coherence. The mint. Yes or no at the door. 0.99ⁿ. Watch it here. This is not a paper. Not a podcast.",
  src: "/video/entropy-economics.mp4",
  poster: "/video/entropy-economics.jpg",
  duration: "7:13",
} as const;

export const engineNotThat = {
  kicker: "Not a panopticon",
  title: "This domain is not the Engine",
  lead: "extropyengine.com is a website. Papers, a clock face, an RSS feed. Hostinger is not a node. The Engine is the git you clone onto a laptop. Keys stay on that laptop.",
  zkpKicker: "Yes or no. Not the license.",
  zkpLead:
    "The bartender needs one fact: old enough, or not. Handing him the license is the wrong machine. Birthday, street, photo, name. He does not need any of that. A zero-knowledge proof is the door asking one question and getting one bit back. The diary stays in the pocket.",
  chip:
    "Same shape as a password check that never sends the password. The till does not get a copy of your life. It gets allowed, or it does not. That is the whole trick. Notebooks that turn this into “chip versus photocopy” are mixing two objects. Drop that line. The door is enough.",
  loopTitle: "The door — five people, one question",
  loop: [
    {
      t: "You",
      d: "Hold the license. Diary stays in the pocket. Birthday, street, photo, name never leave your side.",
    },
    {
      t: "Your box",
      d: "The computer you plugged in. It looks at the license. It does not upload the ID. It answers one question. 21, or not. A phone is a screen that talks to this box. The phone does not run the node.",
    },
    {
      t: "The till",
      d: "The bartender's device. Asks: 21? Gets yes or no. Not the birthday. Not the street. Not the photo. Not a copy of the license.",
    },
    {
      t: "The book",
      d: "The DAG. Records that a check happened at this door. Not a filing cabinet of everyone who walked in.",
    },
    {
      t: "Later lookers",
      d: "Health inspector, a cop, a nosy neighbor, an AI hunting a closer. They can see that checks happened. If they want WHO, that look writes a line. You find out someone went hunting. Silent peeking is a detectable act.",
    },
  ],
  photocopy:
    "The panopticon version of the same door: you hand over the wallet. They copy the license. They file it in a city cabinet. Anyone with a badge opens the drawer. You never know who looked. That is a surveillance state. This is a yes or no at the door.",
  close:
    "A panopticon is one tower that can see every diary. A surveillance state is a central log you cannot opt out of. This has neither. The PSLL is a file on your disk. The class strip is public (class, mapper, ΔS, buckets, hashes) so like-cases can exist. Identity is a proof — yes or no — not the file, not the photos, not last year. Looking at WHO or bytes writes a vertex; a silent fetch is a detectable act. did:key on first boot, no registrar. Node to node on the LAN. Internet for people who aren't next door. That is not a watchtower with extra vocabulary. Treating a ledger you hold as a camera pointed at you is the category error.",
} as const;

const P = "https://github.com/00ranman/extropy-engine/tree/main/packages";

export const engineStack = {
  kicker: "The git",
  title: "One repo. That's the Engine.",
  lead: "github.com/00ranman/extropy-engine. Faces on this page. SignalFlow packages the claim. The kernel mints. Agree on a test. Do the work. Measure it. Record the result. Check again. Packages are skeletons. Contracts are the truth. Clone it.",
  groups: [
    {
      heading: "Faces",
      items: [
        { name: "LocalFlow", d: "Rides and errands. The prototype can record a provisional estimate on confirmation. A verified delivery needs a measured result.", href: `${P}/localflow` },
        { name: "HomeFlow", d: "Household / building. IoT, chores, rooms. Neighborhood app is the MESO board.", href: `${P}/homeflow` },
        { name: "Quest market", d: "2–5 minute grain. Escalation if it sits.", href: `${P}/quest-market` },
        { name: "Merchant till", d: "Strip mall. Cash still rings. EP dies in the sale.", href: `${P}/two-till-demo` },
        { name: "Neighborhood app", d: "MESO job board on a laptop. did:key on first boot. HomeFlow’s face, not a fifth religion.", href: `${P}/neighborhood-app` },
      ],
    },
    {
      heading: "Protocol",
      items: [
        { name: "SignalFlow", d: "Assistant + PSLL + routing. Packages the claim. Proposes ΔS. Not the whole Engine.", href: `${P}/signalflow` },
        { name: "Mesh", d: "Web3 as promised. Two boxes, signed loops, no bag. node packages/mesh/demo.mjs", href: `${P}/mesh` },
        { name: "Validation neighborhoods", d: "Blind slices of a claim, not a whole stamp. Volunteer task, not a validator class. Parts can be looked at 3–10 times, later.", href: `${P}/validation-neighborhoods` },
        { name: "Epistemology engine", d: "Mesh peer-review observability. The mesh reviews. This package witnesses it.", href: `${P}/epistemology-engine` },
        { name: "Decomposition kit", d: "Split a claim at the edge. Personal AI job, not a central pipeline.", href: `${P}/decomposition-kit` },
        { name: "PSLL-sync", d: "Personal Signed Local Log. Append-only, hash-chained, yours. Merkle-anchored to the DAG.", href: `${P}/psll-sync` },
        { name: "Identity", d: "did:key on the box. VCs, nullifiers, ZKP wrapper. Not a custodian.", href: `${P}/identity` },
        { name: "Credentials", d: "Cosmetic layer: badges, titles, seasons. Cannot steer mint.", href: `${P}/credentials` },
        { name: "Node handshake", d: "Signed hello, capabilities, DAG replay. HTTPS + signatures today.", href: `${P}/node-handshake` },
      ],
    },
    {
      heading: "Kernel",
      items: [
        { name: "xp-formula", d: "Canonical mint. XP = R × F × ΔS × (w · E) × log(1/Tₛ). Reputation never enters it.", href: `${P}/xp-formula` },
        { name: "xp-mint", d: "Mints when a loop closes with ΔS > 0. Enforces the criteria.", href: `${P}/xp-mint` },
        { name: "loop-ledger", d: "Closed verification loops as the atomic unit of value.", href: `${P}/loop-ledger` },
        { name: "dag-substrate", d: "Signed vertices, Lamport time, tip selection. The book.", href: `${P}/dag-substrate` },
        { name: "token-economy", d: "XP, CT, CAT, IT, EP. Records and meters. Influence cannot be purchased with XP. DT wallet slot is leftover.", href: `${P}/token-economy` },
        { name: "reputation", d: "Compressed evidence of past verification accuracy. Not a public ladder.", href: `${P}/reputation` },
        { name: "governance", d: "Proposal lifecycle inside a DFAO. Votes rewrite the room they are cast in.", href: `${P}/governance` },
        { name: "DFAO registry", d: "NANO → PLANETARY. Nested. Labels are suggestions, not fences.", href: `${P}/dfao-registry` },
        { name: "contracts", d: "Shared types, event bus, DB helpers. If-then, not a president.", href: `${P}/contracts` },
        { name: "bayesian", d: "Beta conjugate math. Portable. Used where the proxy needs a prior.", href: `${P}/bayesian` },
        { name: "ethics", d: "Guardrails as middleware. Harm, autonomy, humility. Not a sermon overlay.", href: `${P}/ethics` },
        { name: "temporal / Universal Times", d: "Decay clocks, seasons, hydrogen-anchored duration. Face on this site.", href: `${P}/temporal-service` },
        { name: "api-gateway", d: "One door for the microservices on YOUR node. Not a world server.", href: `${P}/api-gateway` },
      ],
    },
    {
      heading: "Held / leftover",
      items: [
        { name: "levelup-academy", d: "Held. Not a product. School is CAT + issuer on a lane. Overlay Chess.com / a district. Import a hash, not a two-way pipe.", href: "/docs/CAT-LANES.md" },
        { name: "extropialingo", d: "Held. Language is a lane, not an app brand.", href: `${P}/extropialingo` },
        { name: "ecosystem", d: "Held sketch. Skill DAG belongs on CAT. No EP conversion bag.", href: `${P}/ecosystem` },
        { name: "academia-bridge", d: "Paper receipts into the same book. Not a face.", href: `${P}/academia-bridge` },
      ],
    },
  ],
} as const;

export const engineLoop = [
  { code: "OPEN", note: "Task posted. Vertex on the DAG with causal parents. Evidence can hang off it." },
  { code: "CLOSED", note: "The agreed test held for that interval. XP depends on verified ΔS and the mint rules. Later checks stay linked. A supported challenge can trigger a burn." },
  { code: "BURNED", note: "A later verdict on that vertex. Same machine as late mint, the other way. Ordinary remaining pile after a decade is dust. See the 0.99ⁿ note." },
] as const;

export const engineDecay = {
  kicker: "Think it through",
  title: "What 0.99ⁿ actually does",
  lead: "1% of what is left, every 10 days. Not 1% of the original. Remaining after n idle 10-day ticks is 0.99ⁿ. Half-life ≈ 69 ticks (~1.9 years). It never hits zero in the reals. That is a map seam, not a fuse.",
  rows: [
    { t: "~1 year", d: "≈ 69% of that mint still there" },
    { t: "~1.9 years", d: "half-life. ≈ 50%" },
    { t: "~5 years", d: "≈ 16%" },
    { t: "~8 years", d: "≈ 5%" },
    { t: "~10 years", d: "dust of the original mint" },
  ],
  body: [
    "The long-horizon mechanism that still has weight is late mint, not late burn of a lawn. An ordinary loop, a decade on, is dust. Clawing that dust is a bookkeeping mark on a vertex. It is not a punishment that still moves a life.",
    "Late mint is the same machine going the other way: new evidence, citation-gated, a later huge ΔS — a student who becomes a Nobel, someone who actually fixes a broken piece of the world — writes a delta *now*. n = 0 on that delta. That is when thirty years later still matters. You get the delta of the proxy, not a second full paycheck, and only along asserted edges.",
    "Late burn of that same later-revealed harm is the symmetric case. It slashes remaining dust plus whatever new delta sat on that citation. It is not a time machine emptying the wallet. It does not reach back and un-mow the common. Treating “XP can be taken away in 30 years” as the headline, without the mint direction and without the 0.99ⁿ curve, is not the logistics.",
  ],
} as const;

export const engineTokens = [
  { t: "XP", d: "Global standing. The letters are XP. ΔS is the reduction. XP is the proxy on the ledger. You do not spend it. Access economy. Decays ~1% every 10 days of remaining." },
  { t: "CT", d: "Community standing on web W. Reputation lives here. Posted tasks mint it. Cash-wrap kills compatibility." },
  { t: "L", d: "clip(H_cap · S · κ · CT_W · β, 0, 1)." },
  { t: "EP", d: "Till spark. EP = XP · L + λ · L, then it burns." },
  { t: "CAT", d: "Skill record. Unique. Lane + level + issuer. Are you qualified to do this, and at what level. Not a pile." },
  { t: "IT", d: "This-proposal standing. clip(H_gov · S_gov · κ · CT_W · β_gov, 0, 1). Burns in the tally. Not a pile. Not Insight Token." },
  { t: "Lane", d: "Skill specialization on a signed record. Not a Domain Coin. Domain (the eight instruments) is an enum. Claiming a lane is a vertex, not a dropdown." },
] as const;

export const engineMath = {
  kicker: "If you care about the math",
  title: "Most people never see this",
  lead: "A signature records who confirmed the reading. A claim needs a measured result. A later inspection can earn XP for reducing uncertainty, even when the answer stays the same. The original fix only counts once.",
  formula: "XP = R × F × ΔS × (w · E) × log(1/Tₛ)",
  floor:
    "Floor: XP ≥ ΔS / cₗ². Irreducible form — a compression of the mint above, same job as E = mc² next to the full energy-momentum relation. Not the theory. Not a new physics law. Glossary has the line.",
  source: "packages/xp-formula — mint stamp canonical-v3.1.2. Engineering spec v3.5. Reputation never enters this formula. Tₛ is a slam window with a Δt cap; standing leak is 0.99ⁿ every 10 idle days.",
  terms: [
    { t: "R", d: "Rarity. Scarcity / base difficulty of this action class. Property of the loop, not the person. Not reputation." },
    { t: "F", d: "Frequency of Decay. Repeating the same class pays less. 1.0 the first time. Not falsifiability (that is script-ℱ)." },
    { t: "ΔS", d: "Verified entropy reduction. Must be > 0. The proxy. Not XP." },
    { t: "w · E", d: "Weighted emergence. Dot product of the eight-domain weight vector and this loop’s effort vector. The English is the song line. The mint is the product. Not a fifth letter." },
    { t: "Tₛ", d: "Slam window, not recency. Tₛ = exp(−λ min(Δt, Δt_cap)). Instant close → log = 0 → XP = 0, on purpose. Cap Δt so stalling is not a mint. Standing leak is 0.99ⁿ, a different clock." },
  ],
  body: [
    "We are open to a constant for “mowing a lawn.” We do not expect one. “Lawn” and “mowed” are words. Words drift. Linguistic relativity is not a vibe; it is why freezing a number and calling it a constant is often an ontological sleight of hand. You did not find physics. You froze a description.",
    "What we actually need is honesty about a proxy: a starting ΔS we attribute to a class of work — a lawn cut, a ride completed — and then we fine-tune it. Gas against the alternative. They would have driven themselves. They would have taken the bus. They would not have gone. Ozone, wear, idle time. Every extra scrap of data is another term in w · E, a cross-domain ΔS that gets less stupid.",
    "The glass of water is the same isolation trick. Econ 101 holds the glass still, moves you from a stream to a desert, and calls the difference ‘subjective value.’ The mesh changed. A dehydrated body is not the same thermodynamic object. No water nearby is not the same informational or biological state. Willingness-to-pay is a map of an isolated commodity. It is not a measurement of the coupled system. That debate is empty because it never opened the boundary.",
    "We start with the easy variables. We do not wait for a perfect lawn-mowing constant that will never arrive. The proxy gets more accurate as the graph fills in. That is the math. Not a religion of constants.",
    "You do not put yourself in for a score. SignalFlow and the model you trust propose the ΔS. Photos, duration, the alternative trip — those are terms. People will still try to oversell. That is the MICRO subjectivity problem. Evidence on the DAG plus late burn is how we live with it, not a claim that it cannot happen.",
  ],
} as const;

export const engineDag = {
  kicker: "The graph is the instrument",
  title: "Subjectivity is the start, not the attractor",
  lead: "The eight domains are a weighted vector, not eight sermons. A mediation and a mowed lawn do not share a constant. They share a DAG that gets denser. That is the claim. Overselling is the opening condition. Convergence is the bet.",
  points: [
    "Every closed loop hangs evidence and a provisional ΔS on a vertex with causal parents. Next time a similar fight, a similar lawn, the network has somewhere to look besides a vibe.",
    "Edge intelligence unveils only the ZKP the equation needs. Nobody sits on the diary. Digital Autarky is how you get detail without a panopticon.",
    "Landauer is the bridge, not a costume: information erased has a heat floor. Social and cognitive events are information events. Bits-equivalent is the stand-in — a proxy, not a worshipped constant. If later data contradicts it, it moves. Not a metaphor. Physicists who stop at that sentence are not the audience.",
    "A closed loop can still mint later. That is the long-horizon mechanism with weight: a later huge, cited ΔS — Nobel, a society-scale fix — writes a delta into the original vertex. Ordinary remaining pile at five years is ≈ 16% of that mint. A decade is dust. Late burn of that dust is a mark on a vertex, not a sword. Settled is not sacred. The graph is allowed to catch up.",
    "Curating that graph is work. A DAG specialist who makes the ledger more navigable is reducing entropy and minting XP. Human in the loop is not a disclaimer. It is a job the protocol pays.",
    "No extractive microtransaction at each hop. Transactionality is the loop itself. The machine talks to its own history. When interpretations of “this kind of fight” stop getting pushback, the needle moves less. That is calibration, not a cult of the founder — the founder has no privileged key.",
  ],
} as const;

export const engineGit = [
  {
    status: "live" as const,
    name: "Protocol kernel",
    note: "xp-formula, loop-ledger, dag-substrate, xp-mint. Happy path closes and settles. Docker Compose on the repo.",
    href: "https://github.com/00ranman/extropy-engine",
  },
  {
    status: "dev" as const,
    name: "Node handshake",
    note: "Two machines talk. Signed hello, capabilities, DAG replay, heartbeat. HTTPS + signatures today. Not production P2P.",
    href: "https://github.com/00ranman/extropy-engine/tree/main/packages/node-handshake",
  },
  {
    status: "dev" as const,
    name: "Universal Times",
    note: "Hydrogen-anchored clocks. Spec v4.2 is public. temporal-service in the monorepo. Face on this site.",
    href: "/universaltimes",
  },
  {
    status: "concept" as const,
    name: "Node kit",
    note: "Plug-in node, PSLL, optional sensor. For-profit. Not shipping. If you can clone, you do not need the box.",
    href: "https://github.com/00ranman/extropy-engine/blob/main/docs/VPS_NODE.md",
  },
] as const;

export const socials = [
  { label: "YouTube", href: "https://www.youtube.com/@Lladnaros" },
  { label: "X / Twitter", href: "https://x.com/lladnaros" },
  { label: "Threads", href: "https://www.threads.net/@decentframework" },
  { label: "Instagram", href: "https://www.instagram.com/decentframework" },
  { label: "Facebook", href: "https://www.facebook.com/Lladnaros" },
  { label: "TikTok", href: "https://www.tiktok.com/@lladnaros" },
  { label: "Reddit", href: "https://www.reddit.com/user/Few-Bluebird9443/" },
  { label: "GitHub", href: "https://github.com/00ranman" },
  { label: "Academia", href: "https://rgossett1.academia.edu" },
] as const;

export const docsIndex = [
  {
    title: "Tech Spec v3.5",
    href: "/docs/extropy-engine-technical-docs-v3.5.pdf",
    note: "Canonical engineering spec, 11 Sep 2026. https://extropyengine.com/docs/extropy-engine-technical-docs-v3.5.pdf — markdown https://extropyengine.com/docs/SPEC_v3.5.md. Five ledger objects, Auto H_cap, 10-day leak, CT_W, IT this-proposal. Codex 2.1 stays signed. Not Codex 3. Not spec 4.0.",
  },
  {
    title: "Defaults",
    href: "/defaults",
    note: "The live numbers. H_cap, λ, β, leaks, who may change them. Also /docs/DEFAULTS.md for scrapers.",
  },
  {
    title: "IT — this proposal",
    href: "/key#it",
    note: "clip(H_gov · S_gov · κ · CT_W · β_gov). Burns in the tally. Also /docs/IT.md.",
  },
  {
    title: "Meter math",
    href: "/math",
    note: "The other letters. Also /docs/METER-MATH.md.",
  },
  {
    title: "Letter key",
    href: "/key",
    note: "Stop remapping R, F, ΔS, L, EP.",
  },
  {
    title: "Extropy Codex v2.1",
    href: "/docs/Extropy_Codex_v2.1_Comprehensive.pdf",
    note: "Most recent signed Codex. Comprehensive Edition — F = Frequency of Decay, script-F = Falsifiability. canonical-v3.12, protocol v0.2 (August 2026)",
  },
  {
    title: "Working Formula Sheet",
    href: "/docs/Extropy_Engine_Formula_Sheet.pdf",
    note: "Working lock — records, meters, till spark. Tₛ is the slam window, not recency. Three clocks.",
  },
  {
    title: "Neighborhood MESO",
    href: "/hoa",
    note: "HOA-shaped wrapper on the Engine. One command, you are a node. Jobs, measured outcomes and follow-up checks.",
  },
  {
    title: "Universal Times v4.2",
    href: "/docs/Universal_Times_v4.2.pdf",
    note: "Hydrogen-anchored dual-system timekeeping, July 2026",
  },
  {
    title: "When the Signal Eats the Source",
    href: "/docs/When_the_Signal_Eats_the_Source.pdf",
    note: "Epistemology paper",
  },
  {
    title: "God as Emergent Entropy Reduction",
    href: "/docs/God_as_Emergent_Entropy_Reduction.pdf",
    note: "Falsifiable framework for divine function. Native. No sign-in.",
  },
  {
    title: "DAG Architecture Breakdown",
    href: "/docs/DAG_Architecture_Breakdown.pdf",
    note: "Architecture notes",
  },
  {
    title: "Emergence-First GUT",
    href: "/docs/An_Emergence_First_Grand_Unified_Theory_v2_referenced.pdf",
    note: "Grand unified theory",
  },
  {
    title: "Unf*ck the World for a Dollar",
    href: "/docs/Unfuck_The_World_For_A_Dollar.pdf",
    note: "The book (PDF)",
  },
] as const;

export const earlierDocs = [
  {
    title: "Signal, Loop, and Story",
    href: "https://doi.org/10.5281/zenodo.24520482",
    note: "July 2026 lyric analysis — recast as Closing the Loop",
  },
  {
    title: "Extropy Codex v2.0",
    href: "https://www.academia.edu/169680038/Extropy_Codex_Version_2_0_Comprehensive_Edition",
    note: "Superseded Comprehensive Edition (July 2026)",
  },
  {
    title: "Extropy Codex: Comprehensive Technical Specification",
    href: "/docs/Extropy_Codex_Technical_Specification_Final.pdf",
    note: "Earlier Codex edition",
  },
  {
    title: "Tech Spec 3.1.2",
    href: "/docs/extropy-engine-technical-docs-v3.1.2.pdf",
    note: "Superseded. Reliability / six-token / transfer-friction cartoon. Do not implement against it.",
  },
  {
    title: "Capture notes (not a Codex)",
    href: "/docs/CODEX_3_NOTES.md",
    note: "Unsigned working notes. Archive. Not current protocol.",
  },
  {
    title: "Universal Times (original)",
    href: "https://doi.org/10.5281/zenodo.24520328",
    note: "Pre-v4.2 dual-system timekeeping paper",
  },
] as const;

export const docsPages = [
  { title: "Build", href: "/build", note: "The git is the network. Clone it. Close a loop." },
  { title: "Start", href: "/start", note: "Try four examples on the map. You check the work." },
  { title: "Tokenomics", href: "/tokenomics", note: "The five meters." },
  { title: "Smart contracts", href: "/smart-contracts", note: "Named cases. Not crypto." },
  { title: "Carbon, debt, coordination", href: "/instead", note: "This does those jobs better." },
  { title: "Charter", href: "/charter", note: "Distributed Charter." },
  { title: "Fiat residual / ρ", href: "/rho", note: "Overlay-touch over cash." },
  { title: "DFAO", href: "/dfao", note: "Rooms. MICRO to PLANETARY." },
  { title: "Open problems", href: "/open-problems", note: "16 live gaps." },
  { title: "FAQ", href: "/faq", note: "The usual mix-ups." },
  { title: "Glossary", href: "/glossary", note: "Long dictionary." },
  { title: "Proof layers", href: "/proof-layers", note: "What a close is made of." },
  { title: "Neighborhood MESO", href: "/hoa", note: "HOA wrapper." },
  { title: "Sunset Oaks", href: "/hoa/sunset-oaks", note: "One neighborhood preset." },
  { title: "Try it", href: "/mvt", note: "Minimum viable till." },
  { title: "Web3 as promised", href: "/web3", note: "Two boxes. Signed loops. Why the last round was stupid." },
  { title: "Universal Times", href: "/universaltimes", note: "Hydrogen clock." },
] as const;

export const docsFiles = [
  { title: "DEFAULTS.md", href: "/docs/DEFAULTS.md", note: "Numbers. Who may change them." },
  { title: "IT.md", href: "/docs/IT.md", note: "This-proposal standing." },
  { title: "CAT-LANES.md", href: "/docs/CAT-LANES.md", note: "No academy product. Overlay an issuer. Import a hash." },
  { title: "WEB3.md", href: "/docs/WEB3.md", note: "Why the last round failed. Clone two boxes." },
  { title: "METER-MATH.md", href: "/docs/METER-MATH.md", note: "L, EP, leaks, H_cap." },
  { title: "DIAGRAM.md", href: "/docs/DIAGRAM.md", note: "Codex 3.0 map. Notebooks start here." },
  { title: "ARCHITECTURE.md", href: "/docs/ARCHITECTURE.md", note: "Faces, one router, one book." },
  { title: "engine.svg", href: "/docs/engine.svg", note: "The glance diagram. Four faces on SignalFlow." },
  { title: "SMART-CONTRACTS.md", href: "/docs/SMART-CONTRACTS.md", note: "If-then on a vertex." },
  { title: "IF-THEN.md", href: "/docs/IF-THEN.md", note: "Same logic, file name." },
  { title: "DISTRIBUTED_CHARTER.md", href: "/docs/DISTRIBUTED_CHARTER.md", note: "Charter source." },
  { title: "DFAO_Mechanics.md", href: "/docs/DFAO_Mechanics.md", note: "How a room votes knobs." },
  { title: "DOOR-DUPLICATE-DATA.md", href: "/docs/DOOR-DUPLICATE-DATA.md", note: "First hostile door." },
  { title: "LAW-SHAPED.md", href: "/docs/LAW-SHAPED.md", note: "Aimed off a Howey bag." },
  { title: "What_an_Order_Book_Does_to_a_Claim.pdf", href: "/docs/What_an_Order_Book_Does_to_a_Claim.pdf", note: "Printable long paper. Liquidity, demurrage, decay." },
  { title: "What_an_Order_Book_Does_to_a_Claim.md", href: "/docs/What_an_Order_Book_Does_to_a_Claim.md", note: "Liquidity, demurrage, decay. The build is last." },
  { title: "Liquidity_Corrupts_Verification.md", href: "/docs/Liquidity_Corrupts_Verification.md", note: "Why a pool kills the close." },
  { title: "WORLD_LINE.md", href: "/docs/WORLD_LINE.md", note: "Meters, routes, twenty years." },
  { title: "RECEIPTS-NOT-FACTIONS.md", href: "/docs/RECEIPTS-NOT-FACTIONS.md", note: "Graph over club." },
  { title: "TITLE-LOCK.md", href: "/docs/TITLE-LOCK.md", note: "Identify a song by first line." },
  { title: "llms-music.txt", href: "/llms-music.txt", note: "Scraper fingerprints. One block per song." },
  { title: "TRACK-JOBS.md", href: "/docs/TRACK-JOBS.md", note: "What each track is for." },
  { title: "LYRICS.md", href: "/docs/LYRICS.md", note: "Lyric dump. Not protocol." },
] as const;

export const docsPapers = [
  { title: "What an Order Book Does to a Claim (PDF)", href: "/docs/What_an_Order_Book_Does_to_a_Claim.pdf", note: "Printable. Gesell, carbon, cash. Engine last." },
  { title: "What an Order Book Does to a Claim", href: "/papers/what-an-order-book-does", note: "Long form. Gesell, carbon, cash. Engine last." },
  { title: "Liquidity Corrupts Verification", href: "/papers/liquidity-and-decay", note: "Working paper." },
  { title: "Closing the Loop", href: "/papers/closing-the-loop", note: "Music as closed loops." },
  { title: "Meter Math (PDF)", href: "/docs/Meter_Math.pdf", note: "Printable meters." },
  { title: "Distributed Charter (PDF)", href: "/docs/Distributed_Charter.pdf", note: "Printable charter." },
  { title: "Law Shaped (PDF)", href: "/docs/Law_Shaped.pdf", note: "Printable law-shaped note." },
  { title: "Working Formula Sheet", href: "/docs/Extropy_Engine_Formula_Sheet.pdf", note: "Working lock. If this fights the letter key, the key wins." },
  { title: "When the Signal Eats the Source", href: "/docs/When_the_Signal_Eats_the_Source.pdf", note: "Epistemology." },
  { title: "God as Emergent Entropy Reduction", href: "/docs/God_as_Emergent_Entropy_Reduction.pdf", note: "Falsifiable framework for divine function. Native PDF. No Academia wall." },
  { title: "DAG Architecture Breakdown", href: "/docs/DAG_Architecture_Breakdown.pdf", note: "Graph notes." },
  { title: "Emergence-First GUT", href: "/docs/An_Emergence_First_Grand_Unified_Theory_v2_referenced.pdf", note: "GUT paper." },
  { title: "Universal Times v4.2", href: "/docs/Universal_Times_v4.2.pdf", note: "Hydrogen-anchored time." },
  { title: "Closing the Loop (PDF)", href: "/docs/Closing_the_Loop.pdf", note: "Printable essay." },
  { title: "Unf*ck the World (PDF)", href: "/docs/Unfuck_The_World_For_A_Dollar.pdf", note: "The book. Appendix may lag the key." },
  { title: "Unf*ck the World (HTML)", href: "/docs/unfuck-the-world.html", note: "Same book in the browser." },
  { title: "Unf*ck the World (EPUB)", href: "/docs/Unfuck_The_World_For_A_Dollar.epub", note: "Same book." },
] as const;

