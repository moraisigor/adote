---
version: 1
slug: "app-src-app-app-side-bar-menu-tsx"
primary_target: "app/src/app/app/side.bar.menu.tsx"
related_targets: ["app/src/app/app/adopter/page.tsx","app/src/app/app/fav/page.tsx","app/src/app/app/home/page.tsx"]
---

# Logged area: side menu, requests and saved pets

Mode: Operate. Posters (people and organizations) and adopters who signed in move between their pets, the adoption requests they received, and the pets they saved.

- Menu (built 2026-11-25 at the user's request, "implement the side menu"): the organization switcher on top (unchanged); Início (`/app/home`), Pets (`/app/pet`), Pedidos de adoção (`/app/adopter`, with the total count of requests in the current scope), Salvos (`/app/fav`), and Organização (`/app/organization`) only while acting as an organization; the account menu at the bottom (unchanged). The current page is marked with the kit's ink bar. Removed: the leftover "Paciente" and "Consulta" links.
- Pedidos de adoção: every request for the user, or for the organization they act as, newest first, 20 a page with "Carregar mais": adopter name, "quer adotar <pet>" linking to the pet, when it arrived ("há 4 horas"), and the phone as a `tel:` link. The heading shows the total.
- Dashboard (`/app/home`): a "Ver todos" link beside the requests heading, at the heading's size, shown only when there are requests; the dashboard's phones are formatted like the requests page.
- Salvos: the user's saved pets that are still public, in the feed's card grid, 12 a page. Saved pets belong to the person, not to an organization.
- API (approved): `GET /adopter/count` (`{ count }`, same scope as the list), `create` on each request, and `GET /adopter` newest by `create` (indexed per scope).
- The count is the total, not "new": the API has no read state.

## Direction contract

THESIS: The menu is the map of the poster's work, one item per real job (their pets, the requests they must answer, the pets they saved) and nothing that leads nowhere; it refuses placeholder sections and decorative dashboards.
OWN-WORLD: The Quiet Shelter's app shell: Shelter Gray sidebar, Paper content panel, Inter, kit sidebar items with Muted Ink icons, the 2px ink bar on the current item, and a quiet Ink-5% count pill; lists are hairline-divided rows on Paper.
STORY: The poster opens the app, sees where requests wait and how many, opens Pedidos de adoção, reads who wants which pet and since when, and taps the phone to call; they can switch to the organization and see its requests the same way.
FIRST VIEWPORT: Desktop 1440x900: the 256px sidebar with the switcher, five items (the count beside Pedidos de adoção) and the account at the foot; the Paper panel with the page heading and its first rows. Phone 390x844: the top bar with the menu toggle and avatar; the drawer holds the same menu.
FORM: Kit sidebar navigation with real routes and a count badge, list pages in the pet list's row grammar. seed: none (pinned) "implement the side menu" with the items the user chose (Início, Pets, Pedidos de adoção, Salvos, Organização) and the total count badge; world pinned by the user's standing style rule "use Estopinha for components" and the existing DESIGN.md (The Quiet Shelter).
CRITIQUE REFERENCE: none; the existing pet list page (`/app/pet`) sets the row grammar.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
