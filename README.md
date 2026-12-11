# PocketSTG (draft)

Mobile-first clinical reference built from the South African National Department of Health Standard Treatment Guidelines and Essential Medicines List. Three guides in one app: Primary care, Adult hospital, Paediatric hospital. Every line cites a guideline page. No dependencies, no build.

**Not for patient care.** Draft, not reviewed by a clinician. Always check the original guideline.

```
npm start              # http://localhost:5173/  (APC at /apc/)
npm test               # flow, search, data, handover tests
npm run check:links    # integrity + handover round-trip (add :strict / :online)
```

## Audience
Hospital app: doctors at hospital level (drugs, doses, procedures, escalation). APC app: nurses and basic clinicians (danger signs, simple assessment, refer/discuss). Handover links carry this framing.

## Status: DRAFT, not for patient care
- All 21 topics were reconciled by the app authors against the **2024 Edition, updated 3 September 2026** (Hospital Level Adult STGs and EML) and their flows were rewritten to match. No independent clinician has reviewed them.
- Citations carry the real section and printed page plus PDF page (`data/citations.js`, generated). `verified:true` means the location was confirmed; `CONTENT_CHECK` in `data/topics.js` records which topics' wording was reconciled and against which section.
- Every topic and flow step cites a guideline page (enforced by `test/referenced.test.js`). App-written notes without a reference were removed on 11 December 2026.
- Thresholds not defined by the STG are marked in the flow prompt (hypoglycaemia 4 mmol/L, sepsis SBP 90).

## Always use the latest guidelines
Run `node tools/fetch-guidelines.mjs` to download the newest consolidated PDF and errata from the NDoH page into `guidelines/` (git-ignored). Then `node tools/build-citations.mjs` to refresh locations and `node tools/section.mjs <section> <pages>` to read a section. After a new edition, re-reconcile every topic and update `CONTENT_CHECK`.

## Content review workflow
1. Reviewer reads each topic against the PDF section named in Original guideline and corrects wording and doses.
2. Reviewer records name and date in a review log (add `review:{by,date}` to the topic).
3. Run `npm run check:links:strict` and `npm test`; both must pass before release.

## Reuse permissions (`data/sources.js` → REUSE)
STG text and whole-page PDF excerpts are embedded. The 2024 edition copyright page allows this without permission if the app is free and not for profit; keep the citation. APC pages are not embedded.

## Handover
APC step `handover.topic` → `../index.html#/topic/<id>?from=apc&back=<apc step>&label=...`. Hospital app validates `back` (same origin, under `apc/`) and shows a way back to the same APC step. Checker verifies both ends exist and round-trip.

## Layout
`js/` pure engines (flow, search, handover) · `data/` topics, flows, cases, figures, sources · `apc/` separate app · `test/` · `tools/`

## License
Code: MIT, see `LICENSE`.

Guideline content (`data/`, `excerpts/`) is derived from the NDoH STG/EML and remains under the NDoH's terms, not the MIT license. It is reused under the permission in the guideline copyright page (free, not for profit, citation kept). Get the original documents from https://www.health.gov.za/nhi-edp-stgs-eml/. Downloaded guideline PDFs are not in this repository.
