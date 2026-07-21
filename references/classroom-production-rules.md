# Classroom Production Rules

## Contents

- Teaching hierarchy
- Content interpretation
- Typography and density
- Layout behavior
- Interaction matching
- Navigation
- Asset policy
- Verification

## Teaching hierarchy

Build every slide in three layers:

1. **Atmosphere layer** — borders, tape, stickers, mascots, textures, and section marks. Keep these at edges and corners.
2. **Teaching canvas** — one large white or pale region containing the actual lesson.
3. **Focus layer** — the largest sentence, rule, question, formula, or answer. Accent colors belong here.

Decorative elements may be numerous, but they must never compete with the teaching canvas. Keep one true visual center per slide.

## Content interpretation

Before redesigning a source deck, record for every source page:

- the teaching purpose;
- explicit concepts and numbered points;
- examples and counterexamples;
- answer logic;
- relationships between items;
- likely teacher action and student action.

Preserve relationships, not just strings of text. Examples:

- `76,832,154,968` is one whole number split into three-digit groups, not four unrelated numbers;
- `class + room → classroom` is a composition process, not three static cards;
- prefix and suffix tasks are installation or transformation processes;
- categories with a shared word bank suggest sorting or dragging;
- a question-type map followed by exercises suggests clickable chapter navigation.

For concept-heavy review slides, use this minimum teaching scaffold:

1. visible point number or Part location;
2. concise rule statement;
3. readable example;
4. short reason, contrast, or boundary condition.

Do not make the teacher infer a rule from examples unless discovery is the deliberate teaching method.

## Typography and density

Optimize for the back row of a classroom.

Recommended ranges on a 1920×1080 stage:

- Part or cover title: 96–150 px;
- normal slide title: 60–80 px;
- primary learning content: 42–64 px;
- secondary explanation: 30–40 px;
- metadata and quiet labels: 18–24 px.

Treat these as projection targets, not automatic shrink-to-fit values.

- Make the content being learned the largest text.
- Avoid all-uppercase vocabulary, sentences, or paragraphs. Reserve uppercase for short labels and mastheads.
- Prefer rounded, highly legible sans-serif fonts over literary display serifs for normal teaching text.
- Increase useful content before adding empty decorative space. If a sentence is the lesson focus, let it occupy the canvas.
- If content cannot remain readable, split it into continuation slides.
- Use accent red or orange only for the exact form students must notice.

## Layout behavior

- Establish balanced geometry in the initial state, then keep it fixed.
- During interaction, reveal or replace content inside reserved areas. Do not move unrelated panels merely to restore mathematical centering.
- After deleting labels or instructions, redistribute the released space. Never leave a crowded cluster above a large accidental void.
- Use rounded frames to define “look here,” not to decorate every fragment.
- Keep people and stickers out of primary text paths.
- Keep each slide to one main teaching action or judgment.

## Interaction matching

Match interaction to the semantic action:

| Teaching pattern | Preferred interaction |
| --- | --- |
| Classification | draggable word chips into fixed category zones; optional auto-sort and reset |
| Word composition | parts move together, connector appears, result reveals |
| Prefix/suffix derivation | click or drag affix into a reserved slot, then reveal meaning or part of speech |
| Sentence analysis | reveal one annotation layer at a time without moving the sentence |
| Multiple choice | select option → mark answer → reveal explanation on the next step |
| Fill-in exercises | reveal answers one by one, not all at once |
| Rule sequence | reveal stable numbered steps in order |
| Question-type map | cards link to the corresponding exercise section and provide a quiet return control |
| Meaning contrast | fixed two-column comparison with controlled highlighting |

Do not add interaction merely because HTML permits it. Every animation must answer “what should students notice now?”

Keep technical instructions out of the lesson. When a cue is needed, use a small neutral icon with a tooltip or accessible label. Avoid bright explanatory sentences such as “click the phrase” or “each word is an independent card.”

## Navigation

For decks longer than about 20 slides:

- include a thumbnail overview showing real slide previews;
- support search by title, concept, and question text;
- include chapter filters;
- allow one-click jump to any slide;
- highlight the current slide;
- keep Arrow, Space, Page Up/Down, Home/End, and touch navigation.

Avoid a persistent progress bar when the deck already has page numbers and a thumbnail index. A large bottom bar competes with the slide and may be clipped in short browser windows. Keep only a subtle index icon plus keyboard shortcuts.

## Asset policy

- Use images when recognition, context, emotion, or evidence benefits from them.
- Do not add pictures to every vocabulary item by default.
- Keep stickers within one visual world per deck.
- Reuse a controlled asset pack rather than inventing a new decorative language on every slide.
- Keep generated image text-free; all lesson text remains HTML.

## Verification

Verify at the source, structure, rendering, and interaction levels.

### Source coverage

- Every source concept has a destination slide.
- Numbered knowledge points remain visible or traceable.
- Examples, answers, and semantic relationships remain correct.
- No rule has been replaced by an ambiguous fragment.

### Rendering

- Stage is exactly 1920×1080 and scales as one unit.
- Exactly one main slide is active.
- No text, card, title, footer, or header overflows or overlaps.
- Section headers remain pinned to the top even on centered divider slides.
- Primary content is legible at 1280×720.
- Removed content does not leave broken spacing.
- Peripheral decoration never crosses the teaching focus.

### Interaction

- Every major Part contains at least one content-specific learning interaction; navigation, thumbnail search, and decorative animation do not count.
- Grammar decks should use interactions such as rule-step reveal, sentence-part highlighting, sentence transformation, tense classification, answer choice with feedback, or fill-in-the-blank reveal where those actions match the teaching goal.
- Each exercise interaction has explicit initial, selected/attempted, answer, explanation, reset, and return states where applicable.
- All states keep the same geometry unless movement is the concept being taught.
- Every answer and option remains present.
- Repeated question types use the same interaction behavior.
- Drag, click, reset, auto-sort, return, and reveal controls work where present.
- Searchable thumbnail navigation works from local `file://` as well as a local server.
- Input fields keep text-entry focus: Space, Arrow, and PageUp/PageDown must not navigate the deck while an input, textarea, select, or contenteditable element is focused.
- Console contains no new errors.

### Automated gate

- For Campus Class Notes, run `scripts/validate_deck.mjs` on the final HTML.
- The validator must report zero failures before delivery.
- Test at 1280×720, a non-16:9 viewport, 1920×1080, and a viewport larger than the stage.
- Focus the overview search input and verify that Space and Arrow keys remain input keys rather than deck navigation.
- Verify every major Part has at least one content-specific interaction, and test its initial, action, answer/feedback, reset, and return states where applicable.
- Verify every question's first reveal marks exactly one answer and its second reveal shows the explanation.
- Save the test results and screenshots as delivery evidence; a verbal claim that verification passed is not sufficient.

### Visual review

Render representative slides and all exceptional layouts. Also inspect every slide programmatically for bounding-box overflow. A passing scroll-height check alone is insufficient.
