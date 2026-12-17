// Live Stripe Payment Links. The Side Door uses $1 units with adjustable quantity.
export const dollarCheckout = {
  monthlyAchUrl: "https://buy.stripe.com/00w6oHbgGgBN7PE4Xb5J600",
  yearlyCardUrl: "https://buy.stripe.com/00w7sLckKfxJfi6dtH5J601",
  sideDoorUrl: "https://buy.stripe.com/dRm8wP5WmfxJ3zocpD5J603",
} as const;

// Used by the homepage AI link only. Keep referrals separate from the funding page.
export const skipBusinessUrl = "https://helloskip.com/b/extropy-engine-llc?ref=RANDALL623";

export const dollarPage = {
  title: "Unfuck the world for a dollar a month",
  description:
    "I’ve got a receipt for the hinge. Where’s the one for your Saturday? Put in a dollar a month to find out if the Extropy Engine works, or run it yourself for free.",
  opener: "You can think I’m completely full of shit and still go, “Fuck it, it’s a dollar.”",
  lead: "You spend Saturday fixing my gate for free. I’ve got a receipt for the hinge, a receipt for the screws and absolutely nothing with your name on it. According to the paperwork, the fucking hinge installed itself.",
  who: "I’m Randall Gossett. I bury wire and train dogs for Invisible Fence, and after twelve hours of that I come home and work on this. I want to quit the fence job and build it full time.",
  ask: "I’m building the Extropy Engine, a public record of the part you did. A dollar a month helps me find out if it works.",
  gateUrl: "https://extropyengine.com/dollar/#gate",
  gate: {
    heading: "Who says you fixed my gate?",
    claim: "You do. That’s a claim.",
    measure:
      "Say we agreed up front the gate has to latch ten times out of ten without me lifting it with my foot. You fix it Saturday. I check it Sunday.",
    result: "I like you. I watched you work your ass off. It’s still nine.",
    fix: "Both entries stay on the record. The job stays open. You adjust the hinge, I try again, ten out of ten. Now you’ve got a verified fix. That’s how you earn standing.",
    standing: "You could’ve sent me a thousand dollars at nine. You’d still be at nine.",
  },
  pocket: {
    heading: "Start your own pocket of sanity",
    lead: "If it’s between sending me a dollar and running your own pocket, keep the dollar. The pocket’s worth more to me.",
    steps:
      "Say I drive forty minutes to pick up a part and the guy at the counter goes, “Oh, your other guy already picked it up.” I’ve got a satellite telling me which fucking lane to be in and I just waved at the part on my way here.",
    group:
      "Me, the other guy and whoever sent us. There’s your pocket.",
    tryIt:
      "Pick the dumbest way something gets handled where you work or live and grab the people it keeps happening to. For us, whoever’s going puts “I’ve got it” next to the order before they leave. Next ten orders, somebody else checks the trip log. Did we get all ten parts without sending two trucks for one? Write down who changed what and how it went. Especially if it went to shit.",
    node: "You’re a node. Take the public protocol and run your own project. If you need my permission, I’ve built a franchise and apparently I’m still in the fence business.",
    test: "I can’t afford to run every test. Beat me to it. If we send two trucks again on Tuesday, reopen it. Now we know exactly where to start looking.",
  },
  money: {
    heading: "Where the dollar goes",
    bills: "Right now I install Invisible Fence. That paycheck covers my rent, keeps the lights on and, in what I consider a spectacular oversight on the part of the fence industry, funds my exit from the fence industry.",
    tests: "For now, the money that comes in here goes straight into building the Engine and setting up small field tests. Take the two trucks. I want to hand a crew the spec, get the hell out of their way and see if they still send two guys for the same part.",
    results: "How many people tried it? How many orders? How many trips before and after? Did every part get there? Did anybody use it a second time without me standing there? I’ll publish the numbers right next to the version of the spec they used.",
    miss: "If it takes them eleven trips instead of ten, congratulations, we’ve invented traffic. That goes up too.",
    time: "Once recurring support covers my paycheck and the company bills, I quit the fence job. Then yes, some of your dollars pay my rent. The Engine gets me first thing in the morning with coffee instead of twelve hours later with whatever brain cells made it home in the truck.",
    goal: "10,000 people × $1 a month = $10,000 a month before fees and expenses.",
    next: "Beyond those bills, the money goes toward research, equipment and setting up nodes for free, starting with homeless communities and the nonprofits already working there. They run their own damn nodes.",
  },
  challenge:
    "I’ll take one skeptic who actually tries this over a hundred silent followers. Can we write up the same repair twice, verify both entries and get credit twice for one hinge?",
  check:
    "If it counts twice, I’ve got work to do. If it holds, it passed one test. Either way you just did quality control for a guy you disagree with.",
  music: {
    intro:
      "The name on the papers is Randall Gossett. The name on the songs is Lladnaros. Same person, same work, different door.",
    listen:
      "Start with “Map Word” off Arguing with Strangers. See how far into your next argument you get before you catch both of you using the same word for two different things. I get royalties when you stream it on the music platforms.",
  },
  share:
    "I could pay for an ad and hope it finds the guy who’s going to ask what stops two assholes from signing off on each other’s bullshit. Or you could send him the gate. You knew exactly who I meant halfway through that sentence.",
  follow:
    "Follow me, like it, leave a comment, share it wherever you already waste time. That’s my ad budget.",
  terms: "Extropy Engine LLC is a for-profit company. This is a voluntary contribution.",
  disclosure:
    "Everything’s already free. Paying me gets you no ownership, no return, no extra say and no standing. Both subscriptions renew until you cancel.",
  monthly:
    "Stripe lets you enter your bank details manually. That can take one or two business days. I use bank debit because the fixed card fee eats a stupid amount of a dollar.",
  yearly: "Twelve bucks billed once a year. That way I pay the fixed card fee once.",
  once: "Set the quantity in Stripe. Five means five bucks. No renewal. It buys the same nothing the other two doors buy.",
} as const;

