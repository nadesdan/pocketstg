// Says which input stops a calculator from answering.
export function explain(fields, values) {
  const optional = (label) => /optional|if known/i.test(label);
  const empty = fields.filter(([n, label]) => !optional(label) && (values[n] === undefined || values[n] === ''));
  if (empty.length) return `Still needed: ${empty.map(([, label]) => label).join(', ')}`;
  const low = fields.find(([n, , , choices]) => !choices && values[n] !== '' && Number(values[n]) < 0);
  if (low) return `${low[1]} cannot be below 0`;
  const typed = fields.filter(([, , , choices]) => !choices).map(([n, label, unit]) => (values[n] === '' || values[n] === undefined ? null : `${label} ${values[n]} ${unit}`.trim())).filter(Boolean);
  return `No result: a value is outside what this calculator accepts. Check ${typed.join(', ') || 'the choices'}.`;
}
