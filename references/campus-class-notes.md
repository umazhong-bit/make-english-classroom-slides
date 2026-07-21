# Campus Class Notes Design System

## Positioning

Use for grades 7–12 grammar review, vocabulary systems, exam preparation, knowledge summaries, and teacher-led lessons with many fine-grained concepts.

Create a youthful classroom notebook/editorial-board feeling: structured, warm, direct, and highly readable. This is not Campus Magazine and not a corporate dashboard.

## Runtime

Use `assets/campus-class-notes/template.html` as the required implementation base. Read and follow `references/campus-class-notes-runtime.md`. Replace lesson data; do not reimplement the player.

## Tokens

```css
:root {
  --stage: #172033;
  --paper: #fffdf8;
  --ink: #132744;
  --campus-red: #e84f46;
  --marker-yellow: #f5d65d;
  --sky: #9ed1e9;
  --mint: #cfe7d6;
  --cream: #f4efe5;
  --muted: #6c7885;
  --outer-blue: #dcecf5;
  --outer-yellow: #f5e7a6;
  --outer-mint: #dbeadf;
  --outer-pink: #f1d9dc;
}
```

Use `Nunito Sans` for English and `Noto Sans SC` for Chinese. Use heavy weights for titles and ordinary mixed case for learning text.

## Signature grammar

Reuse these devices consistently:

- one pale outer field;
- one large warm-white teaching board;
- navy rounded outline;
- restrained yellow offset shadow;
- thin masthead rule;
- one small tape strip or corner mark;
- one red section stamp;
- yellow, sky, and mint as stable card roles.

Keep chrome peripheral. Do not put technical instructions into red labels.

## Slide families

### Part divider

Pin the masthead to the top edge. Center only the Part title and subtitle. Never let the masthead participate in the centering calculation.

### Knowledge map

Show 3–6 numbered cards. Each card contains a short category name and one-line scope. Use this page to give the teacher and students a visible mental map.

### Rule page

Use one wide rule statement above 2–3 large example cards. Each example contains the form and a short reason. Reserve space before interaction; do not resize cards after reveal.

### Contrast page

Use fixed left/right meanings with a clear center divider. Highlight only the changed article, affix, tense, or word role.

### Process page

Keep the source objects large. Animate composition, grouping, installation, or transformation inside fixed slots.

### Exercise page

Keep the question largest, options complete, and analysis in a reserved lower panel. Use two reveal steps: answer, then explanation.

### Long-deck overview

Use a full-screen searchable thumbnail grid with chapter filters. Keep the launch icon small and low-opacity. Do not add a persistent progress bar.

## Density

- One rule and up to three examples per rule slide.
- Up to six compact points on a knowledge map.
- One question per exercise slide unless the items are a deliberately linked short set.
- Use continuation pages rather than shrinking below classroom-readable sizes.

## Do not

- Do not use all-uppercase learning content.
- Do not turn every phrase into a separate outlined chip.
- Do not use many unrelated accent colors.
- Do not dynamically recenter cards after each reveal.
- Do not hide conceptual rules behind examples.
- Do not preserve dense legacy tables merely because they existed in the PPT.
- Do not remove the relationships those tables expressed.
