---
# TODO: need review
name: Adote
description: Calm zinc chrome from the Estopinha kit; Cerulean acts, Tangerine warms, pet photos and facts lead.
colors:
  primary: "#ffffff"
  secondary: "oklch(98.5% 0 0)"
  accent: "oklch(54.8% 0.112 232.4)"
  text-primary: "oklch(14.1% 0.005 285.823)"
  text-secondary: "oklch(55.2% 0.016 285.938)"
  text-accent: "#ffffff"
  border: "color-mix(in oklab, oklch(14.1% 0.005 285.823) 10%, transparent)"
  primary-dark: "oklch(21% 0.006 285.885)"
  secondary-dark: "oklch(27.4% 0.006 286.033)"
  accent-dark: "oklch(72% 0.115 231)"
  text-primary-dark: "#ffffff"
  text-secondary-dark: "oklch(70.5% 0.015 286.067)"
  text-accent-dark: "oklch(14.1% 0.005 285.823)"
  border-dark: "color-mix(in oklab, #ffffff 10%, transparent)"
  tangerine: "oklch(72.2% 0.168 58.5)"
  tangerine-ink: "oklch(64% 0.155 53)"
  tangerine-ink-dark: "oklch(79% 0.148 61)"
  tangerine-badge-text: "oklch(54% 0.138 48)"
  alert-red: "oklch(63.7% 0.237 25.331)"
  alert-red-dark: "oklch(57.7% 0.245 27.325)"
  photo-scrim: "rgb(0 0 0 / 0.6)"
  photo-stage: "oklch(14.1% 0.005 285.823)"
typography:
  headline:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: "2rem"
  headline-desktop:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: "2rem"
  title:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: "1.5rem"
  title-desktop:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: "1.5rem"
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: "1.5rem"
  body-desktop:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: "1.5rem"
  label:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: "1.5rem"
  label-desktop:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: "1.5rem"
  meta:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: "1.25rem"
  chip-desktop:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: "1.25rem"
rounded:
  md: "6px"
  lg: "8px"
  xl: "12px"
  2xl: "16px"
  3xl: "24px"
  full: "9999px"
spacing:
  track: "4px"
  item: "8px"
  control-y: "9px"
  control-y-desktop: "5px"
  control-x: "13px"
  control-x-desktop: "11px"
  segment-y: "10px"
  segment-y-desktop: "4px"
  label-gap: "12px"
  page: "24px"
  form-gap: "32px"
  page-desktop: "40px"
components:
  button-solid:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.text-accent}"
    rounded: "{rounded.lg}"
    padding: "9px 13px"
    typography: "{typography.label}"
  button-solid-dark:
    backgroundColor: "{colors.accent-dark}"
    textColor: "{colors.text-accent-dark}"
    rounded: "{rounded.lg}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.lg}"
    padding: "9px 13px"
  button-plain:
    backgroundColor: "transparent"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.lg}"
    padding: "9px 13px"
  input:
    backgroundColor: "transparent"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.lg}"
    padding: "9px 13px"
    typography: "{typography.body}"
  choice-group:
    rounded: "{rounded.lg}"
    padding: "{spacing.track}"
  choice-segment:
    backgroundColor: "transparent"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.md}"
    padding: "10px 12px"
    height: "44px"
    typography: "{typography.label}"
  choice-segment-checked:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.md}"
  sidebar-item:
    backgroundColor: "transparent"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.lg}"
    padding: "10px 8px"
    typography: "{typography.label}"
  sidebar-count:
    backgroundColor: "color-mix(in oklab, oklch(14.1% 0.005 285.823) 5%, transparent)"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.full}"
    padding: "0 8px"
    typography: "{typography.chip-desktop}"
  menu:
    rounded: "{rounded.xl}"
    padding: "4px"
  dialog:
    backgroundColor: "{colors.secondary}"
    rounded: "{rounded.2xl}"
    padding: "32px"
  content-panel:
    backgroundColor: "{colors.primary}"
    rounded: "{rounded.lg}"
    padding: "{spacing.page-desktop}"
  post-card-photo:
    backgroundColor: "{colors.secondary}"
    rounded: "{rounded.xl}"
  city-chip:
    textColor: "{colors.text-primary}"
    rounded: "{rounded.md}"
    padding: "2px 2px 2px 8px"
    typography: "{typography.chip-desktop}"
  photo-slot:
    backgroundColor: "{colors.secondary}"
    rounded: "{rounded.xl}"
  photo-slot-empty:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.xl}"
  photo-cover-label:
    backgroundColor: "{colors.photo-scrim}"
    textColor: "#ffffff"
    rounded: "{rounded.md}"
    padding: "0 6px"
    typography: "{typography.chip-desktop}"
  photo-remove:
    backgroundColor: "{colors.photo-scrim}"
    textColor: "#ffffff"
    rounded: "{rounded.full}"
    size: "24px"
  crop-stage:
    backgroundColor: "{colors.photo-stage}"
    rounded: "{rounded.lg}"
  range-thumb:
    backgroundColor: "{colors.accent}"
    rounded: "{rounded.full}"
    size: "16px"
  status-badge-published:
    backgroundColor: "color-mix(in oklab, oklch(72.2% 0.168 58.5) 15%, transparent)"
    textColor: "{colors.tangerine-badge-text}"
    rounded: "{rounded.md}"
    padding: "2px 6px"
    typography: "{typography.chip-desktop}"
  status-badge-draft:
    backgroundColor: "color-mix(in oklab, oklch(44.2% 0.017 285.786) 10%, transparent)"
    textColor: "oklch(37% 0.013 285.805)"
    rounded: "{rounded.md}"
    padding: "2px 6px"
    typography: "{typography.chip-desktop}"
  prompt-panel:
    backgroundColor: "{colors.secondary}"
    rounded: "{rounded.lg}"
    padding: "20px"
  gallery-track:
    backgroundColor: "{colors.secondary}"
    rounded: "{rounded.xl}"
  gallery-dots:
    backgroundColor: "{colors.photo-scrim}"
    rounded: "{rounded.full}"
    padding: "6px 8px"
  gallery-arrow:
    backgroundColor: "{colors.photo-scrim}"
    textColor: "#ffffff"
    rounded: "{rounded.full}"
    size: "36px"
  gallery-thumb:
    backgroundColor: "{colors.secondary}"
    rounded: "{rounded.lg}"
  fact-track:
    rounded: "{rounded.lg}"
    padding: "{spacing.track}"
  fact-cell:
    backgroundColor: "{colors.primary}"
    rounded: "{rounded.md}"
    padding: "8px 12px"
  action-bar:
    backgroundColor: "{colors.primary}"
    padding: "12px 16px max(12px, env(safe-area-inset-bottom))"
  sent-status:
    backgroundColor: "color-mix(in oklab, oklch(14.1% 0.005 285.823) 5%, transparent)"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.lg}"
    height: "44px"
  filter-count-badge:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.text-accent}"
    rounded: "{rounded.full}"
    padding: "0 6px"
    width: "20px"
  filter-chip:
    backgroundColor: "color-mix(in oklab, oklch(14.1% 0.005 285.823) 5%, transparent)"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.md}"
    padding: "4px 4px 4px 10px"
    typography: "{typography.chip-desktop}"
  toggle-chip:
    backgroundColor: "transparent"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.lg}"
    padding: "8px 12px"
  toggle-chip-pressed:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.text-accent}"
    rounded: "{rounded.lg}"
