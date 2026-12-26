// The IDs also serve old /start/<topic> bookmarks via the static redirects.
export type Stop = {
  id: string;
  number: string;
  place: string;
  color: string;
  pin: [number, number];
  zone: string;
  hook: string;
  setup: string;
  question: string;
  options: [string, string];
  feedback: [string, string];
  evidence: string;
  check: string;
  calls: [string, string];
  result: [string, string];
  status: string;
  record: string;
  lesson: string;
  more: [string, string];
};

export const stops: readonly Stop[] = [
  {
    id: "physics",
    number: "01",
    place: "Backyard",
    color: "#ff8b52",
    pin: [458, 66],
    zone: "polygon(50% 3%, 70% 15%, 70% 33%, 50% 51%, 30% 34%, 30% 19%)",
    hook: "I fixed your gate. Would you let the dog out?",
    setup:
      "We agreed the gate has to latch ten times in a row, all by itself. I replace the hinge and send you a picture of a closed gate.",
    question: "What do you do before you let the dog out?",
    options: ["Go by the picture", "Swing it shut ten times"],
    feedback: [
      "I can take that picture while I’m holding the damn thing shut. You still need somebody on your end to try it.",
      "Now we’re measuring the thing the dog’s going to test the second a squirrel shows up.",
    ],
    evidence:
      "Swing one tests it. The next nine test it again. Nine clicks total. On the tenth swing you have to lift the gate half an inch with your foot.",
    check: "What goes in the record?",
    calls: ["Closed. I replaced the hinge.", "Open. Nine out of ten."],
    result: [
      "I did replace the hinge. If you’d hired me to replace a hinge, I’d be done. You hired me to keep the dog in the yard.",
      "Yep. We agreed on ten before I touched it. I don’t get to renegotiate that with your dog halfway down the street.",
    ],
    status: "Open · 9/10",
    record: "I replaced the hinge. You checked it. The tenth swing needed a foot.",
    lesson:
      "You caught the miss. That inspection can earn XP while my repair stays open. I adjust the latch and you get ten clicks. The fix passes today. Try it next week. Keep all three readings.",
    more: ["See how a check can earn XP", "/demo/run-a-claim/#inspection"],
  },
  {
    id: "money",
    number: "02",
    place: "Supply house",
    color: "#43dcf8",
    pin: [644, 166],
    zone: "polygon(50% 53%, 73% 24%, 97% 34%, 97% 55%, 75% 74%)",
    hook: "Two trucks. One part. Who saved us the trip?",
    setup:
      "You and I both drive across town for the same part. Again. The dispatcher puts a name next to each order before either truck leaves. Takes her about six seconds.",
    question: "How do we tell if those six seconds were worth a damn?",
    options: ["Count the trips and deliveries", "Count the orders with names"],
    feedback: [
      "Exactly. The whole point was to get the parts where they’re going without sending the entire fleet.",
      "She can fill out every box and we can still wave at each other in the parking lot. Check the trucks, too.",
    ],
    evidence:
      "I check the logs. Last ten orders, fourteen trips. Next ten comparable orders, ten trips. All the parts got there. Nobody paid her extra.",
    check: "What can we give her credit for?",
    calls: ["Four fewer trips on this batch", "Saving 40% on every future order"],
    result: [
      "Four fewer trips. I can show you both sets of logs. Ask me about next month after we’ve actually had one.",
      "You just promoted ten orders into a crystal ball. Four fewer trips out of fourteen is about 29%, and the next batch hasn’t happened yet.",
    ],
    status: "Checked · 14 trips → 10",
    record:
      "The dispatcher changed the pickup list. I checked two batches of ten. All twenty orders arrived.",
    lesson:
      "I’ve got receipts for the gas we burned. Where’s hers for the four trips we didn’t make? Check the next ten orders, too. Give the dispatcher credit for the change and keep the new check on its own record.",
    more: ["See what standing could do at a register", "/till-spark"],
  },
  {
    id: "ai",
    number: "03",
    place: "Repair shop",
    color: "#c9a0ff",
    pin: [497, 394],
    zone: "polygon(50% 54%, 73% 73%, 73% 87%, 50% 96%, 27% 80%, 27% 73%)",
    hook: "The AI closed my ticket. Is my truck ready?",
    setup:
      "My truck won’t start cold. The mechanic swaps the battery, starts it in a warm shop and types “done.” The AI reads the note and closes the ticket.",
    question: "Who just checked the cold start?",
    options: ["The mechanic and the AI", "Nobody yet"],
    feedback: [
      "The mechanic checked a warm truck. The AI checked a sentence. I’ve got two yeses and I’m still walking to work.",
      "Exactly. “Started in the shop” and “started cold” are two different claims. The AI has one hell of a vocabulary for something that hasn’t turned a key.",
    ],
    evidence:
      "We leave it outside overnight. At six I turn the key. Click. The AI has already emailed me a survey about my experience.",
    check: "What do you do with the ticket?",
    calls: ["Erase the first entry", "Reopen it and add the failed test"],
    result: [
      "Then the next mechanic gets to discover the battery all over again, at my expense. Keep the first entry and attach the failure.",
      "Right. Now the next mechanic can see the new battery and the failed cold start in the same place.",
    ],
    status: "Reopened · Cold start failed",
    record: "Battery replaced. Warm start passed. I checked it cold the next morning. It failed.",
    lesson:
      "An AI can write up a claim. If it verifies the job by rereading its own write-up, we’ve invented a very expensive way to agree with ourselves. Try the next cold morning, even after a pass.",
    more: ["See who can sign a claim in the protocol", "/web3/loop"],
  },
  {
    id: "governance",
    number: "04",
    place: "Park",
    color: "#89e8ae",
    pin: [66, 181],
    zone: "polygon(3% 34%, 27% 26%, 49% 53%, 25% 73%, 3% 55%)",
    hook: "We voted 19 to 1. Is the park lit?",
    setup:
      "The neighborhood agrees to light the whole path after dark. The fixtures go in. Nineteen of us vote to sign off. One woman says the bend by the creek is pitch black.",
    question: "What settles it?",
    options: ["Take another vote", "Walk the bend after dark"],
    feedback: [
      "I can get you twenty votes by lunch. It’ll still be broad daylight. Let’s go out there tonight.",
      "Take me with you. I’m one of the nineteen, and apparently I’ve been inspecting streetlights at noon.",
    ],
    evidence:
      "We walk it at nine. All six lights work. A live oak blocks two of them and we have to use our phones to see the bend.",
    check: "Which part did we finish?",
    calls: ["Installing six lights", "Lighting the whole path"],
    result: [
      "Yep. The crew did that part. We still owe the neighborhood a lit path.",
      "If the last two lights on the path are your phone and mine, I’m gonna have questions about what we paid for.",
    ],
    status: "Open · Bend still dark",
    record: "Six fixtures installed. Two neighbors walked the route at night. The bend still needs light.",
    lesson:
      "We can vote on where to spend the money. We can’t outvote a tree. Walk it again after the fix, then again when the tree leafs out.",
    more: ["Try the neighborhood association example", "/hoa"],
  },
];
