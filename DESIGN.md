---
name: DUSGRAD Posušje
description: Investor, builder, seller and landlord in one, shown as the lit scoreboard of Naselje stadion.
colors:
  board: "#121011"
  board-2: "#1c1819"
  board-well: "#0c0a0b"
  board-line: "rgba(255, 241, 207, .13)"
  bulb: "#fff1cf"
  bulb-dim: "#a99f93"
  bulb-off: "#2a2425"
  bulb-off-ink: "#b3a8a9"
  signal-white: "#ffffff"
  red: "#ed1c24"
  red-deep: "#c4141b"
  red-press: "#a30f15"
  red-lit: "#ff4a50"
  blue: "#1c63b7"
  blue-lit: "#3d86e0"
  concrete: "#e2e2df"
  riser: "#c8c8c3"
  ink: "#221e1f"
  ink-2: "#5a5253"
  joint: "rgba(34, 30, 31, .16)"
  logo-ink: "#393536"
typography:
  display:
    fontFamily: "Big Shoulders, Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(3.3rem, 7.2vw, 6.25rem)"
    fontWeight: 900
    lineHeight: 0.86
    letterSpacing: "0.005em"
  headline:
    fontFamily: "Big Shoulders, Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(2.75rem, 6vw, 5rem)"
    fontWeight: 900
    lineHeight: 0.86
    letterSpacing: "0.005em"
  title:
    fontFamily: "Big Shoulders, Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(1.9rem, 3.4vw, 2.8rem)"
    fontWeight: 900
    lineHeight: 0.9
  title-sm:
    fontFamily: "Big Shoulders, Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 800
    lineHeight: 1.05
  body-lg:
    fontFamily: "Barlow, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Barlow, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label-action:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "1.1rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.06em"
  label:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.08em"
  digits:
    fontFamily: "Doto, Courier New, monospace"
    fontSize: "2.2rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.02em"
    fontFeature: "\"tnum\" 1"
rounded:
  none: "0px"
  bulb: "50%"
spacing:
  board-gap: "7px"
  gutter-sm: "16px"
  stack: "18px"
  gutter: "32px"
  block: "40px"
  section: "112px"
  section-wide: "140px"
components:
  button-primary:
    backgroundColor: "{colors.red-deep}"
    textColor: "{colors.signal-white}"
    typography: "{typography.label-action}"
    rounded: "{rounded.none}"
    padding: "0 22px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.red-press}"
  button-primary-lg:
    backgroundColor: "{colors.red-deep}"
    textColor: "{colors.signal-white}"
    padding: "0 32px"
    height: "58px"
  button-ghost:
    textColor: "{colors.bulb}"
    typography: "{typography.label-action}"
    rounded: "{rounded.none}"
    padding: "0 22px"
    height: "48px"
  button-ink:
    backgroundColor: "{colors.board}"
    textColor: "{colors.bulb}"
    typography: "{typography.label-action}"
    rounded: "{rounded.none}"
    padding: "0 22px"
    height: "48px"
  button-ink-hover:
    backgroundColor: "{colors.red-deep}"
    textColor: "{colors.signal-white}"
  line-of-work:
    backgroundColor: "{colors.board-2}"
    textColor: "{colors.bulb}"
    rounded: "{rounded.none}"
    padding: "0 18px"
    height: "56px"
  line-of-work-hover:
    backgroundColor: "{colors.bulb}"
    textColor: "{colors.board}"
  nav-tab:
    textColor: "{colors.bulb}"
    padding: "11px 14px"
  nav-tab-hover:
    backgroundColor: "{colors.board-2}"
  rail-phone:
    backgroundColor: "{colors.red-deep}"
    textColor: "{colors.signal-white}"
    padding: "11px 16px"
  unit-cell-free:
    backgroundColor: "{colors.bulb}"
    textColor: "{colors.board}"
    rounded: "{rounded.none}"
    padding: "8px 10px"
    height: "62px"
  unit-cell-reserved:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.signal-white}"
    rounded: "{rounded.none}"
    padding: "8px 10px"
    height: "62px"
  unit-cell-taken:
    backgroundColor: "{colors.bulb-off}"
    textColor: "{colors.bulb-off-ink}"
    rounded: "{rounded.none}"
    padding: "8px 10px"
    height: "62px"
  fixed-field:
    backgroundColor: "{colors.board-well}"
    textColor: "{colors.bulb}"
    typography: "{typography.digits}"
    rounded: "{rounded.none}"
  substitution-number:
    backgroundColor: "{colors.red}"
    textColor: "{colors.signal-white}"
    typography: "{typography.digits}"
    padding: "0 22px"
  substitution-number-reserved:
    backgroundColor: "{colors.blue}"
  input-field:
    backgroundColor: "{colors.board-2}"
    textColor: "{colors.bulb}"
    rounded: "{rounded.none}"
    padding: "10px 14px"
    height: "50px"
  chip-interest:
    textColor: "{colors.bulb}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "46px"
  chip-interest-selected:
    backgroundColor: "{colors.bulb}"
    textColor: "{colors.board}"