---

# Design System: Adote

## Overview

**Creative North Star: "The Quiet Shelter"**

Adote's interface is calm, neutral chrome that steps back so the animals lead. Every surface comes from one cool zinc ramp, named by role (page, raised surface, ink, muted ink, hairline), with hairline rings in place of heavy borders and shadow kept for things that float. The chrome is the shelter's clean, quiet room; the photos and the facts about each animal carry the screen. Two brand hues sit in that room with fixed jobs: Cerulean for whatever the visitor can act on or has selected, Tangerine for rare moments of warmth.

The system is the Estopinha component kit (`@hollowsoft/estopinha` 0.4.0) on Tailwind v4. The kit's theme defines the role tokens (`primary`, `secondary`, `accent`, `text-primary`, `text-secondary`, `text-accent`, `border`) and swaps them under a `.dark` class; the app sets that class on `<html>` from `prefers-color-scheme` before first paint, so light and dark follow the device. Density is phone-first: controls and text are 16px with 44px touch targets on phones and tighten to 14px from `sm`. The kit's `accent` role is remapped to Cerulean in `app/src/app/style.css` (cerulean-600 in light, cerulean-400 in dark), so every kit solid button, pressed state, highlighted option and focus ring follows it. The kit's `orange` variants are remapped to the Tangerine ramp in the same file.

The public header and footer are Deep Cerulean bars (`cerulean-900`, the same in both modes) that frame the white feed; each carries the `.dark` class, so the tokens inside them resolve to their light-on-dark values.

**Key Characteristics:**
- Cerulean is the only action color: solid buttons, pressed chips, highlighted menu options and every focus ring. Tangerine is rare warmth: the saved heart, "Publicado", the wordmark period, text selection.
- Ink is the strongest color in the chrome: solid buttons, highlighted menu options and the kit focus ring are ink in light mode and white in dark.
- Flat surfaces separated by hairline rings and tonal washes; real shadow only on floating layers.
- Gently rounded controls (8px), 6px inner segments and chips, 12px photos and floating layers, 16px dialogs.
- Inter throughout: semibold headings and buttons, medium labels.
- Phone-first sizing that tightens at the `sm` breakpoint.

## Colors

A cool zinc ramp for every neutral, expressed as role tokens; two brand hues with fixed jobs (Cerulean acts, Tangerine warms); one functional red. Both hues are full OKLCH ramps (`cerulean-50`…`950`, `tangerine-50`…`950`) defined in `app/src/app/style.css`.

### Primary
- **Cerulean** (`accent`, `accent-dark`; `cerulean-600` light, `cerulean-400` dark): the kit's accent role. Solid button fill, the highlighted option in menus and combobox lists, a pressed toggle chip, the active-filter count badge, the crop slider thumb, the text caret, and every keyboard-focus outline in the app, kit and project-built alike. Light cerulean-600 takes white text at 4.8:1; dark cerulean-400 takes ink text at 8.2:1.
- **Cerulean Text** (`text-accent`, `text-accent-dark`): text and icons that sit on Cerulean (white in light mode, ink in dark).
- **Deep Cerulean** (`cerulean-900`, both modes): the brand frame. Fills the public header and footer, and nothing else. Its content is white (11.6:1), muted text is white at 75% (never zinc gray), the wordmark period stays `tangerine-500` (4.5:1), and the signed-out avatar is a white-10% disc with a white-40% silhouette. Because each bar carries `.dark`, the focus ring on it is light Cerulean and the locale field takes its dark style; menus anchored to the header are portaled out and keep the page theme.

