---
name: make-english-classroom-slides
description: Create, refresh, or convert interactive 16:9 HTML slide decks for middle-school and high-school English classes. Use for legacy PPT/PPTX renovation, grammar and vocabulary review, reading, listening, speaking, writing, classroom exercises, answer reveals, drag-and-drop tasks, animated language demonstrations, or reusable classroom visual styles such as Campus Class Notes and Campus Magazine.
---

# Make English Classroom Slides

Create classroom-first HTML decks. Preserve teaching intent and knowledge structure before applying a visual style.

## Required references

Read [references/classroom-production-rules.md](references/classroom-production-rules.md) for every task.

Then read exactly one selected style reference:

- [references/campus-class-notes.md](references/campus-class-notes.md) for structured grammar review, vocabulary review, exam preparation, and dense teacher-led lessons.
- [references/campus-magazine.md](references/campus-magazine.md) for campus-life reading, speaking, writing, projects, interviews, and lower-density language discovery.

When Campus Class Notes is selected, also read [references/campus-class-notes-runtime.md](references/campus-class-notes-runtime.md) and start from the bundled runtime template. This runtime contract is mandatory.

If the user has not selected a style, make three representative slide previews before building the full deck. Do not infer Campus Magazine merely because the subject is English.

## Workflow

1. Identify grade, topic, lesson duration, learning objectives, language level, teaching stages, and available assets.
2. For PPT/PPTX conversion, extract all text, images, notes, tables, slide order, examples, answers, and relationships before redesigning.
3. Build a semantic inventory before writing HTML:
   - chapter and Part structure;
   - numbered concepts and rules;
   - examples and explanations;
   - exercises, answers, and question types;
   - content relationships such as sequence, grouping, comparison, composition, and transformation.
4. Decide the teaching role of each output slide. Split dense source pages, but keep their concepts and relationships traceable.
5. Choose one style reference and define tokens, typography, recurring chrome, and interaction language before rendering.
6. For Campus Class Notes, copy `assets/campus-class-notes/template.html` and replace only its deck JSON. Do not recreate the runtime.
7. Render on one fixed 1920×1080 stage scaled uniformly to the viewport. Never reflow slide content responsively.
8. Plan teaching interactions before rendering. Every major Part must contain at least one content-specific learning interaction, and every exercise slide must support a question state, an answer reveal, and an explanation reveal. Suitable interactions include classify, match, sequence, transform, compare, choose, drag-and-drop, and stepwise language demonstration. Navigation, the thumbnail index, and decorative animation do not count as teaching interactions. Keep all text, diagrams, questions, and grammar markup editable in HTML.
9. Verify every slide and every interaction state visually. Check all pages of the same question type, not only the page the user mentioned.
10. Run the required validator for Campus Class Notes. Any failure blocks delivery. Record evidence for viewport scaling, local index search, keyboard focus isolation, every exercise reveal state, reset/return behavior, console errors, and source-to-slide coverage.

## Content preservation contract

- Preserve the source lesson's concepts, distinctions, examples, answers, order dependencies, and teacher-facing explanations.
- Do not replace an explicit rule with examples alone. Show the rule, an example, and the reason when the teacher needs them to teach.
- Keep visible numbering or progress within a knowledge Part when the source contains multiple fine-grained points.
- Do not turn one related object into unrelated cards. Preserve whole-number grouping, word formation, sentence structure, comparison, and other semantic relationships.
- Reorder content only when the teaching sequence becomes clearer; keep the original knowledge coverage auditable.
- Split overloaded slides instead of deleting concepts or shrinking projected text.

## Implementation constraints

- Keep one active slide only.
- Use fixed geometry for each interaction state. Reveal, highlight, connect, or replace content without repeatedly recentering surrounding cards.
- Do not display implementation notes such as “click the card” or animation rules as prominent lesson text. Use one quiet icon cue when discoverability is necessary.
- Provide Arrow, Space, Page Up/Down, and touch navigation.
- For long decks, provide a searchable thumbnail index and chapter filters. Prefer this over a persistent progress bar.
- Use generated images only for lesson-specific context or clearly image-dependent vocabulary. Never rasterize editable teaching content.

## Output and verification

Deliver the self-contained HTML file and report:

- style name;
- slide count;
- navigation and interaction controls;
- major content restructuring;
- verification results.

Run the complete checklist in [references/classroom-production-rules.md](references/classroom-production-rules.md) before delivery.

For Campus Class Notes, also run `scripts/validate_deck.mjs` against the final HTML and report its pass/fail summary. Never claim completion when the validator reports a failure or could not run.
