# Personas — Na medicínu

**Synthetic.** Built on 7 Dec 2026 from the evidence below, not from interviews. Update a persona when a
real learner does something it did not predict.

Evidence (28 days to 6 Dec 2026, first-party events, n = 57 visitors): 41 saw only the home page once;
16 opened a lesson; 7 got past step 1; 5 went through all 8 steps of a track (`conversion`); 2 used a
test mode (Najdi, Pojmenuj, Seřaď). All 4 visitors who came back on several days converted. No events
since 24 Nov. Walk-through at 390×844 on 6 Dec (flywheel `.tmp/walks/medicina/`): no next-step button in
Prohlížej, step segments 15–24 px wide, nothing at step 8 points to the test modes.

## P1 · Agnes — the learner the course is for

High-school student preparing for the medical-school entrance exam. Her school workbook ("Základní
biologické principy") is what she is examined on. Uses the course on her phone between other things,
on several days. Wants to understand, then check that she can say it herself.

- Journey (e2e — `e2e/personas.mjs` "P1", 390×844, lesson `deleni-bunky`):
  1. Home → taps the lesson card.
  2. Steps through the Mitóza track with "Další" to step 8; opens "Co se děje".
  3. "Teď si to ověř" → Najdi; then Pojmenuj, one right answer ("Ano.").
  4. Back on home, the card shows what she did (prohlédnuto 8 z 30, pojmenuj 1 z 17).
- Done: she can name the phases in the workbook's terms on exam day, and her place is kept between days.
- Watch for: after "Teď si to ověř" the page stays scrolled down, so in Najdi and Pojmenuj the model she
  must read is mostly off screen (`e2e/shots/persona-p1-najdi.png`, 8 Dec 2026).
- Breaks for her: losing her place, having to hunt for how to go on, being graded like a game.
- Council role: Does this help me get through a track and then check myself? Does it keep the depth
  (Co se děje, Víc do hloubky) one tap away? Does anything score or rush me?

## P2 · First-time phone visitor — came from a link or a search

A student who heard of the site or found it in search. One visit, phone, no sign-in. 9 of the 16
lesson openers were like this at step 1 and left.

- Journey (e2e — `e2e/personas.mjs` "P2", 390×844, no sign-in):
  1. Lands on `/deleni-bunky/` from a link.
  2. Reads step 1 (G1 fáze) and looks for what to do next.
  3. Taps the full-width "Další: …" and reaches step 2.
- Done: they finish a track on the first visit instead of leaving at step 1.
- Watch for: on first paint at 390×844 "Další" is below the fold, under the step text; the test checks it
  is a thumb target, not that it is on the first screen (`e2e/shots/persona-p2-landing.png`, 8 Dec 2026).
- Breaks for them: controls they cannot see or hit with a thumb; a play button whose meaning is unclear.
- Council role: Can I see within one screen how to go on? Can my thumb hit it? Do I know what comes next?

## P3 · Pavol — owner and parent

Built the course for his daughter. Chose depth over testing on purpose (`docs/SIGNATURE.md`: no score,
no streak, no badges; the three-period lesson and retrieval practice are the method).

- Journey: manual — he reads each new lesson before it leaves `premium`; no errand to automate.
- Council role: Does the change keep to the signature (no score, no nag, no wall of text)? Is the
  diff small and in the kit, so every lesson gets it? Can we tell from events whether it worked?

## Journey ↔ automation map

| Persona | Journey | Where it runs |
|---------|---------|---------------|
| P1 learner | home → track → Co se děje → Najdi/Pojmenuj → progress on home | `e2e/personas.mjs` (shots `e2e/shots/persona-p1-*.png`) |
| P2 first-time visitor | link → step 1 → Další | `e2e/personas.mjs` (shots `e2e/shots/persona-p2-*.png`) |
| P3 owner | reads a lesson before it goes public | manual |

`e2e/lesson.mjs` checks every lesson's mechanics (all steps, cards, test modes, narration) and writes its
shots to the ignored `shots/<slug>/`; the persona shots in `e2e/shots/` are committed. Narration and Seřaď
are not in the persona walk yet: P1 uses them, so they are the next steps to add.
