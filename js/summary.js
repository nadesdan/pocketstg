// Plain-text case summary for a referral call or notes. Pure.
export function caseSummary({ topic, edition, path, outcome, blocks }) {
  const L = [`${topic} (guided flow)`, ''];
  L.push('Answers:');
  for (const p of path) L.push(`- ${p.q}: ${p.a}`);
  L.push('', `Outcome: ${outcome.title}`, outcome.lead);
  for (const b of blocks) {
    if (b.title) L.push('', `${b.title}:`);
    for (const s of b.steps) L.push(`- ${s}`);
  }
  L.push('', `Source: ${edition}. DRAFT, not clinically reviewed. Check the STG before acting.`);
  return L.join('\n');
}
