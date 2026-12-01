// Feedback Hub demo seed data. Every product, item and name here is invented.
// Dates are relative to the day the page loads, so the Trends charts never look stale.
window.FB_SEED = (function () {
  var DAY = 864e5, now = Date.now();
  function ago(d) { return new Date(now - d * DAY).toISOString(); }

  var RC_DATES = "Dates saved as text instead of real dates";
  var RC_CONTEXT = "Instructions assumed context the chat did not have";
  var RC_KEYS = "Records keyed by plant name instead of a unique ID";

  var products = [
    { slug: "garden-log", name: "Garden Log", kind: "app", sort_order: 1, archived: false, base_url: "" },
    { slug: "trip-budgeter", name: "Trip Budgeter", kind: "app", sort_order: 2, archived: false, base_url: "" },
    { slug: "meeting-brief", name: "Meeting Brief", kind: "skill", sort_order: 3, archived: false, base_url: "" },
    { slug: "study-coach", name: "Study Coach", kind: "instructions", sort_order: 4, archived: false, base_url: "" },
    { slug: "portfolio-site", name: "Portfolio Site", kind: "output", sort_order: 5, archived: false, base_url: "" },
    { slug: "base-resume", name: "Base Resume", kind: "output", sort_order: 6, archived: false, base_url: "" }
  ];

  function it(o) {
    var base = { detail: null, steps: null, expected: null, severity: null, category: null, root_cause: null, notes: null,
      links: [], platform: "na", related_ids: [], closed_at: null, record_id: null, record_label: null, record_type: null };
    for (var k in o) base[k] = o[k];
    base.updated_at = base.closed_at || base.created_at;
    return base;
  }

  var items = [
    // ---------- Defects ----------
    it({ id: "i-d01", type: "defect", seq: 1, product_slug: "garden-log", platform: "mobile",
      title: "Watering list puts May 10 before May 9",
      detail: "The watering list sorts dates like words, so 10 comes before 9.",
      steps: "1. Add watering tasks dated May 9 and May 10.\n2. Open the Watering tab.",
      expected: "May 9 appears first.", severity: "wrong", priority: "P2", status: "done", category: "logic", root_cause: RC_DATES,
      notes: "Root cause: the date column is a text field, so the list sorts alphabetically.\nFix: sort on a parsed date in the Watering tab only.\nVerified: added six tasks across a month boundary and the order is correct.\nWhat is still open: the same text-date pattern may exist elsewhere. Watching for repeats before changing the data model.",
      created_at: ago(74), closed_at: ago(70), related_ids: ["i-d12"] }),
    it({ id: "i-d02", type: "defect", seq: 2, product_slug: "trip-budgeter", platform: "both",
      title: "Monthly total skips expenses logged on the 31st",
      detail: "The January total was lower than the sum of my receipts.",
      steps: "1. Log an expense dated Jan 31.\n2. Open Monthly totals.",
      expected: "Jan 31 is included in January.", severity: "wrong", priority: "P2", status: "done", category: "data", root_cause: RC_DATES,
      notes: "Root cause: the month filter compares text dates, and \"2026-01-31\" fell outside a text range ending \"2026-01-3\".\nFix: filter on the first and last day of the month as real dates.\nVerified: totals now match a hand count for three months.\nNote: second defect with a text-date cause. Linked for the pattern review.",
      created_at: ago(61), closed_at: ago(57), related_ids: ["i-d12"] }),
    it({ id: "i-d03", type: "defect", seq: 3, product_slug: "study-coach",
      title: "Coach quizzes me on chapters I marked as mastered",
      detail: "I told the coach chapter 2 was done, and two messages later it asked about chapter 2.",
      steps: "1. Say \"chapter 2 is mastered\".\n2. Ask for a practice quiz.", expected: "Quiz skips chapter 2.",
      severity: "annoying", priority: "P3", status: "done", category: "logic", root_cause: RC_CONTEXT,
      notes: "Root cause: the instructions said \"avoid mastered topics\" but never said where the list of mastered topics lives, so the chat had nothing to check.\nFix: added a step that asks for the mastered list at the start and repeats it back.\nVerified: three test chats, quiz stayed clear of listed chapters each time.",
      created_at: ago(58), closed_at: ago(52), related_ids: ["i-d08", "i-d15"] }),
    it({ id: "i-d04", type: "defect", seq: 4, product_slug: "portfolio-site",
      title: "Case study images are 4 MB each and load slowly on a phone",
      detail: "The first case study took about 9 seconds to show its images on mobile data.",
      steps: "1. Open a case study on a phone with Wi-Fi off.", expected: "Images show in under 3 seconds.",
      severity: "annoying", priority: "P3", status: "done", category: "performance", root_cause: "Source images published without a size check",
      notes: "Root cause: original screenshots were uploaded at full resolution.\nFix: exported at 1600px wide and compressed. Pages dropped from 21 MB to 2.4 MB.\nVerified: phone on mobile data, first image in under 2 seconds.\nFollow-up: added a size check to the publish steps.",
      created_at: ago(50), closed_at: ago(46) }),
    it({ id: "i-d05", type: "defect", seq: 5, product_slug: "base-resume",
      title: "Dates column wraps onto its own line in Word",
      detail: "When opened in Word, the right-aligned dates drop below the job title.",
      steps: "1. Open the .docx in Word.\n2. Look at the Experience section.", expected: "Dates stay on the title line.",
      severity: "wrong", priority: "P2", status: "done", category: "ui", root_cause: "Tab stop used for alignment instead of a table column",
      notes: "Root cause: dates were aligned with a tab stop, which Word wraps when the title is long.\nFix: moved each role header into a two-column table with no borders.\nVerified: opened in Word and a PDF export, with the longest title in the file.",
      created_at: ago(45), closed_at: ago(43) }),
    it({ id: "i-d06", type: "defect", seq: 6, product_slug: "meeting-brief",
      title: "Action items list Dec 2 before Nov 30",
      detail: "The brief orders action items by due date, but the order is wrong across a month change.",
      steps: "1. Paste notes with items due Nov 30 and Dec 2.\n2. Generate the brief.", expected: "Nov 30 first.",
      severity: "wrong", priority: "P2", status: "done", category: "logic", root_cause: RC_DATES,
      notes: "Root cause: the skill sorted due dates as written (\"Dec 2\", \"Nov 30\"), which is alphabetical.\nFix: the skill now converts each due date to YYYY-MM-DD before sorting and prints it back in the original style.\nVerified: five sample meetings, including one that crosses a year end.\nThird defect with the same cause, across three products. See REQ-007.",
      created_at: ago(38), closed_at: ago(33), related_ids: ["i-d12", "i-r07"],
      links: [{ label: "Resolution chat (demo)", url: "https://demo.invalid/chat/def-006" }] }),
    it({ id: "i-d07", type: "defect", seq: 7, product_slug: "garden-log", platform: "mobile",
      title: "Double tap on Save creates two entries",
      detail: "On a slow connection I tapped Save twice and got a duplicate entry and an error.",
      steps: "1. Throttle the connection.\n2. Add an entry and tap Save twice.", expected: "One entry, no error.",
      severity: "blocks", priority: "P1", status: "done", category: "logic", root_cause: "No saving-in-progress state on the Save button",
      notes: "Root cause: nothing stopped a second tap while the first save was still running.\nFix: the button shows \"Saving...\" and is disabled until the save finishes. A second tap does nothing.\nVerified: simulated slow network, three rapid taps now produce one entry.\nFound while testing a different change, so it was fixed on its own branch.",
      created_at: ago(33), closed_at: ago(32),
      links: [{ label: "Resolution chat (demo)", url: "https://demo.invalid/chat/def-007" }] }),
    it({ id: "i-d08", type: "defect", seq: 8, product_slug: "study-coach",
      title: "Summary ignores the chapter I named",
      detail: "I asked for a summary of chapter 5 and got a generic overview of the whole book.",
      steps: "1. Say \"summarize chapter 5\".", expected: "A summary of chapter 5 only.",
      severity: "wrong", priority: "P3", status: "done", category: "logic", root_cause: RC_CONTEXT,
      notes: "Root cause: the instructions assumed the book's table of contents was already in the chat. It was not.\nFix: the coach now asks for the chapter list first if none is present.\nVerified: two fresh chats with and without a pasted contents page.\nSame cause as DEF-003.",
      created_at: ago(27), closed_at: ago(22), related_ids: ["i-d03"] }),
    it({ id: "i-d09", type: "defect", seq: 9, product_slug: "garden-log", platform: "both",
      title: "Tomato bed shows last year's notes under this year's date",
      detail: "Opening the Tomato bed shows notes from last season mixed in with this year's.",
      steps: "1. Open the Tomato bed.\n2. Compare the notes dates.", expected: "Only this season's notes.",
      severity: "wrong", priority: "P2", status: "done", category: "data", root_cause: RC_KEYS,
      notes: "Root cause: notes are matched to a bed by its name, and the Tomato bed was reused each year.\nFix: matched notes by bed ID and ran a one-time script to move old notes onto the right IDs.\nVerified: checked 14 beds before and after, note counts unchanged.\nSee DEF-010: a second symptom of the same cause.",
      created_at: ago(21), closed_at: ago(14), related_ids: ["i-d10"], record_id: "bed-14", record_label: "Tomato bed", record_type: "Bed" }),
    it({ id: "i-d10", type: "defect", seq: 10, product_slug: "garden-log", platform: "mobile",
      title: "Photo added to the Tomato bed attaches to the wrong season",
      detail: "I added a photo today and it appears under last year.",
      steps: "1. Open the Tomato bed.\n2. Add a photo.", expected: "Photo shows under this season.",
      severity: "wrong", priority: "P2", status: "verify", category: "data", root_cause: RC_KEYS,
      notes: "Root cause: photos use the same name-based match as notes (see DEF-009).\nFix: photos now match by bed ID. Preview built and tested on my own entries.\nNext: waiting on me to add one real photo and confirm it lands in the right season before closing.",
      created_at: ago(12), related_ids: ["i-d09"], record_id: "bed-14", record_label: "Tomato bed", record_type: "Bed" }),
    it({ id: "i-d11", type: "defect", seq: 11, product_slug: "trip-budgeter", platform: "desktop",
      title: "Yen amounts show two decimals",
      detail: "A 1,500 yen expense shows as 1,500.00.", steps: "1. Log an expense in JPY.", expected: "No decimals for yen.",
      severity: "cosmetic", priority: "P4", status: "wontfix", category: "ui",
      notes: "Declined. No trips with yen are planned and the app has no multi-currency support yet. Revisit if multi-currency is ever added.",
      created_at: ago(20), closed_at: ago(18) }),
    it({ id: "i-d12", type: "defect", seq: 12, product_slug: "garden-log", platform: "mobile",
      title: "Watering reminders sort in the wrong order after the month rolls over",
      detail: "Today's reminders appear at the bottom of the list since the 1st. The first fix only covered the Watering tab, and Reminders still sorts dates as text.",
      steps: "1. Create reminders for the 28th and the 2nd of next month.\n2. Open Reminders.", expected: "28th first, then the 2nd.",
      severity: "blocks", priority: "P1", status: "in_progress", category: "data", root_cause: RC_DATES,
      notes: "This is the fourth defect with this cause across three products (DEF-001, DEF-002, DEF-006).\nRoot cause: dates are stored as text columns, so every place that sorts or filters them has to remember to parse them first. DEF-001 fixed one screen, not the cause.\nProposed fix: change the column to a real date type, migrate existing rows, and remove the per-screen parsing. Needs a one-time database step, shown in the app before it runs.\nWhat I would rule out: patching Reminders alone. That repeats the DEF-001 decision and I expect a fifth defect.\nRelated: REQ-007 covers a shared date convention for every build.",
      created_at: ago(4), related_ids: ["i-d01", "i-d02", "i-d06", "i-r07"],
      links: [{ label: "Working chat (demo)", url: "https://demo.invalid/chat/def-012" }] }),
    it({ id: "i-d13", type: "defect", seq: 13, product_slug: "base-resume",
      title: "Skills section still lists a tool I no longer use",
      detail: "The base resume lists a design tool I stopped using two years ago.", expected: "Skills match current work.",
      severity: "annoying", priority: "P3", status: "new", category: "content", created_at: ago(2) }),
    it({ id: "i-d14", type: "defect", seq: 14, product_slug: "portfolio-site",
      title: "Contact link opens a blank mail window on desktop",
      detail: "Clicking Contact on a laptop opens an empty mail draft with no address.", steps: "1. Open the site on a desktop browser.\n2. Click Contact.",
      expected: "Draft addressed to me.", severity: "wrong", priority: "P2", status: "triaged", category: "ui", created_at: ago(6) }),
    it({ id: "i-d15", type: "defect", seq: 15, product_slug: "study-coach",
      title: "Practice quiz repeats the same three questions",
      detail: "Asking for a second quiz gives the same questions in a new order.", steps: "1. Ask for a quiz.\n2. Ask for another.", expected: "New questions.",
      severity: "annoying", priority: "P3", status: "verify", category: "logic", root_cause: RC_CONTEXT,
      notes: "Root cause: the instructions never told the coach to keep track of questions already asked in the chat.\nFix: added a rule to list asked questions and exclude them from the next quiz.\nNext: waiting on me to run three quizzes in one chat and confirm there are no repeats.",
      created_at: ago(9), related_ids: ["i-d03", "i-d08"] }),
    it({ id: "i-d16", type: "defect", seq: 16, product_slug: "trip-budgeter", platform: "both",
      title: "No way to get a one-page trip summary out of the app",
      detail: "I expected the Export button to give me something I could send to my travel partner.", expected: "A summary I can share.",
      severity: "annoying", priority: "P3", status: "converted", category: "missing-feature",
      notes: "Converted to REQ-008. Nothing is broken. The app works as built, and the real gap is a missing capability, so it belongs with the requests.",
      created_at: ago(25), closed_at: ago(24), related_ids: ["i-r08"] }),

    // ---------- Requests ----------
    it({ id: "i-r01", type: "feature", seq: 1, product_slug: "garden-log", platform: "mobile",
      title: "Frost warning by zip code", detail: "A heads-up when a frost is expected so I can cover the beds.",
      priority: "P3", status: "done", category: "missing-feature",
      notes: "Shipped. Reads the forecast for the saved zip code and shows a banner on nights below freezing.\nVerified against two past frost nights.\nDecision: warning only, no push notifications, since this is a single-user app.",
      created_at: ago(70), closed_at: ago(55) }),
    it({ id: "i-r02", type: "feature", seq: 2, product_slug: "trip-budgeter", platform: "both",
      title: "Split an expense between two people", detail: "Be able to mark an expense as split so each person's share is tracked.",
      priority: "P3", status: "new", category: "missing-feature", created_at: ago(15) }),
    it({ id: "i-r03", type: "feature", seq: 3, product_slug: "meeting-brief",
      title: "Decisions-only version for executives", detail: "A shorter brief with only decisions and owners, no discussion.",
      priority: "P2", status: "done", category: "missing-feature",
      notes: "Shipped as an optional second section. Default output is unchanged.\nDecision: a flag in the request, not a second skill, so there is one thing to maintain.\nVerified on four past meetings. The longest brief shrank from 1.5 pages to 6 lines.",
      created_at: ago(40), closed_at: ago(31) }),
    it({ id: "i-r04", type: "feature", seq: 4, product_slug: "portfolio-site",
      title: "Two-minute guided demo for each case study", detail: "Visitors should be able to try the work, with a short starting path, not only read about it.",
      priority: "P1", status: "in_progress", category: "missing-feature",
      notes: "Starting with the Feedback Hub demo. Rule: each demo proves one skill a target role asks for, with a path a visitor can finish in two minutes.\nOut of scope: demos for every product.",
      created_at: ago(8) }),
    it({ id: "i-r05", type: "feature", seq: 5, product_slug: "base-resume",
      title: "Keep resume content as data, separate from layout", detail: "Change wording without touching formatting, and the reverse.",
      priority: "P2", status: "done", category: "logic",
      notes: "Shipped. Resume content now lives in one data file and the layout script reads from it.\nDecision: JSON over a Word master, because layout fixes (see DEF-005) no longer risk changing wording.\nVerified: built the same resume from the data file and compared it to the old one line by line.",
      created_at: ago(36), closed_at: ago(20), related_ids: ["i-d05"] }),
    it({ id: "i-r06", type: "feature", seq: 6, product_slug: "study-coach",
      title: "Tell the coach I only have 15 minutes", detail: "Plan a session around the time I have.",
      priority: "P2", status: "triaged", category: "missing-feature", created_at: ago(11) }),
    it({ id: "i-r07", type: "feature", seq: 7, product_slug: "garden-log", platform: "both",
      title: "One date convention for every app and skill", detail: "Raised from the Trends tab: the same root cause (dates as text) has produced four defects across three products.",
      priority: "P1", status: "triaged", category: "logic",
      notes: "Proposal: a short standard for every build. Store real dates, sort and filter on them, and show a friendly format only on screen.\nThis is the action that comes out of the pattern review, since patching each product separately keeps producing the same defect.\nOpen question: where the standard lives. Options are the project instructions for new builds, or a checklist added to the brief the Hub copies out.",
      created_at: ago(3), related_ids: ["i-d12", "i-d06"] }),
    it({ id: "i-r08", type: "feature", seq: 8, product_slug: "trip-budgeter", platform: "both",
      title: "Export a one-page trip summary", detail: "Created from DEF-016. A shareable summary with totals by category and by person.",
      priority: "P3", status: "new", category: "missing-feature", created_at: ago(24), related_ids: ["i-d16"] })
  ];

  return { products: products, items: items };
})();