### Secondary
- **Tangerine** (`tangerine-*`, and the kit `orange` variants which resolve to it): warmth, used rarely and never for an action. The saved heart on the public pet page (`tangerine-600` in light at 3.6:1 on white, `tangerine-400` in dark), the "Publicado" status badge (kit `orange`: tangerine-500 at 15% with tangerine-700 text, 4.7:1), the period of the wordmark (`tangerine-500` in both modes), and text selection (tangerine-300 at 50%, tangerine-500 at 30% in dark). Tangerine never carries white text: white on tangerine-500 is 2.6:1.

### Neutral
- **Paper** (`primary`, `primary-dark`): the page background, the desktop content panel, the filter bar on the public feed, the pinned action bar on the public pet page, the checked segment of a choice group and the cells of the facts track. White in light mode, zinc-900 in dark.
- **Shelter Gray** (`secondary`, `secondary-dark`): the raised second tone. The app shell behind the content panel on desktop, the mobile sidebar sheet, dialogs, photo placeholders and skeletons, and floating menus and option lists at 75% with a strong backdrop blur. zinc-50 in light mode, zinc-800 in dark.
- **Ink** (`text-primary`, `text-primary-dark`): primary text and the base of every translucent wash: 5% for tracks, chips, the "Pedido enviado" status, the sidebar count pill and hover, 10% for the checked segment, chips, the sent status and the count pill in dark mode and dark hover, 20% for hovered field borders and for the underline of inline links in list rows.
- **Muted Ink** (`text-secondary`, `text-secondary-dark`): secondary text, descriptions, placeholders, resting icons, poster names.
- **Hairline** (`border`, `border-dark`): Ink at 10% (white at 10% in dark). Field borders, dividers between form sections, outline buttons, and every ring around floating layers and raised segments.
- **Photo Scrim** (`photo-scrim`): black at 60%, the same in both modes, and only ever laid over a photo: the "Capa" label, the remove button (80% on hover) and the upload spinner disc on a photo slot, and on the public pet gallery the dots pill and the round arrows (80% on hover). The failed-upload overlay uses black at 50%.
- **Photo Stage** (`photo-stage`): zinc-950 in both modes, the square stage behind the crop frame, so a photo is framed against the same dark ground whatever the theme.

### Functional
- **Alert Red** (`alert-red`, `alert-red-dark`): invalid field borders and the invalid ring on a choice group, light and dark mode. Error text uses the next step (red-600 in light, red-500 in dark). Tangerine (hue 58) and Alert Red (hue 25) stay apart; Tangerine never marks an error or a warning.

### Named Rules
**The Cerulean Acts Rule.** Cerulean marks what can be done or what is chosen: actions, selection, focus. Bright Cerulean (`accent`) never fills a surface; the only Cerulean surfaces are the Deep Cerulean header and footer, which stay far darker than any action. One solid Cerulean button per view region is the primary action.

**The Tangerine Is Rare Rule.** Tangerine marks warmth and good news (saved, published, the brand mark), never an action and never a large area. If more than one or two Tangerine elements share a screen, one of them is wrong.

**The Pets Bring The Color Rule.** Between the Deep Cerulean header and footer, surfaces stay in the zinc ramp. Panels, bars, cards and dialogs never take Cerulean or Tangerine as a fill; saturated area inside the page comes from pet photography.

**The One Ramp Rule.** Every neutral resolves to zinc through a role token (`primary`, `secondary`, `text-primary`, `text-secondary`, `border`, or an Ink alpha wash). App code names the role, never a raw `zinc-*` or `gray-*` step, so dark mode follows automatically. Cerulean is always named through `accent`; Tangerine through `tangerine-*` steps with an explicit `dark:` step, or the kit `orange` variant. The one exception frames a photo: the Photo Scrim and Photo Stage stay dark in both modes because they sit on or around imagery, never on chrome.

## Typography

**Display Font:** none (no display role exists)
**Body Font:** Inter (with ui-sans-serif, system-ui, sans-serif), loaded through `next/font`

**Character:** One neutral, highly legible sans for everything, so hierarchy comes from weight and size, never from a second voice.

### Hierarchy
- **Headline** (600, 1.5rem / 2rem on phones, 1.25rem / 2rem from `sm`): page headings such as "Novo pet", and the pet's name on the public pet page.
- **Title** (600, 1.125rem / 1.5rem on phones, 1rem from `sm`): pet names on cards and dialog titles (balanced wrap), among them the adoption request and its sent state.
- **Body** (400, 1rem / 1.5rem on phones, 0.875rem / 1.5rem from `sm`): all running text and control text; descriptions use Muted Ink.
- **Label** (500, same sizes as Body): form labels and fieldset legends, choice segments, sidebar items, fact values, the poster's name, the adopter's name in a request row. Buttons and the "Pedido enviado" status use the same sizes at 600.
- **Meta** (400 or 500, 0.875rem / 1.25rem): the location and poster lines on a post card, the poster type line ("Organização", "Perfil pessoal") on the pet page, and the "quer adotar <pet> · <time>" line in a request row.
- **Chip** (500, 0.875rem / 1.25rem on phones, 0.75rem from `sm`): selected-city chips inside the city field, the feed's active-filter chips and status badges. The active-filter count badge uses 0.75rem / 1.25rem at 600 with tabular figures at every width; the sidebar count pill uses the same size at 500. Fact terms use the same sizes at 400 in Muted Ink.

