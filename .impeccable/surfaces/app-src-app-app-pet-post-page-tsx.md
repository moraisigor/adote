---
version: 1
slug: "app-src-app-app-pet-post-page-tsx"
primary_target: "app/src/app/app/pet/post/page.tsx"
related_targets: ["app/src/app/app/pet/page.tsx","app/src/app/app/pet/detail/page.tsx"]
---

# Post editor, pet list, pet detail

Mode: Operate. A poster on a phone turns a registered pet into a post (photos, city) and controls whether adopters see it.

- Post: 1 to 5 photos (WebP up to 2MB, uploaded straight to storage via a signed URL), one city, publish true or false. One post per pet, stored on the pet (`pet.post`); post routes are keyed by the pet id.
- Flow: Novo pet → pet detail with a "publish now?" prompt → post editor → back to pet detail. Pet list and pet detail each offer Publicar / Despublicar.
- The editor is `/app/pet/post?id=<pet>` and reads everything from `GET /pet/:id`; `PUT /post/:id` creates or replaces the post.

## Direction contract

THESIS: The photos are the post, so the editor is five photo slots first and one city field second; it refuses a generic file input and a separate gallery step.
OWN-WORLD: The Quiet Shelter: zinc tokens, Inter, Estopinha controls. Photo slots are 4:3 tiles with 12px corners like PostCard; an empty slot is a hairline-ringed `bg-secondary` tile with a plus icon; the first slot carries a small "Capa" label. Cropping happens in an Estopinha Dialog on a dark stage.
STORY: The poster taps an empty slot, picks a photo, frames it at 4:3, sees it upload in place, drags tiles to set the cover, picks the city, and publishes or saves a draft.
FIRST VIEWPORT: Heading "Publicar <nome>" with one line of secondary text; below it the slot grid (3 columns on a phone, 5 from sm), capped at 576px; the city field follows; "Publicar" is the primary action at the end, full width on a phone, with "Salvar rascunho" beside it.
FORM: Single-column editor with a sortable slot grid and a crop dialog. seed: none (pinned) "i think we can show 5 empty placeholder, when the user click he can select a image and also can crop (lets use a library for this), also i think the user can reorder the images", with the user's answers: "react-easy-crop + dnd-kit", "WebP in browser + fallback", "Ask, then post screen"; world pinned by DESIGN.md (The Quiet Shelter).
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
