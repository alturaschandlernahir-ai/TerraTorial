# AI Log

> Entries 1–4 expand the project-build note previously recorded here. The original note says the browser walkthrough was still pending. Review the testing and learning reflections and personalize them to match what you actually did.

## Entry 1: Dec 3, 2026
- **User story:** US1: Find a starting point
- **What I asked:** I asked for a small Terraria companion site with a homepage and clear links to its main sections.
- **What the AI suggested:** Use simple HTML pages with shared styling and navigation, without adding a framework or build step.
- **What I changed or rejected, and why:** I kept the site framework-free and used the existing page structure so it can be opened directly in a browser.
- **How I tested it:** The original project note left the browser walkthrough to do by hand; no test result was recorded.
- **What I learned:** A clear homepage and navigation help players choose where to begin.

## Entry 2: Dec 3, 2026
- **User story:** US2: Get a next-step suggestion
- **What I asked:** I asked for a progression tracker that recommends what to do next.
- **What the AI suggested:** Use milestone completion and the current guide list to update the next-step panel.
- **What I changed or rejected, and why:** I kept a visible next-step panel and milestone checkboxes, with saved progress in browser storage, so players can continue later.
- **How I tested it:** The original project note says to check a milestone and confirm the next-step box changes; that browser check was still pending.
- **What I learned:** A next-step suggestion should respond to the player's current completion state.

## Entry 3: Dec 3, 2026
- **User story:** US4: Search entries
- **What I asked:** I asked for searchable Terraria entries and safe input handling.
- **What the AI suggested:** Filter entries as the player types, show an empty state for no matches, and reject overly long queries or `<` and `>`.
- **What I changed or rejected, and why:** I kept the Explore page's 80-character limit and plain-text validation, plus an empty-results message, so invalid input and missing matches are explained.
- **How I tested it:** The original project note says to try a long search and one containing `<`; those browser checks were still pending.
- **What I learned:** Search needs a useful response both when input is invalid and when it has no matches.

## Entry 4: Dec 3, 2026
- **User story:** US7: Prepare for bosses
- **What I asked:** I asked for boss, equipment, base-building, and video-guide content with local images.
- **What the AI suggested:** Organize the guides into focused pages and use alt text and image fallbacks.
- **What I changed or rejected, and why:** I kept the local placeholder illustrations for now; the earlier note says I may replace them with my own screenshots using the same file names.
- **How I tested it:** The original project note says to review the Bosses and Bases pages in the browser; that walkthrough was still pending.
- **What I learned:** Local image fallbacks keep missing images from removing the rest of a guide card.

## Entry 5: Dec 4, 2026
- **User story:** US1–US9: Documenting project behavior
- **What I asked:** I asked to rewrite the project stories, acceptance criteria, and AI log using the supplied format.
- **What the AI suggested:** Group the stories by feature and write acceptance criteria as observable, pass-or-fail outcomes, including empty and error cases.
- **What I changed or rejected, and why:** I tied the criteria to the existing pages and controls and left the application code unchanged.
- **How I tested it:** I compared the wording with the current HTML and JavaScript; I did not run browser tests.
- **What I learned:** Acceptance criteria are easier to verify when they describe what a player sees.
