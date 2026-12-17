---
version: 1
slug: "app-src-app-page-tsx"
primary_target: "app/src/app/page.tsx"
related_targets: []
---

# Home: pets by city

Mode: Operate. Adopters on a phone browse published pets, narrowed by city, and open one pet's page (`/post/[id]`), where the adoption request lives.

- Arrival: recent pets from all cities; choosing cities narrows the list. Kind (Gatos/Cachorros) and sex (Machos/Fêmeas) narrow it further as toggle chips beside the city field (under it below `lg`); each pair is one optional choice (2026-11-22).
- Content per card: first photo, name, breed · size · sex, city/state, poster name. No age or description exists in the API.
- Open: API sorts posts oldest first (`create: 1`); "recent" depends on that being fixed.

## Direction contract

THESIS: A plain, fast card feed where the pet's photo leads; it refuses curated shelves, featured slots, and grouping, so every pet gets equal space in posting order.
OWN-WORLD: The Quiet Shelter: zinc on white, Inter, hairline rings, 12px-rounded 4:3 photos as the only color on the page; the city field is the one control, with chips living inside it.
STORY: The visitor sees pets immediately, understands they can narrow by city, adds one or more cities, and taps a pet to see it and ask to adopt.
FIRST VIEWPORT: Existing header; under it a sticky full-width bar holding the city field (max 576px, left-aligned in a 1280px container); then one column of full-width cards on a phone, 2/3/4 columns at 640/1024/1280px. The first card's photo is visible on a 390x844 screen without scrolling.
FORM: Single-column card list with infinite scroll, chips inside the input. seed: none (pinned) "i was thinking in a card list with infinite scroll, for mobile the card stay in a single column for desktop we center the layout and show 2 to 4 cards, about the input i was thiking in leave the selected cities inside the input"; world pinned by the user's standing style rule "use Estopinha for components" and the existing DESIGN.md (The Quiet Shelter).
CRITIQUE REFERENCE: the user-approved static preview `.impeccable/mocks/preview/home.html` ("build it" after viewing it), not a comp.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