---

# Design System: DUSGRAD Posušje

## Overview

**Creative North Star: "The Stadium Scoreboard"**

DUSGRAD lives in Naselje stadion, and the system borrows the stadium's two materials literally: matte scoreboard black panels lit by warm-white bulbs, and the pale board-marked concrete of the terraces. Every surface is one or the other. The scoreboard carries the things a buyer acts on (the building's units, the phone number, the inquiry form); the concrete carries the explanation (three lines of work, construction scope, the dated reference list). Home red and away blue come straight from the logo and act as the two club colours.

Information is shown, not described. Apartments are bulb panels in a floor-by-floor matrix, quantities sit in fixed digit fields like match scores, and sections step down the page like stand tiers with painted seat-row numbers. Type is condensed stadium signage in capitals; reading text is a plain humanist sans in sentence case. Density is scoreboard-tight inside the board and generous between tiers.

The system rejects the developer-site default of a render hero over three rounded service cards. There are no rounded containers, no drop shadows and no greys between the two grounds; light comes only from the bulbs.

**Key Characteristics:**
- Two grounds only: scoreboard black and terrace concrete.
- Lit / blue / dark bulbs are the whole state vocabulary.
- Every quantity owns fixed digit positions in a dot-matrix face.
- Condensed uppercase signage over a plain sentence-case body.
- Square corners everywhere; only bulbs are round.
- Flat surfaces; depth is a darker recess, never a lifted shadow.

## Colors

A two-ground palette, scoreboard black and terrace concrete, lit by one warm bulb white and the logo's home red and away blue.

### Primary
- **Home Red** (`red`): the logo red. Used where the brand speaks at full voice and the text on it is large: the logo mark, the substitution-board number field behind 3rem digits, and the checked-bulb dot in the interest chips.
- **Deep Home Red** (`red-deep`): the action red. Fills every button and the rail phone that carries small white text, the skip link, and the reference years on concrete. Pressed/hover state is **Pressed Red** (`red-press`).
- **Lit Red** (`red-lit`): red as emitted light on black. Floor labels on the unit board, rental unit numbers, reference years on the active fixture and replay caption, the selected-cell outline, invalid-field borders and the error diamond.

### Secondary
- **Away Blue** (`blue`): reserved units (cell fill and substitution number when reserved). Only as a state, never as decoration.
- **Lit Away Blue** (`blue-lit`): blue as light on black. The reserved bulb, the logo's blue line on the board, and the demonstration-data labels ("Primjer rasporeda", "Primjer ponude").

### Neutral
- **Scoreboard Black** (`board`): the board ground; hero, rental panel, contact section, active fixture row, replay frame.
- **Raised Panel** (`board-2`): one step up from the board for interactive panels: line-of-work buttons, tab hover, the substitution board, form fields.
- **Board Well** (`board-well`): one step down, the recess behind lit content: the unit board itself, every fixed digit field, the replay screen.
- **Board Joint** (`board-line`): warm-white hairline at 13% for every division on the board.
- **Bulb White** (`bulb`): the lit state and all primary text on the board; free units.
- **Dimmed Bulb** (`bulb-dim`): secondary text on the board: ledes, labels, legends, field labels.
- **Dark Bulb** (`bulb-off`) with **Dark Bulb Ink** (`bulb-off-ink`): sold or let units, unlit bulbs and their text.
- **Signal White** (`signal-white`): text on red and blue fills, and the hero and contact headlines.
- **Terrace Concrete** (`concrete`): the page ground, carrying uneven horizontal formwork bands (19–34px boards in three faint tones with 5% seams) and no vertical joints, so nothing runs under text.
- **Seat Riser** (`riser`): the painted riser band under each terrace step that holds its seat-row number. The only grey on concrete.
- **Terrace Ink** (`ink`) and **Weathered Ink** (`ink-2`): headings and body on concrete; secondary text on concrete.
- **Concrete Joint** (`joint`): hairline row dividers on concrete.
- **Logo Ink** (`logo-ink`): the logo's dark grey, reserved for the logo on a light ground. On the board the logo's dark form flips to off-white.

### Named Rules
**The Two-Ground Rule.** A surface is either scoreboard black or terrace concrete. No mid-grey sections, no tinted cards, no gradients between them. On the board, depth moves only between `board-well`, `board` and `board-2`.

