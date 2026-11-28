---
name: Lec5 Feed
description: A small, complete social feed where a reaction is the loudest thing you can do.
colors:
  ultramarine: "oklch(0.52 0.25 268)"
  ultramarine-wash: "oklch(0.94 0.035 268)"
  ultramarine-wash-ink: "oklch(0.4 0.2 268)"
  on-ultramarine: "oklch(0.99 0.005 270)"
  ink: "oklch(0.2 0.03 270)"
  cool-ground: "oklch(0.975 0.006 270)"
  sheet-white: "oklch(1 0 0)"
  pill-rest: "oklch(0.95 0.012 270)"
  pill-rest-ink: "oklch(0.25 0.03 270)"
  thread-well: "oklch(0.955 0.008 270)"
  slate-meta: "oklch(0.48 0.025 270)"
  hairline: "oklch(0.91 0.012 270)"
  field-stroke: "oklch(0.89 0.014 270)"
  error-red: "oklch(0.56 0.22 25)"
typography:
  display:
    fontFamily: "Bricolage Grotesque Variable, Geist Variable, sans-serif"
    fontSize: "clamp(3rem, 4.5vw, 3.75rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Bricolage Grotesque Variable, Geist Variable, sans-serif"
    fontSize: "2rem"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  composer-title:
    fontFamily: "Bricolage Grotesque Variable, Geist Variable, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Bricolage Grotesque Variable, Geist Variable, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  section:
    fontFamily: "Bricolage Grotesque Variable, Geist Variable, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: 1.4
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Geist Variable, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.625
  name:
    fontFamily: "Geist Variable, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.4
  label:
    fontFamily: "Geist Variable, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.4
  meta:
    fontFamily: "Geist Variable, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.4
  count:
    fontFamily: "Bricolage Grotesque Variable, Geist Variable, sans-serif"
    fontSize: "14px"
    fontWeight: 800
    fontFeature: "\"tnum\""
rounded:
  tail: "0.6rem"
  field: "1.05rem"
  sheet: "1.35rem"
  pill: "9999px"
spacing:
  tight: "6px"
  inline: "12px"
  card-sm: "16px"
  stack: "16px"
  card: "20px"
  form: "20px"
  column: "680px"
  auth-column: "400px"
components:
  sheet:
    backgroundColor: "{colors.sheet-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sheet}"
    padding: "20px"
  button-primary:
    backgroundColor: "{colors.ultramarine}"
    textColor: "{colors.on-ultramarine}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "36px"
  button-primary-disabled:
    backgroundColor: "{colors.pill-rest}"
    textColor: "{colors.slate-meta}"
  button-auth:
    backgroundColor: "{colors.ultramarine}"
    textColor: "{colors.on-ultramarine}"
    rounded: "{rounded.field}"
    height: "44px"
  reaction-pill:
    backgroundColor: "{colors.pill-rest}"
    textColor: "{colors.pill-rest-ink}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "36px"
  reaction-pill-hover:
    backgroundColor: "{colors.ultramarine-wash}"
    textColor: "{colors.ultramarine-wash-ink}"
  reaction-pill-active:
    backgroundColor: "{colors.ultramarine}"
    textColor: "{colors.on-ultramarine}"
  reaction-pill-dislike-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cool-ground}"
  comment-toggle-open:
    backgroundColor: "{colors.ultramarine-wash}"
    textColor: "{colors.ultramarine-wash-ink}"
    rounded: "{rounded.pill}"
    height: "36px"
  input-field:
    backgroundColor: "{colors.sheet-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "0 14px"
    height: "44px"
  comment-bubble:
    backgroundColor: "{colors.sheet-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sheet}"
    padding: "8px 14px"
  comment-composer:
    backgroundColor: "{colors.sheet-white}"
    rounded: "20px"
    padding: "4px 4px 4px 14px"
  send-button:
    backgroundColor: "{colors.ultramarine}"
    textColor: "{colors.on-ultramarine}"
    rounded: "{rounded.pill}"
    size: "32px"
---

# Design System: Lec5 Feed

## Overview

**Creative North Star: "The Loud Reaction"**

