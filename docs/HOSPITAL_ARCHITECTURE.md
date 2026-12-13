# STGkit hospital architecture

Designed before the hospital features are built, so that adding them never means restructuring the national content. Nothing here is live yet. The database schema is a design: it has not been created or tested.

## The rule that protects the national content
Hospital information never goes inside a national topic. It points at one.

- National topics, calculators and tables are identified by their existing ids. `test/content-ids.json` records all of them, and a test fails if one disappears.
- To retire or rename an id, add it to `RETIRED` in `js/hospital.js`. Old links and bookmarks keep working.
- Local content links to national content by `{type, id}`. One protocol can link to many topics, and one topic can have many protocols.
- National review status is also kept beside the topics (by id), not inside them.

## Three layers
| Layer | Where it lives | Who changes it | Offline |
|---|---|---|---|
| National content | This repository, static files | National editors and reviewers, through Git | Always |
| Public hospital content | Database, delivered as one "pack" per hospital | Hospital editors and approvers | Cached after selection |
| Restricted hospital content | Database with row-level security, private file storage | Same, signed-in users only | Kept in IndexedDB with expiry; cleared on sign-out or hospital change |

**Hospital content must never be committed to this repository: it is public on GitHub.**

The service worker caches only same-origin files. Hospital data must come from another origin (the database), so it can never enter the public cache. Do not add a same-origin proxy for hospital data.

## Pack contract
Implemented and tested in `js/hospital.js`: `validatePack` and `localFor`.

```json
{ "hospital": { "id": "example", "name": "Example Hospital" },
  "items": [ { "id": "p1", "hospital": "example", "department": "general-surgery", "module": "protocols",
    "title": "Placeholder", "visibility": "public", "status": "approved",
    "approvedBy": "name and role", "approvedAt": "2027-01-01", "reviewDue": "2028-01-01",
    "links": [ { "type": "topic", "id": "appendicitis", "relation": "supplements" } ] } ] }
```
- Only `approved` items are shown. A link with relation `differs` must state the difference.
- Overdue items stay visible with a "Review overdue" warning; withdrawn items disappear.

## Database (Supabase, Postgres)
| Table | Purpose |
|---|---|
| `hospitals`, `departments`, `hospital_modules` | Which hospitals exist and which modules each has switched on |
| `memberships` | user, hospital, department, role |
| `content_items` | Stable protocol identity: hospital, department, module, visibility, named owner |
| `content_versions` | Body, status, author, approver, dates. Never edited after approval |
| `content_links` | item, target type, target id, relation, difference note |
| `contacts` | Telephone directory: routine updates, no clinical approval, with last-verified date |
| `documents` | Original Word and PDF files in private storage |
| `review_comments`, `error_reports` | Feedback |
| `audit_log` | Append-only record of every change |

Isolation:
- Every hospital table carries `hospital_id`; child tables use composite foreign keys `(item_id, hospital_id)`, so a row cannot attach to another hospital's item.
- Row-level security on every table, keyed on `memberships`. Editors write drafts only. Approval is a server function that checks the approver role and that the approver is not the author.
- No role inside a hospital can write national content: it is not in the database.
- Service keys stay server-side. Ship migrations with tests that try cross-hospital reads and writes and expect failure.

## Roles
Platform administrator, national editor, national reviewer, hospital administrator, departmental editor, departmental approver, hospital user, public (no account).

## Review status: four separate facts
Source check, independent clinical review, institutional approval, publication. None implies another. An AI comparison can only set the source check.
