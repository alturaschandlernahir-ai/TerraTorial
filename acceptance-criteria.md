# Acceptance Criteria

### Feature: Progression Planning

#### US1: Find a starting point
- AC1.1: Given I open `index.html`, when the homepage loads, then I see a TerraTorial introduction and links to Explore Terraria and Guides.
- AC1.2: Given a featured image cannot load, when the homepage displays, then the image is hidden and the card text and navigation remain visible.

#### US2: Get a next-step suggestion
- AC2.1: Given at least one progression guide is incomplete, when I open `app.html` or change a milestone, then the next-step panel names an incomplete guide.
- AC2.2: Given all listed progression guides are complete, when the tracker updates, then the panel displays "All Listed Milestones Completed!".

#### US3: Save milestone progress
- AC3.1: Given I check a progression milestone, when I reload the page in the same browser, then the milestone remains checked and the completed count reflects it.
- AC3.2: Given browser storage is unavailable, when I check a milestone, then the checkbox and count still update for the current page session.

### Feature: Explore and Find Information

#### US4: Search entries
- AC4.1: Given I enter a word that appears in an entry, when the search runs, then matching entries are shown.
- AC4.2: Given no entries match my search, when the results update, then I see "No matching Terraria entries found." and a suggestion to change the search or filters.
- AC4.3: Given my search is longer than 80 characters or contains `<` or `>`, when it is validated, then an error is shown and no result cards are displayed.

#### US5: Filter entries
- AC5.1: Given I choose a category and progression stage, when the results update, then every displayed entry matches both selected filters.
- AC5.2: Given my selected filters produce no matches, when the results update, then I see the no-matching-entries message; when I choose Clear Filters, then the search and filters return to their default values.

#### US6: Bookmark and inspect entries
- AC6.1: Given an entry is displayed, when I select Bookmark, then its button changes to Bookmarked and the bookmark-only filter includes it.
- AC6.2: Given I select Details for an entry, when the detail panel opens, then I see its category, stage, description, acquisition, and other listed information; selecting Close Details hides the panel.
- AC6.3: Given no bookmarked entries match the active filters, when I turn on Show Bookmarked Only, then I see the no-matching-entries message instead of entry cards.

### Feature: Boss and Base Preparation

#### US7: Prepare for bosses
- AC7.1: Given I open `bosses.html`, when the page loads, then I can read boss preparation and equipment tips and see the related guide links.
- AC7.2: Given an image on the boss page cannot load, when the page displays, then the image is hidden while its related text and links remain available.

#### US8: Plan bases and NPC housing
- AC8.1: Given I open `bases.html`, when the page loads, then I can find information about NPC housing, crafting, and biome pylons.
- AC8.2: Given I follow the pylon and NPC video link, when the link opens, then it opens in a new tab and the TerraTorial page remains open.
- AC8.3: Given an image on the bases page cannot load, when the page displays, then the image is hidden while its related text and links remain available.

#### US9: Open video guides
- AC9.1: Given I open `guides.html`, when I select a progression, boss, or pylon video link, then the corresponding YouTube guide opens in a new tab.
- AC9.2: Given a video link opens an unavailable external page, when that tab fails to load, then the original TerraTorial tab remains available for reading.
