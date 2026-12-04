export function principle(shortTitle, title, lead, body, prompt) {
  return { shortTitle, title, lead, body, prompt };
}

export const promptBlock = { kind: 'prompt' };
export const reviewBlock = { kind: 'review' };
export const terms = rows => ({ kind: 'terms', rows });
export const source = (id, text) => ({ kind: 'source', id, text });

export function reviewStep(label, question) {
  return { label, question };
}
