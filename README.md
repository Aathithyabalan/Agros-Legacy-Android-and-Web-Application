# Agros Legacy

Practice tests, study material and courses for agriculture exams (TNPSC, ICAR, IBPS AFO and NABARD).

## Folders

```text
.
├── index.html                    The first landing page, in one file. Kept as the reference for the look
├── images/ notes/ videos/        Its pictures, PDFs and videos
├── DESIGN.md                     Colours, type and style rules of the whole application
└── frontend/                     The application (React 18 and Vite)
    ├── index.html
    ├── build/                    Build plugins
    ├── public/                   Pictures, PDFs and videos served as they are
    ├── tests/                    Tests (node --test)
    └── src/
        ├── App.jsx, main.jsx     Start of the application
        ├── index.css             Base look and shared pieces
        ├── components/           Screens and components, each with its own stylesheet; *Content.js holds their sample data
        ├── context/              State shared between components (pop-up window, chat)
        ├── hooks/                Shared React hooks
        ├── styles/               theme.css (colours and sizes) and utilities.css
        └── utils/                Rules and helpers without React
```

The server will live in `backend/` beside `frontend/`, and the Android app in `android-app/`.

## Run it

```bash
cd frontend
npm install
npm run dev        # http://localhost:3011
npm test           # tests
npm run build      # lint, then build into dist/
```

The sample test is at `/?exam=agriculture-sample`. It has every type of question; `frontend/src/components/examPapers.js` describes them.

A second, short one at `/?exam=agriculture-sections` has a time for each section. A test gets section times when every subject in it has `minutes`.

To see a test on phones and a tablet side by side, open `/?preview=agriculture-sample`. The frames are live, and nothing done in them is saved. The admin's question console will use the same piece: `<DevicePreview src={examTryLink(id)} />` (`components/DevicePreview.jsx`).

## Conventions

- Scoped styles: each component has its own stylesheet with its own class prefix, and never an inline style. See [DESIGN.md](DESIGN.md).
- Never the browser's own look: scrollbars, dropdowns, date and time pickers, checkboxes, tooltips, pop-ups and video buttons are all our own design. See [DESIGN.md](DESIGN.md).
- Rules without a screen (prices, marks) go into `src/utils` with a test.
- Prices, ranks, reviews and study material are samples for now. They are in the `*Content.js` files, and the sample test in `examPapers.js`, until the server provides them.