### Named Rules
**The Shrink At Small Rule.** Text and control sizes are larger on phones and step down one size at the `sm` breakpoint (640px). New components follow the same pairing (`text-base/6 sm:text-sm/6`) and keep a 44px touch target on phones.

## Layout

- **Signed-in app:** Estopinha's sidebar layout. From `lg` (1024px) a fixed 256px sidebar sits on Shelter Gray and content lives in a Paper panel inset 8px from the edges (8px radius, hairline ring, faint lift, 40px padding, content capped at 1152px). Below `lg` the sidebar becomes a sheet behind a top bar and content sits directly on Paper with 24px padding.
- **Forms:** one column capped at 576px, left-aligned in the panel. A heading block closes with a Hairline divider and 24px of space; fields stack 32px apart with 12px between label and control; the action row opens with a Hairline divider and 24px above it, the primary button full width on phones and right-aligned from `sm`.
- **Public feed:** full-width header and footer around `main`; content capped at 1280px with 16px side padding (24px from `sm`, 32px from `lg`). A Paper bar under the header (12px vertical padding, 16px from `sm`), sticky only from `lg` so a phone holding many cities never pins a tall bar over the feed, holds the city field and the outline "Filtros" button, closed by an Ink-at-5% rule (10% in dark). Below `lg` the city field takes the full width and the button sits on the next row with the active species and sex chips beside it, wrapping; from `lg` it is one row: the city field (growing, capped at 576px), the button, the chips. Pieces sit 12px apart. The kit Dialog sets no z-index, so the bar drops from its z-index of 10 to `auto` while any dialog is open. Any filter change restarts the feed at its first page and scrolls to the top. Cards run one column on phones, then 2, 3 and 4 columns at 640, 1024 and 1280px, with 32px row gaps and 20px column gaps.
- **Lists (pet list, adoption requests):** content capped at 768px. A heading row with the primary action (pet list) or the total ("N pedidos", Body in Muted Ink, tabular figures) at the far end closes with a Hairline divider and 24px of space; rows are divided by the Hairline with 16px vertical padding. On phones a row stacks: the name block (name in Label, summary in Meta in Muted Ink) takes the full width, then the row's trailing piece on its own line; from `sm` the row is one line. In the pet list the trailing piece is the status badge with the publish toggle pushed to the far end and both lines truncate; in the request list it is the phone, and only the name truncates. Lists load 20 a page, newest first where time matters, with three skeleton rows (two Shelter Gray bars) while loading. "Carregar mais" (outline) sits below a Hairline divider with 24px above it. An empty list or a failed first load replaces the rows with 64px of vertical space around one Body line in Muted Ink; the failure adds an outline "Tentar de novo" 16px below.
- **Card grid (Salvos):** the heading alone, closed by a Hairline divider, then post cards 24px below in the feed's card grammar: one column on phones, 2 from `sm`, 4 from `xl` (1280px), 32px row gaps and 20px column gaps. 12 a page, "Carregar mais" 32px below behind a Hairline divider. The empty state adds an outline "Ver pets para adoção" to the public feed under its Body line.
- **Dashboard (`/app/home`):** each section opens with a SubHead row; the requests section puts a "Ver todos" kit TextLink at 14px (0.875rem / 1.5rem) at the far end, baseline-aligned, only when there are requests. Phones are shown in national format, "(11) 98765-4321", everywhere in the signed-in app.
- **Detail (pet detail):** one column capped at 576px: heading and status badge closed by a Hairline divider, the kit's description list, then the post section with a read-only photo strip on the same grid as the photo slots (3 columns, 5 from `sm`) and its actions in a wrapping row 24px below.
- **Public pet page (`/post/:id`):** content capped at 1280px with the feed's side padding (16px, 24px from `sm`, 32px from `lg`) and 16px top padding (24px, 32px). A back link to the feed, then 12px down the 4:3 gallery. On phones one column: 20px under the gallery the name and subtitle, the facts track 20px below, the poster row 20px below, and once a request is sent a Body line 20px below naming who will call and the phone in 500 Ink. The adoption action pair lives in a bar pinned to the bottom of the screen (see Adoption Action); the page keeps 16px of bottom padding. From `lg` a 12-column grid with 48px gutters: the gallery takes 7 columns and the rest sits in a 5-column side column, sticky 32px from the top, with the action pair 32px under the poster row behind a Hairline rule and 24px of space; the pinned bar is gone and the bottom padding is 96px. The loading skeleton and the not-available state keep the same frame.
- **Control rhythm:** bordered controls use 1px-compensated padding (9px by 13px on phones, 5px by 11px from `sm`) so bordered and borderless controls share a height.

## Elevation & Depth