The feed is a conversation on a bright, cool ground. White rounded sheets float a hair above it on soft, ink-tinted shadows; every word sits in deep ink. Exactly one electric ultramarine exists, and it is spent on things you can press or have pressed: the Post button, the send arrow, a like you have given. Everything at rest is quiet slate and pale cool gray, so the moment a reaction lands, it is the loudest thing on the screen.

Type does the expressive work. Bricolage Grotesque at extra-bold weight with tight negative tracking carries every heading, post title and reaction count; Geist carries everything you read at length. Density is relaxed but not airy: a single 680px column, 16px between sheets, 16 to 20px inside them. Motion is spent in one place: the reaction icon springs on, its count ticks up, and a comment thread unfolds by growing its grid row.

The auth surfaces flip the ratio once: a full ultramarine brand panel (the only field the color owns) beside a plain form column. That inversion is the identity's billboard; the feed never repeats it.

**Key Characteristics:**
- Bright cool ground (hue 270), white sheets, ink text; no gray admin card list.
- One accent, ultramarine, reserved for pressable and pressed states.
- Dislike active is ink, never red and never ultramarine.
- Bricolage Grotesque 800 with negative tracking over Geist body.
- Pills for every feed action, generously rounded sheets, soft two-layer shadows.
- One authored motion moment: reaction spring plus count tick.

## Colors

A single-accent, cool-neutral palette: every neutral carries a whisper of hue 270 so the ground, borders and meta text belong to the same family as the ultramarine.

### Primary
- **Electric Ultramarine** (ultramarine): the Post button, the comment send arrow, an active like pill, link text on auth, the focus ring, the caret, and the text selection tint (at 18%). On auth it fills the entire brand panel.
- **Ultramarine Wash** (ultramarine-wash, with its ink ultramarine-wash-ink): the hover state of an unpressed like pill and the open state of the comment toggle. A pale "you are touching this" signal, never a resting fill.
- **On-Ultramarine** (on-ultramarine): text and icons on ultramarine. On the brand panel secondary copy stays at full on-ultramarine; only the "Feed" half of the inverted wordmark drops to 85% opacity.

### Neutral
- **Deep Ink** (ink): all body and heading text, the wordmark's L5 tile, and the active dislike pill.
- **Cool Ground** (cool-ground): the page. The sticky header is this color at 85% with a medium backdrop blur.
- **Sheet White** (sheet-white): post cards, the composer, comment bubbles, inputs, the empty and error states.
- **Pill Rest** (pill-rest, with pill-rest-ink): resting reaction pills and the disabled Post button.
- **Thread Well** (thread-well): the comment-thread tray under a post, used at 60%, plus skeleton bars.
- **Slate Meta** (slate-meta): timestamps, counts, placeholders, "· you", hints, the resting comment toggle.
- **Hairline** (hairline) and **Field Stroke** (field-stroke): 1px sheet borders and dividers; input outlines.
- **Error Red** (error-red): validation messages under fields, the near-limit character counter, the delete hover. Errors only.

### Per-author tints
Avatars carry a tint picked from a fixed hue set (200, 155, 95, 55, 20, 330, 295) hashed from the author id: background `oklch(0.93 0.045 h)`, initials `oklch(0.35 0.08 h)`. The set deliberately skips the ultramarine region near 268.

### Named Rules
**The Pressed-Means-Ultramarine Rule.** Ultramarine appears only on something you can press or have pressed (plus the focus ring and the auth brand panel). Never use it for decoration, headings, icons at rest or informational badges.

**The Ink Dissent Rule.** An active dislike is filled ink (ink background, cool-ground text). Dissent is serious, not alarming: never red, never ultramarine.

**The Quiet Faces Rule.** Avatar tints stay low-chroma (0.045 background, 0.08 initials) so authors read apart without competing with the action color.

## Typography

**Display Font:** Bricolage Grotesque Variable (falls back to Geist, then sans-serif)
**Body Font:** Geist Variable (with sans-serif)

**Character:** A chunky, slightly quirky grotesque at 800 weight, packed tight, over a clean neutral sans. Headlines feel spoken out loud; body copy stays out of the way.

