# Agros Legacy design rules

The landing page sets the look of the whole application. Every new screen (login, student pages, admin, Android app) follows these rules.

## The feeling

- **Minimal.** White page, a lot of empty space, one clear thing to do in each section. Leave out anything that does not help the student.
- **Simple English.** Short sentences and everyday words.
- **Flat colour.** Cards have one plain colour each. No glass effects, no rainbow gradients, no heavy shadows.
- **Friendly and round.** Pill buttons, large rounded cards, real photos of farms and students.

## Colours

All colours are in `frontend/src/styles/theme.css`. Use the names, never a new hex value where one of these fits.

| Name | Value | Use |
| --- | --- | --- |
| `--al-deep` | `#06402f` | **The main colour.** Buttons, selected tabs, dark sections |
| `--al-leaf` | `#0a7d52` | Hover on dark green, links, ticks, progress |
| `--al-ink` | `#0b2e23` | Headings and text |
| `--al-soft` | `#4b655b` | Quieter text |
| `--al-line` | `#e0eae4` | Borders |
| `--al-sun` | `#ffcf3f` | Yellow card or button |
| `--al-green-soft` | `#8fdcb0` | Green card |
| `--al-blue` | `#9ad3ef` | Blue card |
| `--al-peach` | `#ffb3a0` | Peach card |
| `--al-mint`, `--al-sky`, `--al-mist` | `#d9f5e3`, `#cfeaf7`, `#eef4f0` | Pale backgrounds |
| `--al-orange` | `#d1470b` | Discount badges only |

- The page and the footer are white.
- Cards in one row each take a different card colour. A button on a coloured card uses that card's colour.
- In a test, every subject has one card colour, and every state of a question has its own **shape and colour** (green leaf: answered, peach diamond: not answered, blue bookmark: marked for review, yellow circle with a tick: answered and marked, empty white square: not visited), so nobody has to rely on colour alone.
- The test screen has the **layout of real government computer exams**, because students must feel at home: three cards with a clear gap: the header (small picture, title of the test, counts and time, no logo or menu), the question with the section tabs on top, and the footer with the buttons; the question in its own white box with everything in one column from top to bottom (passage, question, table or picture, answers; never side by side, and the answers always one under another, pictures too), options with a round button, the palette on the right (it can be closed and opened), and the buttons Save & Next, Mark for Review (stays on the question), Clear Response, Finish section and Previous. Submit test is in the header, Clear Response is at the top of the question, and the palette is called Question navigator. On a phone the sections are in a list (its button says "Section 1 of 4"), Finish section is called Finish and is in the header beside Submit, and the footer is one row with short names: Prev, Mark, Menu (a 3D sign; the navigator comes up from the bottom), Save & Next. Prev and Save & Next have an arrow at their outer edge that moves a little. On a tablet Menu is in the middle of the footer, with Previous and Mark for Review on its left, and Clear Response and Save & Next on its right. When each section has its own time, the student still moves freely: the header shows the time of the whole test, every section shows what it has left, only the clock of the open one runs, and a section closes when its time is used up. The phone layout is approved: change it only when asked, and check every change at `/?preview=agriculture-sample`. Only the look is ours: white, calm, few lines.
- Do not use the bright green of the logo for buttons or large areas, and do not mix black into the greens.

## Type and shape

- Font: **Figtree**, weights 400 to 800. Headings 600, buttons 600.
- Base text 18px with line height 1.55. Nothing smaller than 13px.
- Buttons: 54px high, fully round (`al-btn`). Anything to press is at least 44px high.
- Large cards: corner `--al-r`. Page edge: `--al-pad`. Between sections: `--al-gap`.
- Movement is short and calm, and stops for people who ask their device for less movement.

## Never the browser's own look

Everything a person sees or presses has our own design, on every page, in the admin and in the app. Nothing is left in the browser's style:

- **Scrollbars, checkboxes and tooltips:** already made, in `frontend/src/index.css` (scrollbars are automatic, `al-check`, `al-tip` with `data-tip`). Never `title=` on an element.
- **Dropdowns, date pickers, time pickers, colour pickers, file choosers, number arrows:** build our own component. Never `<select>`, `type="date"`, `type="time"`, `type="number"` or a bare `type="file"`.
- **Messages and questions:** our own pop-up window. Never `alert`, `confirm` or `prompt`.
- **Videos and sliders:** our own buttons (`VideoPlayer.jsx`). Never `controls`.
- Every one of these must work with the keyboard and on a phone, with a name for screen readers.

## How styles are written

1. **Never inline.** No `style=` anywhere; ESLint stops the build. For a value that changes, use a class (`al-pct-64` in `styles/utilities.css` for a 64% bar).
2. **One stylesheet for each component**, next to it: `FaqSection.jsx` and `FaqSection.css`.
3. **Every name starts with `al-`, then the component's own short name**: `al-faq-panel`, `al-plan-card`. This covers classes, ids, CSS variables and animations.
4. **A name belongs to one stylesheet.** Check that a short name is free before using it. Taken: `nav` `hero` `phone` `file` `news` `offer` `exam` `plan` `study` `how` `prep` `prog` `fact` `rev` `article` `end` `faq` `foot` `chat` `view` `test` `ready` `ask` `field` `mat` `pal` `finish` `result` `video` `math` `sign` `part` `plate` `device` `bot` `auth` `inp` `grow` `farm` `read` `promo` `top` `rank` `pay` `paid` `viol` `sect` `graph`.
5. **Shared pieces** are only in `src/index.css`: `al-root`, `al-main`, `al-btn`, `al-icon`, `al-avatar`, `al-clock`, `al-arrows`, `al-note`, `al-section-head`, `al-underline`, `al-check`, `al-tip`, `al-sr-only`, and the card colours `al-tone-sun`, `al-tone-green`, `al-tone-blue`, `al-tone-peach` (the component reads `--al-tone` and `--al-tone-pale`).
6. **States** are `al-is-*` (`al-is-open`) and always written together with the component's own class.
7. **No bare element rules** (`button { }`, `h2 { }`). Start from a class.

`npm test` checks rules 1, 3, 4 and 7, and that nothing has the browser's own look, in `frontend/tests/styleIsolation.test.mjs`.
