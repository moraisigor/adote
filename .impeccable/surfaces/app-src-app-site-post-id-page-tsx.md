---
version: 1
slug: "app-src-app-site-post-id-page-tsx"
primary_target: "app/src/app/(site)/post/[id]/page.tsx"
related_targets: []
---

# Pet page: meet the pet, then "Quero adotar" (`/post/[id]`)

Mode: Operate. An adopter, usually on a phone and arriving from the public feed, looks at one public pet and asks to adopt it.

- Job: decide on the pet from its photos and facts, then send an adoption request (name + phone, no account). The poster calls back; their contact stays private (confirmed 2026-11-25).
- Content: 1 to 5 photos (cover first), name, kind, sex, size, breed, city/UF, poster (organization: square avatar; person: round). No age or description exists; none is added (confirmed).
- Save: a "Salvar" toggle beside "Quero adotar"; signed-out visitors go to `/sign` and come back to the pet. Saved state comes from `fav` ids on `/user/current` (API change approved 2026-11-25).
- Request (changed 2026-11-25 at the user's request): a "Quero adotar" button opens the kit dialog (a bottom sheet on phones) with name and phone; the step rail was removed. On phones the button and Salvar sit in a pinned bottom bar; from lg they sit inline in the side column.
- States: loading skeleton, pet not available (404: adopted, made private or removed), request sending, sent (the dialog confirms who calls and on which number; the action becomes a "Pedido enviado" status and the page repeats who will call), 400 (pet no longer public), 429 (too many requests), other errors, save pending and failed.
- Out of scope: other pets rail, sharing, poster contact links.

## Direction contract

THESIS: The page is the pet, with one way to ask for it: "Quero adotar" is always one tap away and opens a short request, so the page refuses the marketplace detail page with a sidebar contact card and the long inline form.
OWN-WORLD: The Quiet Shelter: white Paper, zinc ink, Inter, hairline rings; 12px-rounded 4:3 photos are the only color. Facts sit in a choice-group style track of raised Paper cells; the action pair is an outline "Salvar" and a solid ink "Quero adotar".
STORY: The visitor sees the pet's photos and facts and who posted it, taps "Quero adotar", leaves a name and phone without an account, and sees who will call and on which number.
FIRST VIEWPORT: Phone 390x844: public header; back link; 4:3 photo carousel 16px inset with dots; name (headline) and "Kind em City, UF" (Muted Ink); three-cell facts track; poster row; a pinned bottom bar (Paper, hairline top) with "Salvar" and a full-width "Quero adotar". From lg: gallery left (7 of 12 columns, thumbnails below), and the name, facts, poster and the action pair, under a hairline, in a sticky right column.
FORM: Meet the pet, then ask in a dialog: user-directed change on 2026-11-25 to the locked structure (position 5 of 7, seed:9acb133242d72211), "use a button like 'Quero Adotar', when button is clicked show a dialog to user add the name and the phone number". Signature move: the always-reachable action bar that becomes a "Pedido enviado" status once the request is sent, hidden while its dialog holds the bottom edge.
CRITIQUE REFERENCE: none current; the picked sketch `.impeccable/mocks/decision/guided.html` still sets the first viewport down to the poster row.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
