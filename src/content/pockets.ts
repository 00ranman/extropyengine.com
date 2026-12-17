/**
 * Pockets: the /pockets page.
 *
 * A pocket is any group running the Extropy Engine protocol on its own:
 * their place, their people, their rules. This page lists pockets as they
 * form and invites anyone to start one. The list starts EMPTY on purpose.
 * Randall does not seed it with his own activity: Pocket #1 is the first
 * independent group that closes a loop without him. Add entries to
 * `pocketsList` as pockets actually form, in their words, as they are.
 */

export const pocketsPage = {
  kicker: "Start your own pocket of sanity",
  title: "Pockets",
  lead: "A pocket is any group of people running the Extropy Engine protocol on their own. Their neighborhood, their people, their rules. This page lists them as they form. Right now the list is empty, and it stays empty until somebody starts one. That somebody does not need permission, because nobody is in charge of this. The spec got written and put out. What happens next is the test.",
} as const;

export type PocketSection = {
  heading: string;
  paragraphs: readonly string[];
};

export const pocketWhat: PocketSection = {
  heading: "What a pocket is",
  paragraphs: [
    "A pocket (the spec calls it a node) is a handful of people where you live who pick real problems, fix them, and keep a shared record that proves it: what the problem was, what fixed meant, who did it, who checked it. Fixed, verified, written down. The record is what makes the next fix easier to organize, because people can see who shows up and what got done.",
    "A pocket runs itself. It sets its own rules, keeps its own record, and links up with other pockets when it feels like it. Nobody approves a pocket, nobody franchises it, nobody takes a cut of it. If this spreads, it spreads because people copied it, not because anybody got recruited.",
    "Everything a pocket needs is free: the spec, the record format, all of it, right here at extropyengine.com. Nobody pays a toll to start, and nobody ever has to. You do not need an account or the right politics. You need a problem and a few people.",
  ],
};

export type Pocket = {
  /** Their name for it, in their words. */
  name: string;
  /** Where it runs, as specific as they want it. */
  place: string;
  /** When their first loop closed, e.g. "March 2027". */
  started: string;
  /** One or two sentences, theirs. */
  note: string;
  /** Their own link, if they have one. */
  href?: string;
};

/**
 * The list. Empty until an independent pocket forms. Do not seed it.
 * Pocket #1 belongs to the first group that closes a loop on its own.
 */
export const pocketsList: readonly Pocket[] = [];

export const pocketListEmpty = {
  heading: "The list",
  empty:
    "No pockets yet. Pocket #1 forms when somebody starts one. When it does, it gets listed here as it is: their name for it, their place, their rules, in their words. Not underneath anybody. Nobody is underneath anybody in a mesh.",
  notFounder:
    "My own work is not Pocket #1. A list that starts with the founder is a franchise brochure. The first entry belongs to the first group that closes a loop without me in the room.",
} as const;

export const pocketStart: PocketSection = {
  heading: "Start yours",
  paragraphs: [
    "Start with the thing that makes you go, “Why the hell do we still do it this way?” If two trucks keep getting sent for the same part, the two drivers and the person sending them are already your pocket. Change one thing. Agree up front on how you’ll tell if it helped, have somebody else check the next ten orders and keep the result even if you just invented a more complicated way to waste gas.",
    "When your first loop is closed, say so through the Connect links and your pocket goes on this page. Getting listed is not approval. It is just the record that it happened, which is the entire idea.",
    "If you want to fund the work of writing and maintaining the spec, supporters put in a dollar a month on The Dollar page. Start the pocket either way.",
  ],
};

/** The one-page Start a Pocket sheet, staged as a static asset. */
export const pocketSheetHref = "/start-a-pocket.html";