### Hierarchy
- **Display** (800, 3rem rising to 3.75rem at xl, line-height 1.02, -0.03em): the auth brand-panel slogan only. Mobile auth band uses 2rem at line-height 1.05.
- **Headline** (800, 2rem, leading-tight, -0.025em): the auth form title ("Welcome back").
- **Composer Title** (800, 1.5rem rising to 1.75rem at sm, -0.02em): the composer's title field, which is itself headline-sized so writing a post feels like writing a headline.
- **Title** (800, 1.375rem rising to 1.5rem at sm, leading-tight, -0.02em): post titles.
- **Section** (800, 1.25rem, -0.02em): in-feed section heading ("Latest posts").
- **Body** (400, 15px, line-height 1.625, max 65ch): post text at 80% ink, composer body, auth inputs. Comments use 14px.
- **Name** (600, 15px): author names on posts. 13px semibold inside comment bubbles.
- **Label** (600, 13px): form field labels.
- **Meta** (400, 13px, slate-meta): timestamps, post count, hints. Thread timestamps drop to 12px.
- **Count** (Bricolage 800, tabular figures): reaction counts, so numbers carry display weight inside the pills.

All h1 to h3 use the heading family and `text-wrap: balance`.

### Named Rules
**The Heavy Headline Rule.** Bricolage is set at 800 with negative tracking (-0.02em to -0.03em) everywhere it appears. No light or regular Bricolage.

**The Loud Numbers Rule.** Reaction counts are set in Bricolage 800 with tabular numerals; they are part of the reaction, not metadata.

## Layout

A single centered column, 680px max, 16px side gutters at every width. The sticky header is 64px tall, holds the wordmark left and the user chip plus ghost Sign out right, and matches the column width. The feed stacks sheets with 16px gaps, 24px top padding and 96px bottom padding; a 16px extra gap precedes the "Latest posts" row, which aligns its baseline with a tabular post count. Sheet interiors are 16px on mobile and 20px from sm up.

Auth is a two-column grid from lg (5fr brand panel : 6fr form) with the form column capped at 400px and centered; fields stack with 20px gaps. Below lg, the brand panel collapses to a short ultramarine band holding the inverted wordmark and the slogan above the form, and the form aligns to the top. The user name chip in the header hides below sm.

## Elevation & Depth

Hybrid: hairline borders define edges, and two soft, ink-tinted, two-layer shadows add a faint lift. Shadows are always diffuse and offset downward with negative spread; there are no hard or colored shadows.

### Shadow Vocabulary
- **Sheet** (`box-shadow: 0 1px 2px oklch(0.2 0.03 270 / 0.04), 0 4px 16px -4px oklch(0.2 0.03 270 / 0.08)`): resting state of every sheet: post cards, the composer, comment bubbles, skeletons.
- **Lift** (`box-shadow: 0 2px 4px oklch(0.2 0.03 270 / 0.05), 0 12px 32px -8px oklch(0.2 0.03 270 / 0.14)`): the composer while focus is inside it, and the showcase post on the auth brand panel.

### Named Rules
**The Sheet-On-Ground Rule.** Content lives on white sheets with a hairline border plus the Sheet shadow. Lift is a response to attention (focus within) or a showcase, never a resting state for feed content.

## Shapes

Generous, friendly rounding in three tiers keyed to role. Sheets get the largest radius (1.35rem). Text fields and the auth submit button get the field radius (1.05rem). Every pressable control in the feed is a full pill: Post, reaction pills, comment toggle, send button, ghost Sign out, retry. Comment bubbles are sheet-rounded with a tighter top-left corner (0.6rem) that reads as a speech tail pointing at the avatar. The comment composer is a 20px-radius capsule wrapping a growing textarea and a round send button. Avatars are circles; the wordmark's L5 tile is a 28px rounded square (9px). Empty and error states use the sheet radius with a dashed border.

**The Pill-For-Press Rule.** If you can press it in the feed, it is a full pill. Rectangles with radius are for things you type into or read.

## Components