**The Three-Bulb Rule.** Availability has exactly three states: lit warm white (free), blue (reserved), dark (sold or let). Never add green, amber or a fourth state; the legend always shows all three.

**The Deep Red for Words Rule.** Small text on red sits on `red-deep` (6.1:1 with white). Brand `red` takes white only for large digits or none at all (4.4:1).

**The Away-Blue Demo Rule.** Demonstration data is always labelled, and the label is set in `label` caps in `blue-lit`.

## Typography

**Display Font:** Big Shoulders (variable, with Barlow Condensed, Arial Narrow)
**Body Font:** Barlow (400–700, with Helvetica Neue, Arial)
**Label Font:** Barlow Condensed (600, 700, with Arial Narrow)
**Digits Font:** Doto (variable dot-matrix, with Courier New)

**Character:** Big Shoulders is the stadium sign painted on the stand: tall, condensed, heavy and set tight. Doto is the bulb matrix of the scoreboard itself. Barlow and its condensed cut carry everything a person reads or taps, so the signage never has to do a paragraph's work.

### Hierarchy
- **Display** (900, clamp 3.3–6.25rem, 0.86, uppercase, balanced): the one hero headline, in signal white.
- **Headline** (900, clamp 2.75–5rem, 0.86, uppercase): section headlines.
- **Title** (900, clamp 1.9–2.8rem, 0.9, uppercase): terrace step titles.
- **Title Small** (800, 1.35–1.6rem, 1–1.05, uppercase): reference names and construction scope rows.
- **Body Large** (400, 1.125rem, 1.5, max 42–48ch): section ledes and the hero lede.
- **Body** (400, 1.0625rem, 1.55, max ~46ch in steps): running text; tabular figures site-wide.
- **Label Action** (700, 1.05–1.3rem, 0.05–0.07em, uppercase): buttons, nav tabs, line-of-work buttons, arrow links, unit panel title.
- **Label** (600, 0.78–0.95rem, 0.07–0.08em, uppercase): field labels, table heads, legends, data terms, demo labels.
- **Digits** (Doto 800, 0.8–3.2rem, 0.02em, tabular): unit IDs, floor labels, free counts, years, the score row, the phone number.

### Named Rules
**The Fixed-Field Rule.** Every quantity is Doto with tabular figures, and headline quantities (the score row, the big phone number) put each digit in its own fixed cell (`fixed-field`) so numbers never reflow.

**The Signage Caps Rule.** Display, headlines, titles and labels are uppercase condensed. Body copy is never uppercase and never condensed.

## Layout

A centred 1360px column (the hero grid widens to 1440px) with side gutters of 16px on phones and 32px from 720px, both respecting safe-area insets. The page alternates grounds in a fixed rhythm: a full-bleed black hero, concrete tiers, a black contact board, a concrete footer. Section top spacing is 112px, 140px from 960px.

The hero splits roughly 0.82 : 1.18 at 960px and up: signage and three line-of-work buttons left, the unit board right, closed by a three-column score rail of fixed digit fields. Below 960px the hero reflows to headline, lede, board, then the three buttons, so the board stays in the first scroll.

The unit board is a strict grid: a floor label column, four unit cells per floor at a 7px gap, a free-count column. Wide commercial units span two cells. Nothing sits off the cell grid, and changes happen in whole cells.

**The Tier Step Rule.** Concrete sections read as stand tiers. Each step is capped by a 3px ink rule and closed by a 22px riser band carrying its seat-row number ("RED 01") in Doto. At 960px and up the three terrace steps indent 0, 7% and 14%. Ordered lists on concrete (construction scope, references) start under the same 3px ink rule.

Breakpoints in use: 480, 560, 640, 720, 900, 960px. Below 640px the rental table becomes stacked blocks with no horizontal scroll; below 900px all five nav tabs stay visible across the width.

## Elevation & Depth

The system is flat. There is not one `box-shadow`. Depth is tonal and runs only on the board: `board-well` is a recess behind lit content, `board` is the ground, `board-2` is an interactive panel. Light is the only highlight: lit bulbs carry a small radial gradient hotspot, and unit cells carry a 6px dot grain like a bulb matrix.

### Named Rules
**The Lit-Not-Lifted Rule.** Nothing floats. Emphasis comes from lighting a surface (bulb white, `brightness()` on hover), never from a shadow or a lift.

## Shapes

