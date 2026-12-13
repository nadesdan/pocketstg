# STGkit roadmap

Last updated 13 December 2026. Branch `stgkit`. Address: https://stgkit.vercel.app (old pocketstg.vercel.app still works). STGkit is live at both (commit ab29e50, 13 December 2026).
Status words: **Done**, **Partial**, **Planned**. Latest preview (commit 27e7ee9): https://pocketstg-2rpcq2cfp-drdan.vercel.app

## Assessment
Static site, plain ES modules, no dependencies, no build step, hash routing. Sound base: keep it.

| Area | What exists | Gap |
|---|---|---|
| Content | 696 topics (primary care 216, adult 226, paediatric 254), each with source section and page; original page excerpts (208 MB) | None independently reviewed; no coverage matrix |
| Guided flows | 37, adult only | None for primary care or paediatrics |
| Calculators and tables | 37 adult and 54 child calculators; reference tables | "Enter values" errors; no input ranges; boundary tests incomplete |
| Search | Ranked, typo tolerant, shorthand, other-guide results | No recent searches, tools or medicines in one search |
| Offline | Full precache of app and data; excerpts cached when opened | No version or update display, no download control |
| PWA | Manifest, SVG icon | No splash screens or install help |
| UI | Mobile bottom bar, text size, system dark mode | No theme switch; back button loses scroll position |
| Governance | Error report by share or email | No review records |
| Tests | Node test suite | No browser or accessibility tests |
| Debt | `app.js` holds all views; `SHORT` names inline; `apc/` old demo; README counts stale | Split views as each is redesigned |

## Architecture
Keep the static national app. Add a separate hospital layer (Supabase) later: see `docs/HOSPITAL_ARCHITECTURE.md`.

## Navigation and screens (target)
Bottom bar: Home, Guidelines, Tools, My Hospital, Saved. Settings, Sources and About in the header menu. My Hospital appears only when it has something to show.

- Home: header with guide and hospital, search, guide choice, emergencies, recent, favourites, calculators, chapters.
- Topic: title and guide, cautions, urgent actions, calculators, sections, hospital guidance (purple, labelled), source.
- My Hospital: contacts, departments, protocols, referrals, investigations, pharmacy, theatre, administration, new starters, on call. Each hospital enables what it needs.

## Backlog
### Phase 1, audit: Done
### Phase 2, rebrand and interface
- Done: STGkit name, wordmark and icon; guide colours (green, teal, indigo); guide named in the header
- Done: search puts exact titles, abbreviations and title matches first
- Done: excerpt cache is renewed when excerpts change
- Done: theme switch; back keeps scroll, search and guide; recent and saved items on the home screen
- Done: bottom bar (Home, Saved, Medicines, Tools, Hospital), emergency button, About in settings
- Done: frequent calculators on the home screen (counted on this device)
- Planned: further home screen personalisation
- Done: search shows topics, calculators, tables and medicines; recent searches with clear
- Done: urgent actions shown above the other sections on every topic
- Planned: tables for conditional dosing
- Done: accessibility pass (skip link, page titles, focus on page change, 44px targets, reduced motion); install instructions; app version on the About page
- Planned: screen reader testing on a real phone; splash screens
### Phase 3, clinical accuracy
- Done: section coverage matrix (`docs/COVERAGE.md`); review status records (`data/reviews.js`)
- Partial: discrepancy register (`CLINICAL_REVIEW.md`); source checks on three topics
- Partial: calculators name the missing or unusable input; full validation audit not done
### Phase 4, interaction
- Done: temporary patient details, filled into calculators only on a tap
- Planned: more guided flows; medicine preparation (needs a licensed pharmaceutical reference)
### Phase 5, hospital layer
- Partial: link contract, pack validation and content id register (`js/hospital.js`)
- Done: hospital picker and My Hospital page
- Planned: Supabase project, schema, row-level security tests, admin portal, approvals, audit log
### Phase 6, Edenvale General Surgery pilot
- Done: 20 Edenvale General Surgery templates, all marked as not supplied
- Planned: document import
### Phase 7, release readiness
- Planned: browser, offline, performance and permission tests; deployment notes
### Research mode
- Planned only. No tracking until a research plan is approved.

## Risks
- **Name:** repository, hosting project and address renamed to STGkit on 13 December 2026. A custom domain (for example stgkit.co.za) is still to be chosen and bought.
- **Clinical:** no independent review; AI-summarised content may drop conditions or exceptions.
- **Clinical:** child dose rows were matched to the text by number, not read individually.
- **Governance:** hospital protocols need the hospital's permission and a named approver.
- **Privacy:** the repository is public; hospital content and staff numbers must never enter it.
- **Licensing:** medicine preparation data needs a reference we are allowed to use.

## Recommended order
Finish Phase 2, then Phase 3 for high-risk topics, then 4, then 5 and 6 together.

## Decisions needed from the owner
1. Whether to buy a custom domain.
2. Who reviews clinical content, and who approves for Edenvale.
3. Creating the Supabase project (region and cost), at the start of Phase 5.
