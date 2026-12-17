---
version: 1
slug: "app-src-app-app-pet-create-page-tsx"
primary_target: "app/src/app/app/pet/create/page.tsx"
related_targets: []
---

# Pet create

Mode: Operate. A poster (shelter member or independent rescuer), usually on a phone, registers one cat or dog, then moves on to its post (photos and city), which is what makes the pet visible to adopters.

- Fields, from the API: espécie (cat/dog), nome (2–20 chars), raça (depends on espécie; "Sem Raça Definida" first), porte (small/medium/large), sexo (male/female). The organization is the current one from `organization.store`, or none for a personal pet.
- After save: go to `/app/post/create?pet=<id>` (that page is not built yet).
- Frequency: shelters may register several pets in a row; rescuers occasionally.

## Direction contract

THESIS: A short, one-column form where every fixed choice is a single tap; it refuses dropdowns for two- and three-option facts and refuses a wizard for five fields.
OWN-WORLD: The Quiet Shelter: zinc tokens on bg-primary, Inter, Estopinha inputs and buttons; fixed choices as a segmented control (a tinted track at text-primary/5 with the checked segment raised to bg-primary with a hairline ring), no shadow.
STORY: The poster picks cat or dog, names the pet, keeps or changes the breed, taps size and sex, and saves; the next screen asks for photos and city.
FIRST VIEWPORT: Heading "Novo pet" with one line of secondary text; below it Espécie, Nome and Raça fit on a 390x844 screen; the form is capped at 576px and left-aligned in the app panel; the primary "Cadastrar pet" sits at the end of the form, right-aligned from sm, full width on a phone.
FORM: Single-column form with segmented choices. seed: none (pinned) "design a pet create page", with the user's answers: "Segmented buttons", "Go to Novo post", "Searchable ComboBox"; world pinned by DESIGN.md (The Quiet Shelter) and the standing rule "use Estopinha for components".
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
