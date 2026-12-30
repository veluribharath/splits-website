# Duesaway website

The page that introduces Duesaway, a free app for splitting bills. Plain HTML, CSS and JavaScript, with nothing to build. GitHub Pages serves this folder from the `main` branch.

To see it locally: `python3 -m http.server`, then open http://localhost:8000.

- **Web app:** the buttons in the hero and footer, and the first question, link to https://duesaway.pages.dev/.
- **Adding download links:** put them in the hero (`.acts` in `index.html`), and update the `.status` line, the first question and the footer.
- **Changing the address:** replace `https://veluribharath.github.io/duesaway/` in the `<head>` of `index.html`.
- **Screenshots** in `img/` are the real app (0.2.4) with made-up people and amounts, 390 × 844 at 2x, with 50 px left free at the top for the clock.

## Design decisions

| Decision | Why |
|---|---|
| The app's coin, colours, typeface and springs, unchanged | The page and the app should feel like one product |
| The hero opens the coin's halves around the phone, and the last screen closes them | It is the app's own idea: apart when money is owed, together when everyone is even |
| The logo's right half sits higher than the left | It matches the app's icon from 0.2.6, and shows something still to even out |
| A bill visitors can split, with the app's arithmetic | It shows what the app does in a few seconds, before anyone opens or installs it |
| Says that the phone apps aren't in the stores and that sharing between people isn't finished | People shouldn't find out after getting interested |
| No comparison table, reviews, user numbers or store badges | None would be true or checkable today |
| No analytics, cookies or outside files; the font is served from here | Nothing to consent to, and it loads fast |
| Plain files instead of a framework | One page doesn't need a build that can break |

The font is Hanken Grotesk, under the SIL Open Font License (`fonts/LICENSE.txt`).
