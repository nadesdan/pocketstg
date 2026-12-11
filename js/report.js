// Builds an error report for a topic. FEEDBACK_EMAIL is set by the project owner; empty means copy-only.
export const FEEDBACK_EMAIL = '';
export function reportText({ topic, edition, where }) {
  return `Error report: ${topic}\nEdition: ${edition}\nPage: ${where}\n\nWhat is wrong (quote the line):\n\nWhat the guideline says (section/page):\n`;
}
export const mailtoHref = (email, subject, body) => `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
