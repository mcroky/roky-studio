export function principle(shortTitle, title, lead, paragraphs, bullets, prompt, examples) {
  const [writing, planning, coding] = examples;
  return { shortTitle, title, lead, paragraphs, bullets, prompt, examples: { writing, planning, coding } };
}

export function reviewStep(label, question) {
  return { label, question };
}
