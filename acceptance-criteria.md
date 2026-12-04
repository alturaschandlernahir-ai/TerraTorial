# Acceptance Criteria

## Pages and files

- [ ] The site is only HTML, CSS, and JavaScript. No framework and no build step.
- [ ] `index.html` shows an overview, two personas, quick navigation, featured guides, and YouTube links.
- [ ] `app.html` has the next-step box, milestone checks, search, category filter, and Reset Progress.
- [ ] `bosses.html` shows images, checklists, and YouTube links for boss and gear prep.
- [ ] `bases.html` shows images, checklists, and YouTube links for NPCs, crafting, and pylons.
- [ ] Styles live in `css/styles.css`. Guide data lives in `js/data.js`. Shared behavior lives in `js/app.js`.
- [ ] Images live in `assets/images/`, including `terraria-bg.jpg`.

## Theme

- [ ] The layout uses a dark pixel theme, readable panels, and crisp borders.
- [ ] `terraria-bg.jpg` is a background with a dark overlay, and body text stays easy to read.
- [ ] The layout works on a narrow phone screen and on a desktop width.
- [ ] Keyboard focus is visible on links, buttons, and form fields.
- [ ] Each page has one `h1`, then `h2`, then `h3` where a card needs a title.

## Images and videos

- [ ] Cards use local images such as `eye-of-cthulhu.jpg`, `biome-pylon.jpg`, and `gear-items.jpg`.
- [ ] Each image has alt text.
- [ ] If an image fails to load, `img.style.display` is set to `none`.
- [ ] YouTube links use `target="_blank"` and `rel="noopener noreferrer"`.
- [ ] The three guide links are:
  - `https://www.youtube.com/watch?v=G2s2SF__MY0` (progression)
  - `https://www.youtube.com/watch?v=_TW2mQrkVVI` (bosses)
  - `https://www.youtube.com/watch?v=-oBedY2Xliw` (pylons and bases)

## Tracker

- [ ] Checking or unchecking a milestone updates "What Should I Do Next?" immediately.
- [ ] Changing the category or the search updates that same box.
- [ ] A blank search or a search of only spaces shows the current category. It does not show an error.
- [ ] A search over 60 characters shows an accessible error and is not applied.
- [ ] A search containing `<` or `>` shows an accessible error and is not applied.
- [ ] Completed ids are saved with `localStorage` inside `try/catch`.
- [ ] Reset Progress clears the saved checks, the search, and the category.
- [ ] The browser console shows no errors on Home, App, Bosses, or Bases.