The system is flat, with depth carried by tonal steps (Paper over Shelter Gray) and hairline rings. Estopinha adds a faint lift in light mode to a few in-flow kit pieces: the desktop content panel, solid buttons and text fields. Real shadow appears only on layers that float above the page: menus, option lists, dialogs, the mobile sidebar sheet and the privacy notice. Dark mode drops shadows and relies on the Hairline ring. The pet page's pinned action bar is fixed but not floating: Paper with a Hairline top rule and no shadow.

### Shadow Vocabulary
- **Panel lift** (`box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05)` plus a 1px Ink-at-5% ring): the desktop content panel and the mobile sidebar sheet.
- **Control lift** (`box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)`): behind solid buttons (with an inset 1px white-at-15% top highlight) and text fields, light mode only.
- **Floating layer** (`box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)` plus a 1px Hairline ring): menus, combobox and city options, dialogs, the privacy notice. A photo tile being dragged takes the same shadow without the ring, since it floats while it moves.

### Named Rules
**The Flat Until It Floats Rule.** Only something that floats above the page gets a real shadow. In-flow surfaces carry at most the kit's own faint lift; components built in this project add no shadow and show state with tone and hairline instead.

**The Hairline Rule.** Separation uses the Hairline token or Ink at 5%, as rings, dividers and borders, never a solid gray line.

## Shapes

Gently rounded throughout. Controls, choice-group tracks, sidebar items, option rows and the content panel use 8px corners; segments inside a track, city and filter chips, status badges and small buttons use 6px, so an inner shape always nests 2px tighter than its 8px container. Pet photos, photo slots, the gallery, floating menus and option lists use 12px. The crop stage, the prompt panel, gallery thumbnails and the facts track use 8px; fact cells inside the track use 6px. Dialogs use 16px from `sm` and 24px top corners as a bottom sheet on phones. Avatars of people, the round controls laid on a photo (remove, spinner disc, gallery arrows), the gallery dots pill, the active-filter count badge, the sidebar count pill and the slider thumb are full circles; organization avatars are square. Pet photos are 4:3 with an inset ring so white photos keep an edge: Ink at 5% (10% in dark) where a photo is shown, the Hairline on the editor's photo slots.

## Components

Calm and precise: every component is quiet at rest and answers with a soft Ink wash on hover and a crisp 2px outline on keyboard focus.

**Focus is Cerulean everywhere.** Estopinha 0.4.0 controls and the components built in this project both draw focus in `accent`. The geometry is settled (2px outline, 2px offset; a 2px inset ring inside fields).

### Buttons
- **Shape:** gently rounded (8px), 600 weight, Body sizes, 9px by 13px padding (5px by 11px from `sm`), 44px touch target on phones.
- **Solid (default):** Cerulean fill with Cerulean Text, a border 10% darker than the fill, control lift and an inset top highlight; hover lays Cerulean Text at 10% over it. In dark mode it becomes a light Cerulean button with ink text.
- **Outline:** transparent with a Hairline border (Ink 15% in dark); hover adds an Ink-at-2.5% wash (5% in dark).
- **Plain:** no border; hover adds an Ink-at-5% wash (10% in dark).
- **Disabled:** 50% opacity, shadows removed.
- **Icons:** 20px on phones, 16px from `sm`, in Muted Ink that darkens to Ink on hover.
- **Publish toggle:** plain in a pet list row, outline on pet detail. It reads "Publicar" or "Despublicar", switches to "Publicando…" or "Despublicando…" and disables while the request runs, and a failure shows red-600 text (red-500 in dark) inline beside it. A pet with no post gets a "Publicar" link to the editor instead.
- **Save toggle:** outline, on the public pet page, the first half of the adoption action pair. A heart outline and "Salvar"; once saved a solid heart in Tangerine (tangerine-600, tangerine-400 in dark) and "Salvo", exposed as `aria-pressed`. Disabled while the user loads. A signed-out visitor gets the same button as a link to sign in that returns to the pet. A failure shows red-600 Meta text (red-500 in dark) right-aligned under it.

### Photo Slots (signature)
The post editor's photos: a fixed row of slots the poster fills, frames and reorders in place.
- **Grid:** always shows the slot count (5): filled tiles first, then empty slots. 3 columns with 8px gaps on phones, 5 columns with 12px gaps from `sm`.
- **Tile:** 4:3, 12px corners, Shelter Gray under the photo, an inset Hairline ring. The whole tile is the drag handle (grab cursor; a mouse drag starts after 4px, touch after a 200ms press, keyboard with space and the arrows, every move announced).
- **Empty slot:** a 4:3 Shelter Gray tile with the inset Hairline ring and a 20px plus in Muted Ink; hover washes it Ink at 5% and darkens the icon to Ink over 150ms. While there are no photos, the first empty slot reads "Capa" under the plus.
- **Cover label:** "Capa" on the first tile, 6px in from the top-left corner: Photo Scrim fill, white 0.75rem / 1.25rem text at 500, 6px radius, 6px side padding.
- **Remove:** a 24px Photo Scrim circle 6px in from the top-right corner with a 16px white X, black at 80% on hover, its touch target extended to 44px by the kit.
- **Uploading:** the photo drops to 50% opacity and a 20px white spinner (a 30% track under a solid arc) turns on a Photo Scrim disc at the centre, only when motion is allowed.
- **Failed:** the photo at 50% under a black-50% overlay that is itself the retry button: a 16px white retry arrow over "Tentar de novo" in white 0.75rem at 500.
- **Dragging:** the lifted tile rises above its neighbours with the floating-layer shadow.
- **Invalid:** a 1px Alert Red outline offset 4px around the whole grid (Alert Red Dark in dark mode), with the error text below.
- **Focus:** 2px Cerulean outline, offset 2px, on tiles, empty slots, remove and retry.

