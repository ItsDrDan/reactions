# Reaction Rumble (Chemical Reactions)

Dr. Dan's chemical reactions study game for CHEM 3A and CHEM 1A at Fresno City College.

Live: https://itsdrdan.github.io/reactions/  ·  Force a course in Canvas links with `?course=3A` or `?course=1A`. Open the Mixing Bench directly with `?mode=bench` (combine: `?course=3A&mode=bench`); `node tools/check-deeplink.js` tests it with Playwright.

**Current version:** v41.3 (2026-12-18: review fixes. Mixing Bench: the last mix's hint or answer no longer stays on the next mix, one wrong net ionic answer no longer halves XP for the rest of the visit, and Cu²⁺ or Fe³⁺ + I⁻ (a redox reaction) is left out instead of graded "no reaction". Predict accepts H₂O(g) or H₂O(l) for water from burning or heating, and (s) or (aq) for Ca/Sr/Ba hydroxide. Net ionic answers must use the smallest whole-number coefficients (a doubled answer gets a note). Blitz no longer calls AgOH a precipitate; 2H⁺ + CO₃²⁻ balanced; a sign-first charge like Ba+2 gets a "write the number first" message; More tips lines up with the Tour button.)

v41.2: (2026-12-16: clearer wrong-answer feedback from the Fall 2026 survey and game stats. A wrong reaction type now says why that recipe does not fit this reaction (for example "Combination makes ONE product, but this reaction has 2 products"); a blank box says which box and gets a red outline; a 0, fraction or decimal names the box in front of that formula; in Balance, a wrong type with right coefficients adds "Your coefficients are already right". Each miss logs its own slip code (blank, type, format) for the class report.)

v41.1: (2026-12-15: on wide screens the mission banner, the guided-practice tip, the game plan and the atom counter move into a right-hand column of the play card (the small deskSide script; below 1100 px they go back to their usual places). Check now sits about 920 px below the card top in Predict instead of 1,135, about 860 in Net Ionic instead of 1,074, and about 740 in Balance instead of 889. Phones and tablets are unchanged.)

v41: (🖥️ desktop layout, 2026-12-15: a wide-screen layout (1100 px and wider). The six mode tiles sit in one row with the icon beside the name, the mission banner is one slim row, and the play card uses two columns: the question, answer and Check on the left, the game plan and the atom counter on the right (guided and follow-up steps stay one centered column). Card starts at about 530 px instead of 1,000; Check is about 890 px below the card top in Balance instead of 1,460 (Predict and Net Ionic are still long, about 1,100). Phones and tablets are unchanged.)

v40: (📋 "How we solve it in class" method cards from the shared `games/brand/methods.v1.js` under a shown or finished answer: balancing, reaction types, double displacement, solubility, net ionic, swap-drop; also in Skill Check Prep and the Mixing Bench; v39 class-method wording: Dr. Dan's solubility memory tricks, AANA, H.A.P., CBS and PBS, Ca.B.S., "not on the soluble list → insoluble", next to the green sheet, which stays the standard; balancing tips: polyatomic ions as a unit, zigzag, free element last, a 2 for odd counts; v38 Test Tube Lab; v37 OpenStax-style equations: a shown answer equation sits on its own centered line; v36 Next and Check keep the question on screen, also inside Canvas; v35 shared tour v2; v34 added the Mixing Bench)

## Mixing Bench (v34)

A fifth mode card. Each question pours two soluble salt solutions together:

1. **Predict:** the student picks what happens: one solid, the other "swap" product, both, or no solid.
2. **Mix:** the student pours, then taps a cation and an anion to test whether they clump. Soluble pairs explain the green-sheet rule that keeps them apart.
3. **Spectators:** the student marks the ions still free after mixing. A before/after table of ion counts supports this step.
4. **Net ionic:** the student types the net ionic equation, graded by the same parser as Net Ionic mode. Mixes with no reaction get a choice question instead.

About 70% of mixes form a precipitate. Pairs that course sheets call "slightly soluble" are left out, along with pairs that do not give a simple precipitate (Ca/Ag sulfate, Ca/Ba hydroxide, AgOH, Fe₂(CO₃)₃).

Equation lines (v37): answer equations in Show answer, Blitz "coefficient of" explanations, Skill Check Prep answers and the Mixing Bench answer use the shared `games/brand/mathfmt.v1.js` centered line (`eqLine()` in index.html), breaking only before + or →. `node tools/check-mathfmt.js` runs every reaction (molecular, complete ionic, net ionic) and every bench answer through it and checks the wording is unchanged, nothing is italic, and no piece is too wide for a phone.

Check: `node tools/check-bench.js` compares all 149 possible mixes with solubility rules written independently in the test. It also checks charge and atom balance, lowest terms, spectators, and that the parser grades a correct typed answer as right and a doubled or state-less one as wrong.

