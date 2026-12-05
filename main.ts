// The pettiest line a program ever did — entry builder.
// Writes exactly one line to /output/entry.txt.
//
// Candidate lines I drafted, scored in the judge's order:
// (1) on-topic petty software betrayal, (2) laugh on first read,
// punch in one line, (3) concrete absurdly small grievance,
// (4) wastes no words, (5) surprising, not the obvious complaint.
//
// A. "Excel turned my '3-4' into March 4th, then turned my
//    correction into 45356."
//    1 pass, 3 very strong (the serial number is the petty detail),
//    5 good. But 2 is a knowing nod for spreadsheet people more
//    than a first-read laugh for everyone, and 45356 needs a
//    half-second of decoding before the punch lands.
// B. "The self-checkout flagged the bag it told me to use as an
//    unexpected item in the bagging area."
//    1 pass, 3 concrete. Fails 5: this is the single most
//    complained-about machine on earth, and 4 suffers — the
//    setup eats the line before the turn arrives.
// C. "My keyboard let me fail my password three times before
//    mentioning Caps Lock was on."
//    1 pass, 3 small. Fails 5 (stock complaint) and 2 is mild:
//    everyone has lived it, nobody is surprised by it.
// D. "My fridge updated overnight and now wants a password
//    before it will make ice."
//    1 pass, 5 decent, 3 small. 2 is a wry smile rather than a
//    laugh, and "updated overnight" is doing setup work that
//    4 would cut.
// E. "Google Maps sent me through a graveyard to save forty
//    seconds and announced I had arrived at a tombstone."
//    1 pass, 3 vivid, 2 lands at the last word. But 4: the
//    graveyard needs two clauses to set up, so the line
//    rambles before it punches, and 5 is a known Maps trope.
// F. "Outlook moved my own email to Junk and then asked me if
//    I wanted to mark myself as Not Junk."
//    1 pass — the software literally files the person, not the
//    message. 2: the laugh is in the final phrase, where the
//    program politely offers to un-junk a human. 3: absurdly
//    small, one folder, one dialog. 5: not the usual Outlook
//    gripe (search, sync, meetings); the betrayal is personal.
//    Weak spot is 4: "moved my own email to Junk and then
//    asked me if I wanted to" can be tightened.
//
// Verdict: F wins on 1, 2, 3 and 5; it only loses a little on
// 4, which editing can fix. A is the runner-up if F's wording
// cannot be made tight enough.
//
// Revision 1 (criterion 4): cut "and then asked me" down to
// "then asked" — same betrayal, same final phrase, three fewer
// words of throat-clearing before the punch.
//
// Revision 2 (criteria 2 + 4): "whether to" replaces "if I
// wanted to" — the dialog-box deadpan arrives sooner and the
// last four words, "myself as Not Junk", get the whole stage.
// Nothing concrete was lost: own email, Junk folder, and the
// offer to un-junk the person all survive.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Outlook moved my own email to Junk, then asked whether to mark myself as Not Junk.";

// Gate check: 1-140 UTF-8 characters, not only whitespace.
// Fail loudly instead of writing an entry that would be refused.
if (line.length < 1 || line.length > 140 || line.trim().length === 0) {
  throw new Error(`line out of bounds: ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
