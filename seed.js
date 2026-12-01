// Feedback Hub demo seed data. Every product, item and name here is invented.
// Dates are relative to the day the page loads, so the Trends charts and Verified lines never look stale.
window.FB_SEED = (function () {
  var DAY = 864e5, now = Date.now();
  function ago(d) { return new Date(now - d * DAY).toISOString(); }
  function day(d) { var t = new Date(now - d * DAY); return t.getFullYear() + "-" + String(t.getMonth() + 1).padStart(2, "0") + "-" + String(t.getDate()).padStart(2, "0"); }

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
  function chat(label, slug) { return [{ label: label, url: "https://demo.invalid/chat/" + slug }]; }

  var items = [
    // ---------- Defects ----------
    it({ id: "i-d01", type: "defect", seq: 1, product_slug: "garden-log", platform: "mobile",
      title: "Watering list puts May 10 before May 9",
      detail: "The watering list sorts dates like words, so 10 comes before 9.",
      steps: "1. Add watering tasks dated May 9 and May 10.\n2. Open the Watering tab.",
      expected: "May 9 appears first.", severity: "wrong", priority: "P2", status: "done", category: "logic", root_cause: RC_DATES,
      notes: "Root cause: The watering date is saved as text, so the list sorts alphabetically (\"10\" before \"9\").\nResolution: index.html, sortWatering() parses each date before comparing. Watering tab only. No database change. PR #4.\nUndo: Revert PR #4.\nPending: none. The same pattern may exist on other screens, so I am watching for repeats before changing the data model.\nVerified: " + day(70),
      created_at: ago(74), closed_at: ago(70), related_ids: ["i-d12"] }),
    it({ id: "i-d02", type: "defect", seq: 2, product_slug: "trip-budgeter", platform: "both",
      title: "Monthly total skips expenses logged on the 31st",
      detail: "The January total was lower than the sum of my receipts.",
      steps: "1. Log an expense dated Jan 31.\n2. Open Monthly totals.",
      expected: "Jan 31 is included in January.", severity: "wrong", priority: "P2", status: "done", category: "data", root_cause: RC_DATES,
      notes: "Root cause: The month filter compares text dates, so \"2026-01-31\" fell outside a text range ending \"2026-01-3\".\nResolution: index.html, monthTotals() filters on the first and last day of the month as real dates. No database change. PR #7.\nUndo: Revert PR #7.\nPending: none. Second defect with a text-date cause, linked to DEF-001 for the pattern review.\nVerified: " + day(57),
      created_at: ago(61), closed_at: ago(57), related_ids: ["i-d01", "i-d12"] }),
    it({ id: "i-d03", type: "defect", seq: 3, product_slug: "study-coach",
      title: "Coach quizzes me on chapters I marked as mastered",
      detail: "I told the coach chapter 2 was done, and two messages later it asked about chapter 2.",
      steps: "1. Say \"chapter 2 is mastered\".\n2. Ask for a practice quiz.", expected: "Quiz skips chapter 2.",
      severity: "annoying", priority: "P3", status: "done", category: "logic", root_cause: RC_CONTEXT,
      notes: "Root cause: The instructions said to avoid mastered topics but never said where the list of mastered topics lives, so the chat had nothing to check.\nResolution: Project instructions v1.2, section \"Quizzes\": added a first step that asks for the mastered list and repeats it back.\nUndo: Restore the v1.1 \"Quizzes\" section.\nVerified: " + day(52),
      created_at: ago(58), closed_at: ago(52), related_ids: ["i-d08", "i-d15"] }),
    it({ id: "i-d04", type: "defect", seq: 4, product_slug: "portfolio-site",
      title: "Case study images are 4 MB each and load slowly on a phone",
      detail: "The first case study took about 9 seconds to show its images on mobile data.",
      steps: "1. Open a case study on a phone with Wi-Fi off.", expected: "Images show in under 3 seconds.",
      severity: "annoying", priority: "P3", status: "done", category: "performance", root_cause: "Source images published without a size check",
      notes: "Root cause: The original screenshots were published at full resolution.\nResolution: Re-exported every case study image at 1600px wide and compressed it. Pages dropped from 21 MB to 2.4 MB. Added an image size check to the publish steps.\nUndo: Restore the originals from the assets folder.\nVerified: " + day(46),
      created_at: ago(50), closed_at: ago(46) }),
    it({ id: "i-d05", type: "defect", seq: 5, product_slug: "base-resume",
      title: "Dates column wraps onto its own line in Word",
      detail: "When opened in Word, the right-aligned dates drop below the job title.",
      steps: "1. Open the .docx in Word.\n2. Look at the Experience section.", expected: "Dates stay on the title line.",
      severity: "wrong", priority: "P2", status: "done", category: "ui", root_cause: "Tab stop used for alignment instead of a table column",
      notes: "Root cause: Dates were aligned with a tab stop, which Word wraps when the title is long.\nResolution: Resume build script, roleHeader(): each role header is now a two-column table with no borders. Rebuilt the .docx and the PDF.\nUndo: Revert roleHeader() to the tab-stop version.\nVerified: " + day(43),
      created_at: ago(45), closed_at: ago(43) }),
    it({ id: "i-d06", type: "defect", seq: 6, product_slug: "meeting-brief",
      title: "Action items list Dec 2 before Nov 30",
      detail: "The brief orders action items by due date, but the order is wrong across a month change.",
      steps: "1. Paste notes with items due Nov 30 and Dec 2.\n2. Generate the brief.", expected: "Nov 30 first.",
      severity: "wrong", priority: "P2", status: "done", category: "logic", root_cause: RC_DATES,
      notes: "Root cause: The skill sorted due dates as written, so \"Dec 2\" came before \"Nov 30\" alphabetically.\nResolution: SKILL.md v1.3, step \"Action items\": convert each due date to YYYY-MM-DD, sort on that, then print it in the original style.\nUndo: Restore SKILL.md v1.2.\nPending: none. Third defect with this cause, across three products. See REQ-007.\nVerified: " + day(33),
      created_at: ago(38), closed_at: ago(33), related_ids: ["i-d01", "i-d02", "i-d12", "i-r07"],
      links: chat("Resolution chat (demo)", "def-006") }),
    it({ id: "i-d07", type: "defect", seq: 7, product_slug: "garden-log", platform: "mobile",
      title: "Double tap on Save creates two entries",
      detail: "On a slow connection I tapped Save twice and got a duplicate entry and an error.",
      steps: "1. Throttle the connection.\n2. Add an entry and tap Save twice.", expected: "One entry, no error.",
      severity: "blocks", priority: "P1", status: "done", category: "logic", root_cause: "No saving-in-progress state on the Save button",
      notes: "Root cause: Nothing marked a save as in progress, so each tap started a new save.\nResolution: index.html, saveEntry(): the Save button is disabled and shows \"Saving...\" until the call returns. On a duplicate-ID error it takes the next free ID and retries, up to 4 times. Fixed on its own branch, PR #2.\nUndo: Revert PR #2.\nVerified: " + day(32),
      created_at: ago(33), closed_at: ago(32), links: chat("Resolution chat (demo)", "def-007") }),
    it({ id: "i-d08", type: "defect", seq: 8, product_slug: "study-coach",
      title: "Summary ignores the chapter I named",
      detail: "I asked for a summary of chapter 5 and got a generic overview of the whole book.",
      steps: "1. Say \"summarize chapter 5\".", expected: "A summary of chapter 5 only.",
      severity: "wrong", priority: "P3", status: "done", category: "logic", root_cause: RC_CONTEXT,
      notes: "Root cause: The instructions assumed the book's table of contents was already in the chat. It was not.\nResolution: Project instructions v1.3, section \"Summaries\": ask for the chapter list first if none is present.\nUndo: Restore the v1.2 \"Summaries\" section.\nPending: none. Same cause as DEF-003.\nVerified: " + day(22),
      created_at: ago(27), closed_at: ago(22), related_ids: ["i-d03"] }),
    it({ id: "i-d09", type: "defect", seq: 9, product_slug: "garden-log", platform: "both",
      title: "Tomato bed shows last year's notes under this year's date",
      detail: "Opening the Tomato bed shows notes from last season mixed in with this year's.",
      steps: "1. Open the Tomato bed.\n2. Compare the notes dates.", expected: "Only this season's notes.",
      severity: "wrong", priority: "P2", status: "done", category: "data", root_cause: RC_KEYS,
      notes: "Root cause: Notes are matched to a bed by name, and the Tomato bed was reused each year.\nResolution: index.html, loadNotes() matches by bed ID. A one-time script moved old notes onto the right IDs (14 beds, note counts unchanged). PR #9.\nUndo: Revert PR #9 and restore notes from the pre-migration export.\nPending: none. See DEF-010, a second symptom of the same cause.\nVerified: " + day(14),
      created_at: ago(21), closed_at: ago(14), related_ids: ["i-d10"], record_id: "bed-14", record_label: "Tomato bed", record_type: "Bed" }),
    it({ id: "i-d10", type: "defect", seq: 10, product_slug: "garden-log", platform: "mobile",
      title: "Photo added to the Tomato bed attaches to the wrong season",
      detail: "I added a photo today and it appears under last year.",
      steps: "1. Open the Tomato bed.\n2. Add a photo.", expected: "Photo shows under this season.",
      severity: "wrong", priority: "P2", status: "verify", category: "data", root_cause: RC_KEYS,
      notes: "Root cause: Photos use the same name-based match as notes (see DEF-009).\nResolution: index.html, loadPhotos() matches by bed ID. Preview built and tested on my own entries. PR #11.\nUndo: Revert PR #11.\nPending: Add one real photo and confirm it lands in the right season. Moving to Done is mine.",
      created_at: ago(12), related_ids: ["i-d09"], record_id: "bed-14", record_label: "Tomato bed", record_type: "Bed" }),
    it({ id: "i-d11", type: "defect", seq: 11, product_slug: "trip-budgeter", platform: "desktop",
      title: "Yen amounts show two decimals",
      detail: "A 1,500 yen expense shows as 1,500.00.", steps: "1. Log an expense in JPY.", expected: "No decimals for yen.",
      severity: "cosmetic", priority: "P4", status: "wontfix", category: "ui",
      notes: "Declined. No trips with yen are planned and the app has no multi-currency support yet.\nRevisit when: multi-currency is added.",
      created_at: ago(20), closed_at: ago(18) }),
    it({ id: "i-d12", type: "defect", seq: 12, product_slug: "garden-log", platform: "mobile",
      title: "Watering reminders sort in the wrong order after the month rolls over",
      detail: "Today's reminders appear at the bottom of the list since the 1st. The first fix only covered the Watering tab, and Reminders still sorts dates as text.",
      steps: "1. Create reminders for the 28th and the 2nd of next month.\n2. Open Reminders.", expected: "28th first, then the 2nd.",
      severity: "blocks", priority: "P1", status: "in_progress", category: "data", root_cause: RC_DATES,
      notes: "Root cause: Dates are stored as text columns, so every screen that sorts or filters them has to remember to parse them first. DEF-001 fixed one screen, not the cause. This is the fourth defect with this cause (DEF-001, DEF-002, DEF-006).\nResolution: Built, not yet run. A migration changes reminders.due_date from text to a real date and converts the existing rows. A rollback script and a test with rows that cross a month end and a year end are ready.\nUndo: Run the rollback script.\nPending: Approve the migration before it runs. Moving this to Verify and Done is mine.\nRuled out: patching Reminders alone. That repeats the DEF-001 decision, and I expect a fifth defect.\nPlan: Pass 2, ships with REQ-007 because they share a root cause. Started ahead of Pass 1 because it blocks daily use.",
      created_at: ago(4), related_ids: ["i-d01", "i-d02", "i-d06", "i-r07"], links: chat("Working chat (demo)", "def-012") }),
    it({ id: "i-d13", type: "defect", seq: 13, product_slug: "base-resume",
      title: "Skills section still lists a tool I no longer use",
      detail: "The base resume lists a design tool I stopped using two years ago.", expected: "Skills match current work.",
      severity: "annoying", priority: "P3", status: "new", category: "content", created_at: ago(2) }),
    it({ id: "i-d14", type: "defect", seq: 14, product_slug: "portfolio-site",
      title: "Contact link opens a blank mail window on desktop",
      detail: "Clicking Contact on a laptop opens an empty mail draft with no address.", steps: "1. Open the site on a desktop browser.\n2. Click Contact.",
      expected: "Draft addressed to me.", severity: "wrong", priority: "P2", status: "triaged", category: "ui",
      notes: "Plan: Pass 1, quick fix.\nWaiting on: nothing.\nRevisit when: n/a",
      created_at: ago(8), links: chat("Working chat (demo)", "portfolio-outline") }),
    it({ id: "i-d15", type: "defect", seq: 15, product_slug: "study-coach",
      title: "Practice quiz repeats the same three questions",
      detail: "Asking for a second quiz gives the same questions in a new order.", steps: "1. Ask for a quiz.\n2. Ask for another.", expected: "New questions.",
      severity: "annoying", priority: "P3", status: "verify", category: "logic", root_cause: RC_CONTEXT,
      notes: "Root cause: The instructions never told the coach to keep track of questions already asked in the chat.\nResolution: Project instructions v1.4, section \"Quizzes\": list the questions already asked and exclude them from the next quiz.\nUndo: Restore the v1.3 \"Quizzes\" section.\nPending: Run three quizzes in one chat and confirm there are no repeats. Moving to Done is mine.",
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
      notes: "Resolution: index.html, showFrostBanner(): reads the forecast for the saved zip code and shows a banner on nights below freezing. Decision: warning only, no push notifications (see REQ-009).\nUndo: Remove showFrostBanner() and its call.\nVerified: " + day(55),
      created_at: ago(70), closed_at: ago(55), related_ids: ["i-r09"] }),
    it({ id: "i-r02", type: "feature", seq: 2, product_slug: "trip-budgeter", platform: "both",
      title: "Split an expense between two people", detail: "Be able to mark an expense as split so each person's share is tracked.",
      priority: "P3", status: "triaged", category: "missing-feature",
      notes: "Plan: Pass 3, larger change.\nWaiting on: REQ-007. Splitting expenses adds new date logic, so the standard comes first.\nRevisit when: a trip with a second traveler is planned.",
      created_at: ago(15), related_ids: ["i-r07"] }),
    it({ id: "i-r03", type: "feature", seq: 3, product_slug: "meeting-brief",
      title: "Decisions-only version for executives", detail: "A shorter brief with only decisions and owners, no discussion.",
      priority: "P2", status: "done", category: "missing-feature",
      notes: "Resolution: SKILL.md v1.4, new optional section \"Decisions only\", switched on by a flag in the request. The default output is unchanged. Decision: a flag, not a second skill, so there is one thing to maintain.\nUndo: Remove the \"Decisions only\" section and restore v1.3.\nVerified: " + day(31) + " on four past meetings. The longest brief shrank from 1.5 pages to 6 lines.",
      created_at: ago(40), closed_at: ago(31) }),
    it({ id: "i-r04", type: "feature", seq: 4, product_slug: "portfolio-site",
      title: "Two-minute guided demo for each case study", detail: "Visitors should be able to try the work, with a short starting path, not only read about it.",
      priority: "P1", status: "in_progress", category: "missing-feature",
      notes: "Rule: each demo proves one skill a target role asks for, with a path a visitor can finish in two minutes. Out of scope: demos for every product.\nPlan: Pass 3, larger change. Started now because it is the current job-search priority.\nWaiting on: nothing.\nRevisit when: a demo takes visitors longer than two minutes.",
      created_at: ago(8), links: chat("Working chat (demo)", "portfolio-outline") }),
    it({ id: "i-r05", type: "feature", seq: 5, product_slug: "base-resume",
      title: "Keep resume content as data, separate from layout", detail: "Change wording without touching formatting, and the reverse.",
      priority: "P2", status: "done", category: "logic",
      notes: "Resolution: Resume content now lives in one data file, and the build script reads from it. Decision: a data file over a Word master, so layout fixes (see DEF-005) cannot change wording. I built the same resume from the data file and compared it to the old one line by line.\nUndo: Restore the Word master from the archive folder.\nVerified: " + day(20),
      created_at: ago(36), closed_at: ago(20), related_ids: ["i-d05"] }),
    it({ id: "i-r06", type: "feature", seq: 6, product_slug: "study-coach",
      title: "Tell the coach I only have 15 minutes", detail: "Plan a session around the time I have.",
      priority: "P2", status: "triaged", category: "missing-feature",
      notes: "Plan: Pass 1, small instructions change.\nWaiting on: nothing.\nRevisit when: sessions regularly run over 15 minutes.",
      created_at: ago(11) }),
    it({ id: "i-r07", type: "feature", seq: 7, product_slug: "garden-log", platform: "both",
      title: "One date convention for every app and skill", detail: "Raised from the Trends tab: the same root cause (dates as text) has produced four defects across three products.",
      priority: "P1", status: "triaged", category: "logic",
      notes: "Options: (A) patch each product as it breaks, (B) one date standard for every build, (C) a date check in the brief the Hub copies out.\nChosen: B, with C as the reminder. A is cheapest today and costs the most over a quarter: four patches so far.\nWhy now: every new feature adds date logic. Waiting means a fifth defect.\nDone when: no new date-as-text defect for 8 weeks.\nPlan: Pass 2, ships with DEF-012 because they share a root cause.\nWaiting on: nothing. REQ-002 waits on this.\nRevisit when: a build needs a date format the standard does not cover.",
      created_at: ago(3), related_ids: ["i-d12", "i-d06", "i-r02"], links: chat("Working chat (demo)", "def-012") }),
    it({ id: "i-r08", type: "feature", seq: 8, product_slug: "trip-budgeter", platform: "both",
      title: "Export a one-page trip summary", detail: "Created from DEF-016. A shareable summary with totals by category and by person.",
      priority: "P3", status: "new", category: "missing-feature", created_at: ago(24), related_ids: ["i-d16"] }),
    it({ id: "i-r09", type: "feature", seq: 9, product_slug: "garden-log", platform: "mobile",
      title: "Push notifications for frost and watering reminders", detail: "Get a phone alert instead of opening the app.",
      priority: "P4", status: "wontfix", category: "missing-feature",
      notes: "Declined. This is a single-user app, and the in-app frost banner (REQ-001) already covers the need. A notification service adds hosting and permissions for one person.\nRevisit when: a second user appears.",
      created_at: ago(16), closed_at: ago(14), related_ids: ["i-r01"] })
  ];

  return { products: products, items: items };
})();

