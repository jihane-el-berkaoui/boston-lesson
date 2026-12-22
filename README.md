# Boston English Center — A2 Advanced Unit 4 Lesson 2: Restaurant Complaints

Interactive, responsive digital lesson built as a technical assessment for **Boston English Center**.

The lesson implements all slides from the provided Canva presentation, follows the structure of the existing BEC reader (breadcrumb, top navigation, slide navigation panel, teacher tools), and provides interactive activities with animations and audio.

---

## Live Preview / Screenshots


![Slide 1 — Title](./screenshots/slide-1.png)
![Slide 3 — Warm-Up Match](./screenshots/slide-3.png)

---

## Stack

- **React 18** + **Vite**
- **Vanilla CSS** (CSS variables, no UI library)
- **Native Web APIs**:
  - `SpeechSynthesis` (vocabulary pronunciation)
  - `Fullscreen API` (fullscreen reading view)
  - `localStorage` (lesson progress persistence)
  - HTML5 Drag & Drop (group sorting)

No heavy dependencies were added (no Bootstrap, no Tailwind, no drag-and-drop library).

---

## Run locally

```bash
npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

### Build for production

```bash
npm run build
npm run preview
```

---

## Project structure

```
boston-lesson/
├── public/
│   └── assets/
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── styles/
│   │   ├── variables.css        # Design tokens (colors, spacing, radii, typography)
│   │   └── global.css           # Layout, components, animations, responsive rules
│   ├── data/
│   │   ├── slides.js            # 17 slides metadata + teacher cues
│   │   ├── activities.js        # Match pairs, quiz questions, unjumble, sort, situations
│   │   └── vocabulary.js        # Vocabulary tables (2 sets of 10 words)
│   └── components/
│       ├── Reader.jsx           # Lesson shell (header, breadcrumb, nav, side panel)
│       ├── NavButtons.jsx       # (legacy) prev/next buttons
│       ├── activities/
│       │   ├── MatchActivity.jsx
│       │   ├── QuizActivity.jsx
│       │   ├── UnjumbleActivity.jsx
│       │   ├── SortGroupsActivity.jsx
│       │   ├── SituationMatch.jsx
│       │   └── VocabTable.jsx
│       └── slides/
│           └── index.jsx        # All 17 slide components
└── README.md
```

---


The reader shell was built by inspecting the live Boston English Center lesson page
(`https://bostonenglishcenter.com/free-english-materials/meet-and-greet`).

---


## Slides (17)

| # | Slide | Interaction |
|---|---|---|
| 1 | Title — Common Complaints | — |
| 2 | Learning Objectives | — |
| 3 | Warm-Up: Neighbour Complaints | Interactive matching (5 pairs) |
| 4 | Discussion | — |
| 5 | Video: Restaurant Complaints | Transcript (left) + YouTube video (right) |
| 6 | Vocabulary 1 | Table + audio pronunciation (`SpeechSynthesis`) |
| 7 | Practice 2: Quiz | MCQ + fill-in + true/false (7 questions) |
| 8 | Practice 2: Match words ↔ definitions | Interactive matching (5 pairs) |
| 9 | Role-Play: Wrong Order | Dialogue (left) + YouTube Shorts (right) |
| 10 | Listening: Undercooked Steak | Dialogue + 5 MCQ |
| 11 | Vocabulary 2 | Table + audio pronunciation |
| 12 | New Language: Apologies | 3-column infographic (Apologizing / Accepting / Refusing) |
| 13 | Practice 3: Unjumble | Reorder words to rebuild 7 sentences |
| 14 | Practice 4: Sort Groups | Drag & drop into 4 functional groups |
| 15 | Practice 5: Situations | Select situation → match with useful phrases |
| 16 | Writing: Complaint Email | Textarea + live word counter (target 40–60) |
| 17 | Reflection | Input + animated "Thanks" confirmation |

---


## Author

Jihane EL Berkaoui