Square corners everywhere (0px), including inputs, selects, chips, buttons and the substitution board. The only round form is the bulb (50%) in legends, line-of-work buttons, status cells and interest chips. Divisions are hairlines (1px `board-line` on black, 1px `joint` on concrete) and heavier 2–3px rules for structure (the 3px ink tier rule, the 2px line above the commercial ground floor on the board). Directional cues are drawn as rotated border chevrons, never icon glyphs; the error marker is a small rotated square.

## Components

### Buttons
Square and blunt, like signage plates.
- **Shape:** square corners (0px), 2px border slot, 48px tall (58px large).
- **Primary:** deep home red with white condensed caps, 0 22px padding; hover to pressed red. For inquiry submits and the unit panel's main action.
- **Ghost:** transparent with a `board-line` border and bulb text; the border lights to bulb white on hover. Secondary actions on the board ("Nazovite").
- **Ink:** scoreboard black with bulb text on concrete; turns deep red with white text on hover. The primary action inside a concrete section.
- **Arrow link:** label caps over a 2px underline with a border chevron; turns red on hover. Used for tertiary routes from terrace steps and rental rows.
- **Focus:** 3px solid outline at 3px offset, `ink` on concrete and `bulb` on the board.
- **Transitions:** 0.15–0.2s colour changes only.

### Chips
- **Style:** the interest chips in the form: transparent, 1px `board-line` border, 46px tall, label-action caps, a 12px dark bulb before the text.
- **State:** checked chips light fully to bulb white with board text, and the bulb turns home red.

### Inputs / Fields
- **Style:** `board-2` fill, 1px warm-white border at 28%, square, 50px tall, 10px 14px padding, bulb text; labels in `label` caps above. Selects use a drawn bulb-white chevron.
- **Hover:** border rises to 50%.
- **Error:** 2px `red-lit` border plus a message in white with a red-lit diamond marker.

### Navigation
- **Rail:** the top rail on the board: logo left, nav as board tabs, the phone number right as a deep-red plate. A `board-line` hairline closes it.
- **Tabs:** label-action caps at 0.07em on transparent; hover adds a `board-2` fill and a hairline border, like a lit tab on the board. Below 900px the tabs drop to a full-width row and all five stay visible without scrolling.

### Unit Board (signature)
The building as a scoreboard. One row per floor from the top down to the ground floor (the commercial floor is set off by a 2px rule), floor label in lit-red Doto, four unit cells, and a free count per floor. Each cell is a bulb panel showing its unit ID in Doto and rooms and area in label caps; its fill is its state (Three-Bulb Rule). Hover brightens a cell; the selected cell takes a 3px lit-red outline. On load the cells power on floor by floor from the ground row with a stepped flicker (0.55s, `steps(1)`); hovering or focusing a floor chases its bulbs left to right at 60ms per cell.

### Substitution Board
The unit detail panel, styled as the substitution board: a coloured number field (home red; away blue when reserved; dark bulb when sold or let) holding the unit ID in large Doto, beside a `board-2` body with a data grid of label-capped terms. It flips down into place (0.45s rotateX from -70deg).

### Fixed-Field Digits
Each digit sits in its own `board-well` cell (1.05em by 1.35em) with a `board-line` border. Used for the score rail (2010 · 11 · 01) and the big contact phone number, whose cells light red on hover.

### Reference Fixtures
The dated reference list reads as a fixture list on concrete: year in Doto deep red, name in Title Small caps, type in weathered ink. The active fixture lights to the board (black row, lit-red year), and at 960px and up a sticky replay screen on the board shows its photo with a left-to-right wipe.

## Do's and Don'ts

### Do:
- **Do** put every surface on scoreboard black (#121011) or terrace concrete (#e2e2df), and move depth on the board only between `board-well`, `board` and `board-2`.
- **Do** show availability only as lit (`bulb`), blue (`blue`) or dark (`bulb-off`) bulbs, with the three-state legend beside it.
- **Do** set every quantity in Doto with tabular figures, and give headline numbers fixed per-digit cells.
- **Do** put small white text on `red-deep` (#c4141b), keeping brand `red` for the logo, large digits and the checked bulb.
- **Do** label demonstration data in `blue-lit` label caps wherever it appears.
- **Do** close each terrace tier with the 3px ink rule and a riser seat-row number.
- **Do** keep motion to bulb behaviour: floor-by-floor power-on at load, flicker-on state changes, the floor chase; all of it off under reduced motion.

### Don't:
- **Don't** use a render hero over three service cards.
- **Don't** round corners on anything except bulbs.
- **Don't** add drop shadows or lifted cards; light a surface instead.
- **Don't** introduce greys, tints or gradients between the two grounds, or a fourth availability colour.
- **Don't** set body copy in uppercase or in the condensed faces.
- **Don't** use icon glyphs or icon fonts for direction; draw chevrons with borders.
