# Campus Magazine Style

## Positioning

Campus Magazine is a classroom-first visual style for grades 7–11. It should feel like a lively school publication surrounding a clear teaching board—not like a real magazine article projected onto a classroom screen.

Use it for campus life, personal growth, interviews, culture, narrative reading, speaking, vocabulary, grammar, and writing. For dense review lessons, split the content before styling it.

Emotional words: youthful, curious, confident, warm, editorial, handmade, clear.

## Core Model

Build every slide in three layers:

1. **Atmosphere layer** — campus stickers, tape, clippings, doodles, page marks, and characters stay near edges and corners.
2. **Teaching canvas** — one large white or very pale central board remains visually complete and carries the lesson.
3. **Focus layer** — the title, sentence, rule, answer, or current action is the strongest and largest object.

Magazine styling belongs mainly to the atmosphere layer. Never force the teaching content into narrow editorial columns, tiny metadata blocks, or an authentic magazine-article layout merely to create style.

## Tokens

```css
:root {
  --outer-cream: #f6e8ad;
  --outer-blue: #d9eaf3;
  --paper: #fffdf8;
  --ink: #132744;
  --campus-red: #e84f46;
  --marker-yellow: #f5d65d;
  --sky: #9ed1e9;
  --mint: #cfe7d6;
  --muted: #6c7885;
  --hairline: rgba(19, 39, 68, 0.22);
}
```

Use navy for most instructional text. Campus red marks the knowledge students must notice—not generic interface text. Marker yellow supports one short highlight or offset shadow. Sky and mint can identify stable sections or card families. Do not use every accent on one slide.

## Typography

- Teaching text: a rounded, highly legible sans such as Nunito Sans, Noto Sans, or a bundled equivalent.
- Chinese: Noto Sans SC or Source Han Sans.
- Optional editorial accent: one distinctive display or serif face, restricted to a cover title, pull quote, or very short feature heading.
- Handwritten face: optional for one short teacher/editor note only.

Use uppercase English only for mastheads, issue labels, and short section tabs. Never uppercase vocabulary, example sentences, instructions, or passages. Learning text must remain large and plain enough for the back row.

Suggested 1920×1080 ranges:

- Part or cover title: 96–150 px
- Teaching title: 60–80 px
- Main sentence, rule, word, or question: 42–64 px
- Explanation: 30–40 px
- Masthead and page metadata: 18–24 px

## Sticker Asset Pack

Create one coherent asset pack instead of inventing a new visual world on every page:

- Campus objects: backpack, school paper, camera, school bus, locker, sneakers, notebook.
- Editorial tools: tape, paper clip, sticky note, torn paper, highlighter, stamp.
- Emotion marks: star, arrow, question mark, exclamation mark, small doodle.
- Characters: student, reporter, editor, interviewer, reader.
- Section symbols: Lead-in, Grammar Lab, Word Bank, Try It, Challenge.

Choose only two or three families per slide. Assets on the same page must share line weight, rendering style, and color temperature.

## Signature Grammar

Reuse these devices across the deck:

1. A large warm-white teaching board with a navy rounded outline.
2. A thin masthead or issue line above the lesson title.
3. One piece of tape, clipping, stamp, or page mark near an edge.
4. A short yellow highlight or red underline on the actual target.
5. One optional character or campus object anchored to a corner.
6. Stable section labels such as `WORD BANK`, `GRAMMAR LAB`, and `TRY IT`.

The style should remain recognizable even when all decorative assets are mentally removed. The teaching board and typography are the stable skeleton.

## Classroom Layout Families

### Cover and Part Divider

Use a large title, short subtitle, and a few peripheral campus/editorial objects. A feature illustration or photograph may occupy one side, but the title must remain the primary object.

### Rule or Concept Page

Show a visible rule number, the rule in plain language, one large example, and the reason or boundary when needed. Use magazine marks around the board, not between the semantic components.

### Sentence Analysis

Make the sentence fill the board. Use an underline, highlight, bracket, or reserved reveal area. Keep all decorative elements outside the sentence-reading path.

### Vocabulary or Word Bank

Use large word cards or one hero word. Avoid rows of tiny editorial entries. Images appear only when recognition of the word materially benefits from them.

### Classification and Interaction

Use large draggable word cards and stable destination areas. An unobtrusive icon may indicate interactivity. Do not add prominent technical instructions or dynamically move panels after each action.

### Reading

Keep passage text large and split long text across slides. A photograph, pull quote, or clipping can support the reading, but do not imitate dense newspaper columns.

### Speaking and Writing

Show the task, sentence starters, and one clear structure. A writer's toolbox may use a yellow panel, but its text must match the scale of the main teaching canvas.

### Exercise

Reserve fixed positions for question, choices, answer, and explanation. Reveal answers progressively without re-centering or resizing the surrounding layout.

## Decoration Rules

- Stickers may touch an edge, overlap a corner, or fill a natural empty pocket.
- Characters normally occupy one corner and never cross the primary text.
- Decorative images contain no information students must read.
- Keep one true visual center per slide.
- A frame is useful when it means “look here”; avoid nested frames with no teaching role.
- Empty space is not a goal by itself. If the lesson content can safely grow larger, enlarge it before adding decoration.
- Removing a line of text requires rebalancing the remaining spacing; do not leave a collapsed gap beside unused space.

## Image Policy

Images are optional, not the default. Use them when they establish a campus situation, support comprehension, or help students recognize a word. Decorative stickers may be unrelated to the lesson topic, but must stay peripheral and visually quiet.

Choose one image world per deck:

- friendly flat campus illustration,
- hand-drawn editorial sticker set, or
- natural campus documentary photography.

Do not mix unrelated cartoon, 3D mascot, and photographic styles. Never ask an image model to render lesson text, grammar rules, charts, or questions.

## Do and Do Not

Do:

- Keep instructional content direct, large, editable, and teacher-friendly.
- Preserve explicit rules, numbering, examples, distinctions, and sequence from the source.
- Place style on the perimeter and learning in the center.
- Split dense content rather than shrinking it.
- Reuse the same sticker pack, masthead, color roles, and spacing system.

Do not:

- Turn every slide into a real magazine article.
- Use narrow columns, many micro-components, or decorative all-caps learning text.
- Let tape, stickers, stamps, or characters enter the teaching competition layer.
- Use accent color for interaction instructions instead of knowledge emphasis.
- Dynamically recenter panels during reveals or interactions.
- Hide a concept behind examples alone.

## Verification

In addition to the general classroom QA, confirm:

- the central teaching canvas remains complete and dominant;
- the first object noticed is the current knowledge point, not a sticker;
- every decorative asset stays outside the main reading path;
- teaching text remains readable at 1280×720;
- the deck feels like one campus publication world rather than unrelated page designs;
- removing peripheral decoration would not damage the lesson's meaning or interaction.