### Pet Gallery
The public pet page's photos: one 4:3 photo at a time, swiped natively.
- **Track:** a horizontal scroll-snap carousel, one photo per slide, 12px corners on Shelter Gray, scrollbar hidden, an inset Ink-at-5% ring (10% in dark) over it. Touch, trackpad and arrow keys scroll it; with more than one photo the track is focusable with a 2px Cerulean outline offset 2px.
- **Dots (phones only):** a Photo Scrim pill 12px above the bottom edge, 8px by 6px padding, 6px dots 6px apart: white for the current photo, white at 45% for the rest, a 150ms color change. Decorative; the slides carry their own "n de N" labels.
- **Arrows (from `sm`):** 36px Photo Scrim circles 12px in from each side, a 20px white chevron, black at 80% on hover; each hides at its end of the row.
- **Thumbnails (from `sm`):** 5 columns with 12px gaps, 12px under the photo; 4:3, 8px corners, Shelter Gray. The current one is selected by tone: full opacity with a 1px inset Ink ring. The rest sit at 70% opacity with the inset Ink-at-5% ring (10% in dark) and return to full on hover, over 150ms.
- **One photo:** no dots, arrows or thumbnails.

### Adoption Action
The public pet page's one call to action: an outline "Salvar" (the save toggle, at its own width) beside a solid "Quero adotar" that fills the rest of the row, 12px apart, top-aligned so the save error can hang under its button.
- **Pinned bar (below `lg`):** fixed to the bottom edge, Paper with a Hairline top rule and no shadow, 12px above the pair and at least 12px below it (more when the safe-area inset is larger), 16px side padding (24px from `sm`). It hides (stays mounted, invisible) while its dialog is open, so the bottom sheet has the edge and focus can return to the button.
- **Inline (from `lg`):** the same pair at the foot of the sticky side column, under a Hairline rule with 24px above it.
- **Sent:** "Quero adotar" becomes a "Pedido enviado" status in its place: Ink-at-5% fill (10% in dark), 8px radius, 44px tall (36px from `sm`), centred 600 Ink text in Body sizes after a 20px (16px from `sm`) check. Not a button; Salvar stays.
- **Dialog:** the kit Dialog (a bottom sheet on phones). Title "Quer adotar a/o …?" with the pet's name, a description naming who receives the request and that no account is needed, then the kit form group (name, then a masked phone field, prefilled for a signed-in visitor), and a plain "Cancelar" beside a solid "Enviar pedido" that reads "Enviando…" while both are disabled. Field errors use the kit error line; a request failure is a red-600 Body line (red-500 in dark) 24px under the fields, announced as an alert. On touch devices the dialog opens with focus on its panel, so no keyboard rises until a field is tapped; elsewhere the name field takes focus.
- **Dialog, sent:** announced as a status, the title "Pedido enviado", a description naming who will call or message and the phone in 500 Ink, and a solid "Fechar" that takes focus.

### Feed Filter
The public feed's bar keeps the city search live; species and sex live behind one "Filtros" button.
- **City field:** the multi-select city field (up to 10 cities, chips inside the field); each pick or removal applies at once.
- **Filtros button:** the kit outline button with a leading adjustments icon. While a species or sex filter is active it carries a count badge after the label: a Cerulean pill with Cerulean Text, at least 20px wide with 6px side padding, 0.75rem / 1.25rem at 600 in tabular figures, read to screen readers as "n ativo(s)". Cities are not counted.
- **Active chips:** the active species and sex, as filter chips in a wrapping row 8px apart beside the button. Removing one applies at once.
- **Dialog:** the kit Dialog (a bottom sheet on phones) titled "Filtros", two fieldsets 32px apart, "Espécie" and "Sexo", each a Label-type legend with its row of toggle chips 12px below. The dialog edits a draft copied from the feed when it opens: a plain "Limpar" (disabled while the draft is empty) clears the draft, a solid "Ver pets" applies it, and closing any other way discards it.

### Crop Dialog
- **Frame:** the kit dialog titled "Ajustar foto". A square Photo Stage with 8px corners holds the whole photo, with a 4:3 crop frame over it and no grid; drag to frame, pinch or the slider to zoom from 1x to 4x.
- **Zoom slider:** a 44px-tall hit area with a 4px Ink-at-10% track, fully rounded, and a 16px Cerulean thumb (light Cerulean in dark mode). Keyboard focus draws the 2px Cerulean outline, offset 2px, on the thumb.
- **Below:** one Body hint in Muted Ink, a red error line if the crop fails, then a plain "Cancelar" and a solid "Usar foto" that reads "Preparando…" while both are disabled.
- **Round:** for avatars the frame is a 1:1 circle and the photo is saved at most 512px wide.

