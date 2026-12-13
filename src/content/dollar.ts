/**
 * The Dollar: the $1/month supporter page at /dollar.
 *
 * Live Stripe Payment Links are in the constants below (swapped in
 * Nov 18, 2026). The checkout buttons on /dollar go live automatically
 * when a URL is present and render in a disabled "checkout opens soon"
 * state while it is empty.
 */
export const dollarCheckout = {
  /** $1/month plan, paid by bank account (ACH). Main door. */
  monthlyAchUrl: "https://buy.stripe.com/00w6oHbgGgBN7PE4Xb5J600",
  /** $12/year plan, paid by card. */
  yearlyCardUrl: "https://buy.stripe.com/00w7sLckKfxJfi6dtH5J601",
  /** The Side Door: one-time, $1 per unit, buyer picks the quantity (Dec 12, 2026). */
  sideDoorUrl: "https://buy.stripe.com/dRm8wP5WmfxJ3zocpD5J603",
} as const;

export const dollarPage = {
  kicker: "The ask",
  title: "Unfuck the World for a Dollar",
  leadBefore:
    "You're already on the ask, so I'll skip the warmup. Fuck it, it's only a dollar. It buys you nothing. If you pay me $1 a month, I can build this full-time. It's that simple, and that dumb. It either works, or it doesn't. If it doesn't, you are out a dollar a month. The math is the real dare. Go ",
  leadLinkText: "break the math",
  leadAfter:
    ". It's public, and it is not hiding behind this paragraph. If it survives you, then ten thousand people doing the same thing funds the test full-time, and the ladder does not stop there.",
  spotifyArtist: "https://open.spotify.com/artist/0A1tRZXeo8dFeEWFycvjUV",
} as const;

export type DollarSection = {
  heading: string;
  paragraphs: readonly string[];
};

export const dollarWho: DollarSection = {
  heading: "Who is asking",
  paragraphs: [
    "By day I bury wire and train dogs for a living. Field work, twelve hour days. The name on the papers is Randall Gossett. The name on the songs is Lladnaros. Same person, same work, different door. I am not a founder with a pitch deck. I am a guy with a shovel, a dog, and a system that will not leave me alone.",
    "The Engine is the record of work that currently evaporates. You help your neighbor, you fix something, you teach somebody's kid, and there is nothing to show for it when the day is over. No pay, no record, no standing. Then the next day you do it again, and the system that counts everything misses it again. I am building the record that catches it. That is the whole job.",
  ],
};

export const dollarMoney: DollarSection = {
  heading: "Where the dollar goes",
  paragraphs: [
    "First it buys time, because right now the Engine gets whatever is left of me after the twelve hour day, and leftovers are a slow way to build anything. A few thousand dollars a month replaces the paycheck, and yes, a paycheck is bills, rent and lights and the unglamorous machinery that keeps a person fed and working. I am saying that at full volume because hiding it would be the scam. You were going to assume the dollar buys groceries. This way you don't have to. What you are buying is not the rent. It is the hours, every one of them pointed at this instead of at a fence line.",
    "Everything past the paycheck is research and nodes. Standing set up in the places the current system writes off, run by the people who live there, starting with homeless communities, because their work evaporates hardest. The nonprofits already doing the work get access donated and set up as their own operations in the mesh. Not underneath me. Nobody is underneath anybody in a mesh, that is the whole point of building it this way.",
  ],
};

export const dollarMath: DollarSection = {
  heading: "Ten thousand is a rounding error",
  paragraphs: [
    "Ten thousand people sounds like a crowd until you put it against the country. It is three thousandths of one percent of America. One person in every thirty-four thousand. I do not need a movement, I need one person in every thirty-four thousand to look at this and say, sure, a dollar.",
    "You spend more than a dollar on a gas station drink you forget in the truck. This dollar has an address. It goes to the hours, and the hours go to the test. Ten thousand of them, and the test is funded. That is the whole math. It is not a metaphor. It is a headcount.",
  ],
};

