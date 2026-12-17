---
version: 1
slug: "app-src-app-site-page-tsx"
primary_target: "app/src/app/(site)/page.tsx"
related_targets: []
---

# Home: pets by city

Mode: Operate. Adopters on a phone browse published pets, narrowed by city, species and sex, and open one pet's page (`/post/[id]`), where the adoption request lives.

- Arrival: recent pets from all cities.
- Filters (changed 2026-11-25 at the user's request, then corrected the same day: "the input search by location must stay on home"): the city field stays in the sticky bar and applies at once (up to 10 cities, chips inside the field); Gatos/Cachorros and Machos/Fêmeas live behind a "Filtros" button that opens the kit dialog (bottom sheet on phones). The dialog edits a draft; "Ver pets" applies it, "Limpar" clears it, closing discards it. The button shows a count of active species/sex filters, and those show as removable chips; removing one applies at once. On phones the city field takes the full width and the button with its chips sits on the row below; from lg everything is one row.
- Content per card: first photo, name, breed · size · sex, city/state, poster name. No age or description exists in the API.
- Open: API sorts posts oldest first (`create: 1`); "recent" depends on that being fixed.

## Direction contract

THESIS: A plain, fast card feed where the pet's photo leads; it refuses curated shelves, featured slots, and grouping, so every pet gets equal space in posting order, and the filters stay one tap away without taking the feed's first screen.
OWN-WORLD: The Quiet Shelter: zinc on white, Inter, hairline rings, 12px-rounded 4:3 photos as the only color on the page; the controls are an outline "Filtros" button with an ink count badge and Ink-5% chips for what is active.
STORY: The visitor sees pets immediately, types a city in the bar to narrow them, opens "Filtros" for species or sex and taps "Ver pets", sees those as chips they can remove, and taps a pet to see it and ask to adopt.
FIRST VIEWPORT: Existing header; under it a full-width bar in a 1280px container, sticky only from lg (on phones it scrolls away, so a field holding many cities never covers the feed): the city field (full width on phones, max 576px from lg), then the "Filtros" button and any species/sex chips (on the next row on phones, beside the field from lg); then one column of full-width cards on a phone, 2/3/4 columns at 640/1024/1280px. The first card's photo is visible on a 390x844 screen without scrolling.
FORM: Single-column card list with infinite scroll, city field in the bar, species and sex in a dialog behind one button. seed: none (pinned) "i want to move the filter on the home, add a button when click on the button we show all filters" and "the input search by location must stay on home" (2026-11-25); world pinned by the user's standing style rule "use Estopinha for components" and the existing DESIGN.md (The Quiet Shelter).
CRITIQUE REFERENCE: none current; the earlier preview `.impeccable/mocks/preview/home.html` still sets the card grid.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
