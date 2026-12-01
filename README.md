# Feedback Hub (demo)

A self-guided demo of the Feedback Hub, a tracker I built to log defects and feature requests across everything I build with AI: apps, Claude skills, project instructions, and finished outputs such as a portfolio site or a resume.

Everything in this demo is invented. Changes stay in your browser tab, and "Reset demo" restores the starting data.

## Try it

Open the live demo from the link on my portfolio site, or open `index.html` in a browser. There is no install and no build step. A six-step tour starts on its own and takes about two minutes. Skip it any time, replay it from the top bar, or explore on your own.

The demo is meant to show two things: **systems thinking** (one cause behind several defects, fixed once) and **strategic product planning** (options weighed, work sequenced, and what is not being built written down).

## The problem

I build and maintain several tools, and I am both the product manager and the only user. Reports lived in chat threads and scattered notes, so the same problem could come back without anyone noticing, and a fix left no trail of why it was made.

## What the Hub does

- One queue for defects and feature requests across apps, skills, project instructions and outputs.
- Each item keeps a root cause (defects only), a note that records the root cause, the resolution, how to undo it and what is pending, links to the conversation where the work happened, and related items.
- A Trends view groups defects by shared root cause, so one fix can close several and repeat problems show up as a pattern.
- Open work carries a plan: which pass it belongs to (quick fixes first, shared causes together, bigger changes later), what it is waiting on, and when to revisit it.
- Item keys never change. Converting a defect to a request creates a new linked item and marks the original Converted, because the keys are referenced from outside the Hub.
- Copy buttons produce a brief for a single product, ready to paste into a chat to start a fix.

## How items get in

Capture was the first thing I had to get right, because a tracker nobody feeds is useless. I went through three versions.

| Version | How I reported | Context switches | What went wrong |
|---|---|---|---|
| Standalone Hub | Open the Hub, pick a product, fill in the fields, return to my work | 2 | Every report cost me my focus |
| A link to the Hub inside each app | One click to a new tab, fill in the form, return | 2 (out and back), but one step shorter | It worked for apps. It did nothing for a Claude chat |
| A logging skill, inside the chat | Say what happened. Claude checks for duplicates, says what it would log, and logs it after I reply "yes" | 0, plus one confirm reply | Depends on a connector I had to learn to trust |

The counts come from how the screens work, not from timing. **I have not measured time saved.** The design intent is less friction, so I report more, and I stay on the task I was working on.

The switch mattered more than the clicks. Each trip to a separate tab pulled me off what I was doing, and I would often come back with a new feature idea and go off on a side quest. When I brainstormed with Claude, I lost track of the small problems I noticed along the way, or I lost the thread of the brainstorm trying to write them down.

I was slow to trust connectors. I did not yet know how to use one properly or how to troubleshoot what it connected to. So the logging skill is deliberately narrow. It logs new items, writes consistent notes when a fix is delivered, and holds ideas until a natural pause so it does not interrupt the work.

Two honest notes on the guardrails:

- The limits are **instructions plus my confirmation**. They are not permissions enforced by the database. The connector is not restricted to the Hub's own tables.
- **Claude drafts and logs. Only I move an item to Verify or Done.** That decision is mine, and the demo shows it in the transcripts.

The skill also reuses existing root-cause wording exactly. The Trends view groups only identical wording, so consistent capture is what makes a pattern visible.

## What the demo shows

The seed data tells one story. Four defects across three products have the same root cause: dates stored as text instead of real dates. The fourth is still open at P1. Its note records what Claude diagnosed, the options, what was ruled out, and my decision not to patch the symptom a second time. The Trends view leads to a request for one date convention across every build, written up with options, a chosen approach, a success measure and a condition for revisiting it. Another request waits on it. A third was declined, with the reason and the condition that would reopen it.

The transcripts behind each "Open" link are mock chats that follow how the real logging and triage skills behave: check for duplicates, say what would be logged, diagnose before building, and leave Verify and Done to me. One of them shows capture during an unrelated brainstorm.

## Decisions and trade-offs

- **Single user.** No assignees, voting, SLAs or notifications. The Hub is meant to stay small.
- **Capture is separate from action.** Logging happens in the flow of work. Deciding what to build, and when, happens in the Hub and in triage.
- **Humans decide the end of the loop.** Claude can propose, diagnose, build and write notes. Moving an item to Verify or Done stays with me.
- **Plan in passes.** Quick fixes go first, items with a shared root cause go together, and larger or riskier changes go later. An item can start ahead of its pass when it blocks daily use, and the note says why.
- **Root cause on defects only.** Feature requests do not carry one, so the Trends view only counts causes where they exist.
- **Fictional data, fresh repo.** The real Hub tracks personal projects, so nothing was copied into this repo's history. The products and items here are invented.
- **The demo swaps the data layer.** The interface and logic are the same as the real app. A small in-browser store answers the same calls the live database would, and it resets on demand. The trade-off is that this demo does not show the live database, sign-in or row-level security.
- **"Outputs and artifacts" exists only in this demo.** I added it to show the Hub tracking tangible things like a site or a resume. The real Hub does not have this product type yet.

## How it was built

I built this with Claude as a build partner. I set the requirements, reviewed each design before it was built, and tested previews before merging. The demo is generated from the real app by a script that swaps the data layer and adds the tour, so it can be rebuilt when the real Hub changes.

Checked: the tour and transcripts in desktop and phone-width Chrome, no network calls from the page, and no real names, keys or addresses in the repo. Not checked: Safari and iOS, dark mode, and screen readers.

## What I would do next

- Rethink the product types. Skills could be a broader "capabilities" type, and some things I track are goals, not built things.
- Add the "Outputs and artifacts" type to the real Hub, with its own request and database change.
- Turn the root-cause clusters into a standing review, so a repeated cause prompts a decision instead of another patch.
- Measure the capture time difference instead of describing it.