// Mock transcripts. In the real Hub these links open the actual chat where the work and the decision happened.
// They follow how the real logging and triage skills behave: check for duplicates, say what would be logged, wait for a yes,
// diagnose before building, and leave Verify and Done to the owner.
window.FB_CHATS = {
  "https://demo.invalid/chat/def-012": {
    title: "Working chat: reminders sort in the wrong order",
    turns: [
      ["You", "Reminders for the 28th show below reminders for the 2nd of next month."],
      ["Claude", "This matches DEF-001, DEF-002 and DEF-006: same symptom, different screens. I would log a new defect (Garden Log, P1, blocks) and link all three. Log it?"],
      ["You", "Yes."],
      ["Claude", "Logged DEF-012, linked to the other three. Diagnosis before I change anything. Problem: the reminders date column is text, so it sorts alphabetically. Need: reminders in date order, and no fifth defect like this. Proposed fix: patch the Reminders sort. Difference: that repeats the DEF-001 fix and leaves the cause. The alternative is to change the column to a real date type and migrate the rows. Which one?"],
      ["You", "Not patching this screen alone. I would be logging a fifth defect within a month. Do the column change, and show me the migration before anything runs."],
      ["Claude", "Understood. I built the migration, a rollback and a test with rows that cross a month end and a year end. I wrote the root cause using the same wording as the other three defects, so Trends groups them, and set DEF-012 to In progress. Verify and Done stay with you."],
      ["You", "Also log a request for a shared date convention, so the next build starts clean."],
      ["Claude", "Logged REQ-007 and linked it to DEF-012."]
    ]
  },
  "https://demo.invalid/chat/def-007": {
    title: "Resolution chat: double tap on Save",
    turns: [
      ["You", "Tapping Save twice on a slow connection creates two entries and shows a database error."],
      ["Claude", "I would log this as a defect: Garden Log, P1, blocks. I checked for duplicates and found none. Log it?"],
      ["You", "Yes. Fix it on its own branch. I found it while testing something else, so it should not travel with that change."],
      ["Claude", "Logged DEF-007. I reproduced it: three quick taps made three saves, and the second and third failed with a duplicate ID error. Cause: nothing marks a save as in progress. Fix: disable the button and show \"Saving...\" until the call returns, and retry with the next free ID if the database reports one as taken."],
      ["Claude", "Against the old code, three taps made three saves. With the fix, one save and no error. The preview is ready for you to test on a throwaway entry."],
      ["You", "Tested on the preview: one entry, no error. Merge it."],
      ["Claude", "Merged. I wrote the root cause, resolution and undo steps into DEF-007 and set it to In progress. Moving it to Done is yours."]
    ]
  },
  "https://demo.invalid/chat/def-006": {
    title: "Resolution chat: Meeting Brief date order",
    turns: [
      ["You", "Action items on the brief put Dec 2 before Nov 30."],
      ["Claude", "The skill sorts due dates exactly as written, so \"Dec 2\" lands before \"Nov 30\". DEF-002 has the same cause and already uses the label \"Dates saved as text instead of real dates\", so I will reuse that wording exactly. I would log DEF-006 (Meeting Brief, P2) and link it to DEF-001 and DEF-002. Log it?"],
      ["You", "Yes."],
      ["Claude", "Logged DEF-006. Fix: convert each due date to YYYY-MM-DD, sort on that, then print the date in its original style. I tested five sample meetings, including one that crosses a year end. Notes are written and the status is In progress."],
      ["You", "Good. I will check it and move it myself. Keep the links, so the pattern review can find them."]
    ]
  },
  "https://demo.invalid/chat/portfolio-outline": {
    title: "Working chat: Portfolio case study outline",
    turns: [
      ["You", "Let's outline the Feedback Hub case study: the problem, the decisions, and what changed."],
      ["Claude", "Draft outline: 1. The problem. 2. How the Hub works. 3. Decisions and trade-offs. 4. What I would do next. Which decisions matter most to a reader?"],
      ["You", "Oh, the contact link opens a blank mail window on my laptop."],
      ["Claude", "Noted. I will hold that so we stay on the outline."],
      ["You", "Also each case study should have a two-minute guided demo, not just text. Anyway, the decisions: keys never change, root cause on defects only, single user."],
      ["Claude", "Held that too. Those three work as section 3. Outline is done, so this is a natural pause. Two things came up that I would log, both for Portfolio Site: a defect (contact link opens a blank mail window on desktop, P2) and a request (a two-minute guided demo for each case study). No duplicates found. Log both?"],
      ["You", "Yes. Make the demo P1."],
      ["Claude", "Logged DEF-014 and REQ-004. Back to the outline: next is the \"what I would do next\" section."]
    ]
  }
};
