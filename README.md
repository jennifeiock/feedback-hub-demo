# Feedback Hub (demo)

A self-guided demo of the Feedback Hub, a tracker I built to log defects and feature requests across everything I build with AI: apps, Claude skills, project instructions, and finished outputs such as a portfolio site or a resume.

Everything in this demo is invented. Changes stay in your browser tab, and "Reset demo" restores the starting data.

## Try it

Open the live demo from the link on my portfolio site, or open `index.html` in a browser. There is no install and no build step. Start with the two-minute tour at the top of the page.

## The problem

I build and maintain several tools, and I am both the product manager and the only user. Reports lived in chat threads and scattered notes, so the same problem could come back without anyone noticing, and a fix left no trail of why it was made.

## What the Hub does

- One queue for defects and feature requests across apps, skills, project instructions and outputs.
- Each item keeps a root cause (defects only), a resolution note, links to the conversation where the work happened, and related items.
- A Trends view groups defects by shared root cause, so one fix can close several and repeat problems show up as a pattern.
- Item keys never change. Converting a defect to a request creates a new linked item and marks the original Converted, because the keys are referenced from outside the Hub.
- Copy buttons produce a brief for a single product, ready to paste into a chat to start a fix.

## What the demo shows

The seed data tells one story. Four defects across three products have the same root cause: dates stored as text instead of real dates. The fourth is still open at P1. Its note records the decision not to patch the symptom a second time, and the Trends view leads to a request for one date convention across every build.

## Decisions and trade-offs

- **Single user.** No assignees, voting, SLAs or notifications. The Hub is meant to stay small.
- **Root cause on defects only.** Feature requests do not carry one, so the Trends view only counts causes where they exist.
- **Fictional data, fresh repo.** The real Hub tracks personal projects, so nothing was copied into this repo's history. The products and items here are invented.
- **The demo swaps the data layer.** The interface and logic are the same as the real app. A small in-browser store answers the same calls the live database would, and it resets on demand. The trade-off is that this demo does not show the live database, sign-in or row-level security.
- **"Outputs and artifacts" exists only in this demo.** I added it to show the Hub tracking tangible things like a site or a resume. The real Hub does not have this product type yet.

## How it was built

I built this with Claude as a build partner. I set the requirements, reviewed each design before it was built, and tested previews before merging. The demo is generated from the real app by a script that swaps the data layer and adds the tour, so it can be rebuilt when the real Hub changes.

## What I would do next

- Rethink the product types. Skills could be a broader "capabilities" type, and some things I track are goals, not built things.
- Add the "Outputs and artifacts" type to the real Hub, with its own request and database change.
- Turn the root-cause clusters into a standing review, so a repeated cause prompts a decision instead of another patch.