// Prepend a dated snapshot each week. Never carry a figure forward under a new date.
// Revenue is lifetime. Expenses cover only the calendar year through the given date.
export type DollarReport = {
  date: string;
  lifetimeRevenue: number;
  yearExpenses: number;
  note?: string;
  receiptsUrl?: string;
};
export const dollarReports: readonly DollarReport[] = [
  { date: "2026-12-16", lifetimeRevenue: 21.8, yearExpenses: 3592.88 },
];

export const dollarLinks = {
  quick: [
    ["Check my numbers", "#numbers"],
    ["Try to break it", "#break-it"],
    ["Play the music", "#listen"],
    ["Find me", "#follow"],
  ],
  proof: [
    ["Here’s the actual code", "https://github.com/00ranman/extropy-engine"],
    ["What’s still missing", "https://extropyengine.com/build"],
  ],
  pocket: [
    ["Get the public spec", "https://extropyengine.com"],
    ["Try the two-truck example", "/start/#money"],
    ["See the pockets", "https://extropyengine.com/pockets"],
  ],
  papers: [
    ["Read the papers", "https://independent.academia.edu/RGossett1"],
    ["Full spec", "https://extropyengine.com"],
    ["Signed Codex PDF", "https://extropyengine.com/docs/Extropy_Codex_v2.1_Comprehensive.pdf"],
    ["Break the math", "https://extropyengine.com/math"],
  ],
  listen: [
    ["Play the whole catalog free, no account", "https://extropyengine.com/music"],
    ["Play the album on Spotify", "https://open.spotify.com/album/559KWKWoLIGtu1CvND67Mm"],
  ],
  platforms: [
    ["Apple Music", "https://music.apple.com/us/album/arguing-with-strangers/6843847007"],
    ["YouTube Music", "https://music.youtube.com/playlist?list=OLAK5uy_moh4J6FQauAQVLT1L0MCL9FHyz3h4y4eA"],
    ["Tidal", "https://tidal.com/album/585623898/u"],
    ["Lladnaros on Spotify", "https://open.spotify.com/artist/0A1tRZXeo8dFeEWFycvjUV"],
    ["YouTube channel", "https://www.youtube.com/@Lladnaros"],
    ["Spotify podcast", "https://open.spotify.com/show/7G9pK1dHFCam95qQlFAMNE"],
  ],
  social: {
    Facebook: [
      ["Randall", "https://www.facebook.com/ranman42"],
      ["Extropy Engine", "https://www.facebook.com/61594612580921"],
      ["Lladnaros", "https://www.facebook.com/61579256259226"],
    ],
    Instagram: [
      ["@decentframework", "https://www.instagram.com/decentframework"],
      ["@gossettrandall", "https://www.instagram.com/gossettrandall"],
    ],
    "Other accounts": [
      ["Threads", "https://www.threads.com/@decentframework"],
      ["X", "https://x.com/lladnaros"],
      ["TikTok", "https://www.tiktok.com/@lladnaros"],
    ],
  },
} as const;