// Mock transcripts for the three linked items. In the real Hub these links open the actual chat where the work happened.
window.FB_CHATS = {
  "https://demo.invalid/chat/def-012": {
    title: "Working chat: reminders sort in the wrong order",
    turns: [
      ["You", "Reminders for the 28th show below reminders for the 2nd of next month. This feels like DEF-001 again."],
      ["Claude", "Before I patch the Reminders screen: how are dates stored in the reminders table? If they are text, every screen that sorts them has to parse them first."],
      ["You", "Checked. The column is text, like the others."],
      ["Claude", "Then this is the fourth time the same cause has shown up (DEF-001, DEF-002, DEF-006). Patching Reminders fixes the symptom and leaves the cause. Two options: patch this screen, or change the column to a real date type and migrate the rows."],
      ["You", "Not patching this screen alone. I would be logging a fifth defect within a month. Do the column change, and show me the migration before anything runs."],
      ["Claude", "Understood. I will write the migration, a rollback, and a test with rows that cross a month end and a year end. Nothing runs until you approve it."],
      ["You", "Also log a request for a shared date convention, so the next build starts clean. That is REQ-007."]
    ]
  },
  "https://demo.invalid/chat/def-007": {
    title: "Resolution chat: double tap on Save",
    turns: [
      ["You", "Tapping Save twice on a slow connection creates two entries and shows a database error."],
      ["Claude", "I reproduced it on the current build. Three quick taps made three save calls, and the second and third failed with a duplicate ID error."],
      ["Claude", "Cause: nothing marks a save as in progress, so each tap starts a new one. Fix: disable the button and show \"Saving...\" until the save finishes. If the database ever reports an ID as taken, take the next free ID and retry, up to four times."],
      ["You", "Fix it on its own branch. I found it while testing something else, so it should not travel with that change."],
      ["Claude", "Done. Against the old code, three taps made three saves. With the fix, one save and no error. The preview is ready for you to test on a throwaway entry."],
      ["You", "Tested on the preview: one entry, no error. Merge it."]
    ]
  },
  "https://demo.invalid/chat/def-006": {
    title: "Resolution chat: Meeting Brief date order",
    turns: [
      ["You", "Action items on the brief put Dec 2 before Nov 30."],
      ["Claude", "The skill sorts due dates exactly as written, so \"Dec 2\" lands before \"Nov 30\" alphabetically. This is the same cause as the Trip Budgeter total (DEF-002)."],
      ["You", "So the cause is not the skill. Log that this is the third occurrence, then fix the skill."],
      ["Claude", "Fix: convert each due date to YYYY-MM-DD, sort on that, then print the date in its original style. I tested five sample meetings, including one that crosses a year end."],
      ["You", "Good. Close it, and keep the link to DEF-012 so the pattern review can find it."]
    ]
  }
};
