<!-- TODO: need review -->

# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two sides with equal weight:

- **Adopters**: people in Brazil looking for a cat or dog to adopt near them. They browse on their phone, filter by city, save favorites, and send an adoption request for a specific pet.
- **Posters**: shelters and NGOs posting as an organization (team roles: member, manager), and independent rescuers or tutors posting on their own. They register pets, publish adoption posts, and review the requests adopters send.

## Product Purpose

Adote connects adoptable cats and dogs with people nearby. Success is a pet going from a published post to a confirmed adopter, with the poster able to see and act on every request that pet received.

## Positioning

Local search by city: adoptable pets from many shelters and rescuers, searchable across one or more cities in one place. Instagram, OLX, and single-shelter sites cannot offer that cross-poster, location-first view.

## Operating Context

- Phone first: adopters and rescuers mostly use mobile browsers; desktop is secondary.
- Brazilian Portuguese (pt-BR) interface; Brazilian phone numbers; locations are Brazilian city + state.
- Sign-in is by phone number with a one-time code (no passwords).
- Contact happens in-app: an adopter sends a request (name, phone, pet) without needing an account; the poster sees the list of requests per pet. Requests are rate-limited.

## Capabilities and Constraints

- Pets: cat or dog, with name, size, gender, and breed.
- Posts: 1 to 5 photos, one location, a pet, and a private/public/adopt state. Public listing filters by up to 10 locations and by organization, paginated.
- Favorites: signed-in users can save posts.
- Organizations: create and edit, logo image, team members with `member` / `manager` roles; a user switches between their organizations.
- Notifications: sign-in codes and e-mail.
- Stack: Next.js app (`app/`, Estopinha components, Tailwind) and NestJS API (`api/`).
- Open: whether posters confirm or close an adoption in-app after accepting a request; adoption fees or requirements; the adopter request flow beyond submitting name and phone.

## Evidence on Hand

- No real pet photos, testimonials, adoption counts, partner shelters, or press yet. Do not invent any of them.
- Cat and dog breed lists and the Brazilian location dataset ship with the API (`api/src/module/configuration/`).

## Product Principles

1. Location first: every browsing path starts from where the adopter is.
2. Equal care for both sides: an adopter's request and a rescuer's workload matter equally.
3. Low friction to ask: an adopter can request a pet without creating an account.
4. Phone is the real device: every flow works one-handed on a small screen first.
5. The pet is the content: photos and facts about the animal lead, platform chrome stays out of the way.