### Avatar Picker
- **Layout:** an 80px round avatar (the kit's initials when there is no photo) beside an outline button, "Adicionar foto" or "Trocar foto", 16px apart. A pick opens the round Crop Dialog.
- **Uploading:** the avatar at 50% with the photo-slot spinner on a Photo Scrim disc. **Failed:** the avatar at 50% under a black-50% circle that is the retry button, with a 20px white retry arrow.

### Choice Group (signature)
A segmented control for fixed choices of two or three options (species, size, sex), so each fact is one tap.
- **Track:** Ink at 5%, 8px radius, 4px inner padding, segments in equal columns with 4px gaps.
- **Segment:** 6px radius, Label type, Ink at 70% at rest (raised from Muted Ink for contrast), Ink on hover, a 150ms color transition. 44px tall on phones (10px vertical padding), 32px from `sm` (4px).
- **Checked:** reads as raised without shadow. Paper fill with a Hairline ring in light mode; Ink at 10% with the Hairline ring in dark mode; text goes to full Ink.
- **Invalid:** a 1px Alert Red ring around the track (Alert Red Dark in dark mode), with the error text below.
- **Focus:** 2px Cerulean outline, offset 2px.
- **Facts track:** the same track carrying read-only facts (Sexo, Porte, Raça) in three equal cells, 4px apart. Every cell is raised like a checked segment: Paper (Ink at 10% in dark) with a Hairline ring, 6px corners, 12px by 8px padding; the term in Chip sizes at 400 in Muted Ink over the value in Label in Ink, which wraps rather than truncates.

### Chips
- **City chip:** lives inside the city field. Ink-at-5% fill (10% in dark), 6px radius, Chip type in Ink, with a 24px (20px from `sm`) remove button that washes Ink at 5% on hover.
- **Filter chip:** an active species or sex filter in the feed's bar; the city chip's look outside a field. Ink-at-5% fill (10% in dark), 6px radius, Chip type at 500 in Ink, 10px left padding and 4px elsewhere (2px vertical from `sm`), with a 24px (20px from `sm`) remove button: 4px radius, a 16px (14px from `sm`) X in Muted Ink that turns Ink over an Ink-at-5% wash (10% in dark) on hover, its touch target extended by the kit, 2px Cerulean outline.- **Toggle chip:** one optional choice from two (Gatos or Cachorros, Machos or Fêmeas), in a row 8px apart; tapping the pressed chip clears it. 8px radius, a Hairline inset ring, 500 text in Ink at 70%, 8px by 12px padding (6px vertical from `sm`); hover washes Ink at 5% and darkens the text to Ink over 150ms. Pressed (`aria-pressed`) inverts to a Cerulean fill and ring with Cerulean Text. 2px Cerulean outline offset 2px.
- **Status badge:** the kit badge, 6px radius, 6px by 2px padding, Chip type. "Publicado" uses the kit `orange`, which resolves to Tangerine: tangerine-500 at 15% with tangerine-700 text (tangerine-500 at 10% with tangerine-400 text in dark). "Rascunho" (a post that is not published) and "Sem fotos" (no post yet) use `zinc`: zinc-600 at 10% with zinc-700 text (white at 5% with zinc-400 in dark).

### Cards / Containers
- **Post card:** the whole card is one link, framed by a 1px Hairline border with 12px corners that clip the photo. A 4:3 photo flush to the top and sides on a Shelter Gray placeholder; hover dims the photo to 95% brightness. Below, in 12px padding: the pet name in Title, breed, size and sex in Body, the city in Meta at 500, the poster in Meta in Muted Ink. No shadow. Focus is a 2px outline offset 4px around the card.
- **Skeleton:** the same 4:3 Shelter Gray block and two short bars, pulsing only when motion is allowed.
- **Content panel:** Paper, 8px radius, panel lift, 40px padding on desktop; flat on phones.
- **Dialog:** Shelter Gray, 16px radius from `sm` (bottom sheet with 24px top corners on phones), 32px padding, floating-layer shadow, backdrop zinc-950 at 25% (50% in dark).
- **Danger section:** the last block of a settings page, 64px below the form: a Hairline rule, a SubHead, one Body line in Muted Ink saying what is lost, and an outline button. The kit Alert confirms it, listing what gets deleted, with a plain "Cancelar" and a solid action that names the result ("Excluir conta").
- **Request row:** one adoption request in the request list. The adopter's name in Label (truncating) over a Meta line in Muted Ink: "quer adotar" and the pet's name as a link to its detail, then " · " and when it arrived as a `<time>`. The phone sits at the far end from `sm`, on its own line under the text on phones: a `tel:` link in national format, Label sizes in Ink, tabular figures, no wrap, its hit area grown to 44px on phones by 10px of vertical padding taken back with negative margin. Both links are 500 Ink underlined at Ink 20% (offset 2px), the underline turning full Ink on hover, with the 2px Cerulean outline offset 2px; this is quieter than the kit TextLink (50% underline), which stays for standalone links such as "Ver todos".
- **Relative time:** when something happened, in pt-BR: "agora" under a minute, then "há N minutos", "há N horas", "ontem", "anteontem", "há N dias", and past 30 days the short date ("12 de nov.").
- **Poster row:** who posted the pet, on the public pet page: a 40px kit avatar (square for an organization, round for a person) 12px from the poster's name in Label (truncating) over "Organização" or "Perfil pessoal" in Meta in Muted Ink. No border, not a link.
- **Prompt panel:** an in-flow next-step prompt, shown on pet detail right after a pet is created. Shelter Gray, 8px radius, Hairline ring, 20px padding, no shadow, announced as a status. A semibold line at Body size, one Body line in Muted Ink, then a solid primary action and a plain "Agora não", stacked on phones and in a row from `sm`.

### Inputs / Fields
- **Style:** transparent fill (Ink at 5% in dark), Hairline border, 8px radius, Body text, Muted Ink placeholder, control lift in light mode.
- **Hover:** border darkens to Ink at 20%.
- **Focus:** a 2px ring drawn inside the field (Cerulean, in kit fields and the city field alike).
- **Invalid:** Alert Red border (Alert Red Dark in dark mode) and error text in red-600 (red-500 in dark) below.
- **Disabled:** 50% opacity with an Ink-at-5% fill.
- **City field:** a multi-select search field with a leading 20px (16px from `sm`) search icon, chips wrapping inside it, at least 44px tall on phones (36px from `sm`). Invalid takes the Alert Red border like any field. In the public feed's bar it is the large size, the page's main search: at least 48px tall on phones and 44px from `sm`, and it keeps its phone sizes from `sm` (Body text, a 20px icon, Chip type at 0.875rem with 24px remove buttons, 16px option rows); the "Filtros" button beside it takes the same height.
- **City field, single city** (`max` 1, the post editor): a new pick replaces the current city. The chip truncates with an ellipsis (full name in its tooltip) and leaves room on the same line for a 64px input whose placeholder reads "Trocar".

### Navigation
- **Sidebar item:** 8px radius, Label type at 500, Muted Ink icons (24px on phones, 20px from `sm`). Hover and active add an Ink-at-5% wash and darken the icon to Ink. The current item gets a 2px Ink bar on its left edge that glides between items; it is set from the route, so an item stays current on its sub-pages.
- **Sidebar items:** one per real job, nothing that leads nowhere: Início (`/app/home`), Pets (`/app/pet`), Pedidos de adoção (`/app/adopter`), Salvos (`/app/fav`), and Organização (`/app/organization`) only while acting as an organization. Icons are Heroicons 20 solid: home, squares 2x2, inbox, heart, building office.
- **Sidebar count pill:** the total of adoption requests in the current scope (the user's own, or the organization's), at the far end of Pedidos de adoção. Ink-at-5% fill (10% in dark), full round, 8px side padding, 0.75rem / 1.25rem at 500, an Ink numeral in tabular figures, hidden at 0, read as "N pedidos". It is a total, not an unread count, and stays neutral: never Cerulean, never Tangerine.
- **Top bar (below `lg`):** the menu toggle and the user avatar menu.
- **Back link (public pages):** a 16px chevron and the destination ("Pets para adoção") in Body sizes, Muted Ink darkening to Ink on hover over 150ms, 6px radius, 2px Cerulean outline offset 2px.
- **Organization switcher:** the first sidebar item, showing who the user is acting as: "Pessoal" with the user's round avatar, or the organization's name with a square avatar (round is a person, square is a team). Its menu lists "Pessoal", then each organization, with a trailing 16px check on the current one, then a divider and "Nova organização…". On phones a pick closes the drawer.
- **Account (`/app/user`):** "Conta" in the sidebar footer and the top bar opens it; both avatars show the user's photo.
- **Create dialog:** the kit Dialog with one field: title, one Body line in Muted Ink, the field with its description, then a plain "Cancelar" and a solid action that names the result ("Criar organização").
- **Menus and option lists:** Shelter Gray at 75% with a strong backdrop blur, 12px radius, floating-layer shadow, Hairline ring, 4px inner padding. In kit menus and the combobox the highlighted option inverts to a Cerulean fill with Cerulean Text; in the city field it takes an Ink-at-5% wash (10% in dark) and a check marks each chosen city.

## Do's and Don'ts

### Do:
- **Do** build new screens from Estopinha components first; create a missing component in this project from the same role tokens.
- **Do** name neutrals by role (`primary`, `secondary`, `text-primary`, `text-secondary`, `border`, Ink alpha washes) so dark mode follows the `.dark` class.
- **Do** pair sizes as phone-large, `sm`-smaller (`text-base/6 sm:text-sm/6`) and keep 44px touch targets on phones.
- **Do** separate surfaces with the Hairline token or Ink at 5%.
- **Do** show selection with tone and a hairline ring, as the choice group does, rather than with color or shadow.
- **Do** give every interactive element a 2px keyboard-focus outline offset 2px.
- **Do** mark the current place with a 2px Ink bar that glides between positions, as the sidebar does, and drop the glide under reduced motion.
- **Do** keep controls laid on a photo on the Photo Scrim with white content, and give every shown photo the inset Ink-at-5% ring (10% in dark).
- **Do** give the sidebar one item per real job and mark totals with the neutral Ink-5% count pill, never Cerulean or Tangerine.
- **Do** show phones in national format as `tel:` links and times as relative pt-BR phrases inside a `<time>` element.

### Don't:
- **Don't** use any hue in chrome beyond Cerulean and Tangerine in their named jobs, and never either as a surface fill except the Deep Cerulean header and footer.
- **Don't** put white text on Tangerine, or use Tangerine for an action, a warning or an error.
- **Don't** use raw `zinc-*` or `gray-*` classes in app code; the Photo Stage is the one exception.
- **Don't** add shadows to project-built components that sit in the page flow; the kit's own faint lifts are the only in-flow shadow.
- **Don't** add a third brand hue inside a component change; that decision belongs to new-work.
