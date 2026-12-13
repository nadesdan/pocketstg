// Hospital content attaches to national content by id. National files are never edited for local use.
// Design: docs/HOSPITAL_ARCHITECTURE.md. No hospital data is loaded yet.

/** Old id -> new id. Add an entry whenever a topic, calculator or table id changes. */
export const RETIRED = {};
export const resolveId = (id) => (Object.hasOwn(RETIRED, id) ? RETIRED[id] : id);

export const TARGET_TYPES = ['topic', 'calculator', 'table'];
export const RELATIONS = ['supplements', 'differs'];
export const VISIBILITY = ['public', 'authenticated', 'restricted'];
export const STATUSES = ['draft', 'submitted', 'approved', 'rejected', 'withdrawn'];

/** Returns a list of problems; empty when the pack is safe to show. `known` maps a type to a Set of ids. */
export function validatePack(pack, known) {
  const errors = [];
  if (!pack?.hospital?.id || !pack.hospital.name) return ['pack has no hospital id and name'];
  for (const item of pack.items || []) {
    const bad = (m) => errors.push(`${item.id}: ${m}`);
    if (item.hospital !== pack.hospital.id) bad('belongs to another hospital');
    if (!item.title) bad('no title');
    if (!VISIBILITY.includes(item.visibility)) bad('unknown visibility');
    if (!STATUSES.includes(item.status)) bad('unknown status');
    if (item.status === 'approved' && !(item.approvedBy && item.approvedAt && item.reviewDue)) bad('approved without approver, date and review date');
    for (const link of item.links || []) {
      if (!TARGET_TYPES.includes(link.type) || !known[link.type]?.has(resolveId(link.id))) bad(`links to unknown ${link.type} ${link.id}`);
      if (!RELATIONS.includes(link.relation)) bad('unknown relation');
      if (link.relation === 'differs' && !link.difference) bad('differs from national guidance but does not say how');
    }
  }
  return errors;
}

/** Approved local items for one national id. `today` is YYYY-MM-DD. */
export function localFor(pack, type, id, today) {
  if (!pack) return [];
  return (pack.items || []).filter((i) => i.hospital === pack.hospital.id && i.status === 'approved')
    .flatMap((i) => (i.links || []).filter((l) => l.type === type && resolveId(l.id) === resolveId(id))
      .map((l) => ({ item: i, relation: l.relation, difference: l.difference || '', overdue: i.reviewDue < today })));
}
