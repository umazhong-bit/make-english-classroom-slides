# Campus Class Notes Runtime Contract

Use this contract whenever the selected style is Campus Class Notes.

## Required starting point

Copy `assets/campus-class-notes/template.html` into the task output directory. Replace only the JSON inside the `DECK_DATA_START` and `DECK_DATA_END` markers.

Do not recreate or substantially rewrite the runtime, scaling, navigation, overview, keyboard, touch, or question-interaction code. Patch the bundled template itself only when a verified runtime defect requires it.

## Data limits

- Keep the fixed stage at exactly 1920×1080.
- Use 2–3 examples on a rule slide. Split a fourth example onto a continuation slide.
- Use exactly three pairs on a contrast slide.
- Use three items on a map or summary slide.
- Put one independent question on each question slide.
- Give every question a non-empty stem, at least two complete options, one answer key present in the options, and a teacher-facing explanation.
- Keep explicit HTML out of JSON teaching strings. The runtime escapes lesson content by design.

## Forbidden implementations

- Never use `scale(calc(...))`.
- Never scale from viewport width alone.
- Never intercept Space, Arrow, Page Up/Down, Home, or End while an input, textarea, select, or editable element has focus.
- Never navigate the deck while the overview is open.
- Never rebuild the complete deck DOM during ordinary navigation or answer reveal.
- Never depend on element IDs becoming implicit global JavaScript variables.
- Never add external fonts, scripts, images, or stylesheets to a deck that must work offline.

## Source-content gate

For a PPT/PPTX conversion, create a source coverage inventory before authoring. Record for every source slide:

- destination slide or intentional merge;
- rule or concept;
- examples and contrasts;
- exercise stem, all blanks, options, answer, and explanation;
- teacher action and student action.

Before delivery, compare every exercise against the source. Check that the number of requested responses matches the answer format. Do not keep a date as a future-time example after that date has passed.

## Required validator

Run the bundled validator on the final HTML:

```bash
CODEX_NODE_MODULES="<bundled-node_modules>" \
  node scripts/validate_deck.mjs /absolute/path/to/deck.html
```

Use the Node.js and node_modules paths returned by the workspace dependency loader. The validator checks fixed-stage scaling and centering, one active slide, overflow, external assets, overview keyboard isolation, question structure, two-step answer interaction, and browser errors.

Treat every `FAIL` as a delivery blocker. Repair the deck and rerun the validator until the summary reports zero failures. Include the final summary in the user-facing delivery report.