export const dollarFinePrint: DollarSection = {
  heading: "The fine print, said out loud",
  paragraphs: [
    "This is the part a lawyer would have written if I had one. I don't. So. This is a for-profit operation, not a charity and not an investment. Your dollar is buying my time to build a system that, if it works, makes the current one unnecessary. If it doesn't work, you paid a dollar to find out.",
    "And here is the whole bet, priced honest. If I am wrong, if the Engine never works and it is all a delusion, then I have wasted a year of my life and you have wasted twelve dollars. That is the worst case. It is not a retirement plan. It is not a grift. It is a dollar.",
  ],
};

export const dollarCheckoutCopy = {
  heading: "Set the dollar",
  lead: "Three doors, same dollar. Two of them subscribe, one of them doesn't. Pick the rail, the rest is automatic, cancel anytime.",
  monthly: {
    name: "$1 a month",
    rail: "Bank account (ACH)",
    body: "The main door. A bank debit costs less than a cent in fees, so nearly the whole dollar lands on the project. Every card rail in the country charges a thirty cent toll per transaction before the percentage even starts, and that toll is the entire reason everyone else's floor is five bucks. The bank rail is how a dollar stays a dollar.",
    button: "Subscribe: $1/month",
  },
  yearly: {
    name: "$12 a year",
    rail: "Card",
    body: "For people who would rather not link a bank account. One card charge a year, twelve dollars at a time, the toll paid once instead of twelve times. Same project, same standing offer: if I am wrong, you lost twelve bucks that year.",
    button: "Subscribe: $12/year",
  },
  sideDoor: {
    name: "The Side Door",
    rail: "One time",
    body: "No subscription, no renewal, no blank amount box. One unit is one dollar and you pick how many units: five units is five dollars, fifty is fifty, the quantity is the amount. Pay by bank account and the toll is under a cent, so the dollars land whole. Pay by card and Stripe takes its toll out of my side of it, the same thirty cents plus a slice the $12 door pays once a year. For people who want to fund the test once and walk away, or put in more than the monthly without signing up for anything. It buys the same nothing the other two doors buy.",
    button: "Give once: you pick the dollars",
  },
  pending:
    "Checkout is not open yet: the payment account is still being connected. When it finishes, these two buttons go live on this page and the ask starts.",
} as const;

export const dollarDoors: DollarSection = {
  heading: "Every door counts",
  paragraphs: [
    "No dollar to spare? Stream the music. It is on Spotify, YouTube, everywhere, under Lladnaros. Every stream puts a few cents toward the same rent. Every share puts the offer in front of a person who does have a dollar. The music is not a side project. It is the other door into the same room.",
    "And yes, this is the part where I tell you to follow the name. I'm not going to pretend it isn't. The name is Lladnaros, the work is the Engine, and the dollar is the ask. Follow the music, fund the test, or break the math. Pick one. All three count.",
  ],
};

/**
 * Randall's Skip (Hello Skip) business page, carrying his referral code.
 * The AI agent on that page answers questions about the Engine, and a
 * signup through the link earns the LLC referral credit and, since
 * Dec 13, 2026, an affiliate commission. One URL serves both jobs.
 */
export const skipBusinessUrl = "https://helloskip.com/b/extropy-engine-llc?ref=RANDALL623";

export const dollarAffiliate = {
  heading: "Ways to help that cost you nothing",
  paragraphs: [
    "The listings, the grants, the back office: Extropy Engine LLC runs that side of the operation on Skip (Hello Skip). Sign up for Skip through the link below and the LLC earns a referral credit, plus a cash commission now that Randall is an approved Skip affiliate. Same Skip, same price. The cut comes out of Skip's side, not yours.",
    "Disclosure, said out loud like everything else on this page: that is an affiliate link. Extropy Engine LLC gets paid when you sign up through it, and it costs you nothing extra.",
  ],
  button: "Sign up for Skip",
} as const;