### Buttons
Confident, compact, pill-shaped.
- **Shape:** full pill (pill), 36px tall in the feed; auth submit is 44px with the field radius.
- **Primary:** ultramarine fill, on-ultramarine text, semibold, 20px horizontal padding.
- **Disabled primary:** swaps to pill-rest fill with slate-meta text at full opacity, so "not yet" reads as a resting pill rather than a faded blue one.
- **Ghost:** transparent, slate-meta text, pill (Sign out). **Outline:** pill with hairline border (Try again).
- **Focus:** 2px ultramarine outline, 2px offset, globally.

### Reaction Pill (signature)
The loudest object in the system.
- **Rest:** pill-rest fill, pill-rest-ink text, 36px tall, 14px padding, 16px outline icon plus Bricolage 800 count.
- **Hover:** like goes to ultramarine wash; dislike goes to ink at 10%.
- **Active:** like fills ultramarine with a filled icon; dislike fills ink with a filled icon (`aria-pressed`).
- **Press:** scales to 0.95. On switching on, the icon springs (scale 1.32 with -8deg rotate, 420ms, ease-out-expo); the count ticks up from below (260ms).

### Comment Toggle and Thread
- **Toggle:** right-aligned pill; slate-meta at rest, secondary fill on hover, ultramarine wash when open (`aria-expanded`).
- **Thread:** unfolds by animating grid rows from 0fr to 1fr (300ms, ease-out-expo) into a thread-well tray separated by a hairline; closed threads are `inert`.
- **Bubbles:** white, sheet shadow, speech-tail corner, 13px semibold name over 14px text; timestamp and Delete sit below, Delete revealed on hover or focus from sm up.

### Cards / Containers
- **Corner Style:** sheet radius (1.35rem).
- **Background:** sheet-white on cool-ground.
- **Shadow Strategy:** Sheet at rest; Lift only for the composer on focus-within.
- **Border:** 1px hairline.
- **Internal Padding:** 16px, 20px from sm.
- **Entry:** a newly posted card rises in (8px, 420ms, ease-out-expo).

### Composer
A sheet whose title field is an unboxed Bricolage headline input with a slate placeholder addressing the user by first name, above an auto-growing 15px body textarea. A hairline footer holds a tabular character counter (hidden when empty, error red past 90%) and the Post pill. Avatar shows from sm.

### Inputs / Fields
- **Style:** 44px tall, sheet-white background, field-stroke border, field radius, 14px padding, 15px text, no shadow; 13px semibold label above.
- **Focus:** global ultramarine ring.
- **Error:** 13px medium error-red message below, linked by `aria-describedby`; hints in 13px slate-meta.

### Navigation
Sticky header on cool ground at 85% with backdrop blur and a hairline bottom border. Wordmark: an ink L5 tile beside "Lec5" in ink and "Feed" in slate, Bricolage 800. Inverted on ultramarine, the tile turns on-ultramarine with ultramarine letters.

### Avatars
Circles with Bricolage bold initials on a per-author tint (see Colors). Small in headers and threads, large on post cards and the composer.

## Do's and Don'ts

### Do:
- **Do** keep ultramarine on pressable or pressed things only, plus focus rings and the auth brand panel.
- **Do** render an active dislike as ink fill with cool-ground text.
- **Do** set every heading, post title and count in Bricolage 800 with -0.02em to -0.03em tracking.
- **Do** put feed content on white sheets with a hairline border and the Sheet shadow; reserve Lift for focus-within and showcases.
- **Do** make every feed action a full pill, 36px tall.
- **Do** show validation errors in 13px error red directly under the field they belong to.
- **Do** honor reduced motion: the reaction spring, count tick and rise-in all switch off.

### Don't:
- **Don't** use red for dislike; error red is for validation and destructive hover only.
- **Don't** fill large surfaces with ultramarine anywhere except the auth brand panel.
- **Don't** add a second accent hue; per-author avatar tints stay low-chroma and avoid hue 268.
- **Don't** use hard or colored shadows; both shadows are soft and ink-tinted.
- **Don't** set Bricolage at light or regular weight, or use it for body copy.
- **Don't** add new motion moments beyond the reaction spring, count tick, thread unfold and new-post rise-in.
