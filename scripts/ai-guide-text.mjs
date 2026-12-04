const lines = values => values.join('\n');
const sections = values => values.filter(Boolean).join('\n\n');
const bullets = items => lines(items.map(item => `- ${item}`));
const labeledRows = rows => bullets(rows.map(([label, text]) => `${label} — ${text}`));

export function renderGuideText({ canonical, content, labels, principles, sources, diagrams, simulatorUrl }) {
  const review = sections([
    labels.review,
    ...content.reviewIntro,
    labeledRows(content.reviewSteps.map(({ label, question }, index) =>
      [`${labels.reviewStage.replace('{number}', index + 1)} ${label}`, question]))
  ]);
  const { rooms, review: reviewFlow, workflow } = diagrams;
  const { roleSplitExample } = content;
  const figures = {
    4: sections([
      lines([rooms.title, `${rooms.lead} — ${rooms.leadDetail}`, bullets(rooms.teams)]),
      lines([roleSplitExample.caption, labeledRows(roleSplitExample.rows)])
    ]),
    5: lines([
      reviewFlow.title,
      ...reviewFlow.steps.map((step, index) => `AI ${index + 1} — ${step}`),
      reviewFlow.outcome
    ]),
    7: lines([workflow.title, ...workflow.steps.map((step, index) => `${index + 1}. ${step}`)]),
    10: lines([labels.simulatorAlt, labels.simulatorCaption, simulatorUrl])
  };

  const articles = principles.map(({ id, title, lead, body, prompt }) => {
    const blocks = body.map(block => {
      if (typeof block === 'string') return block;
      if (Array.isArray(block)) return bullets(block);
      switch (block.kind) {
        case 'terms':
          return labeledRows(block.rows);
        case 'source':
          return lines([block.text, sources.find(source => source.id === block.id).url]);
        case 'review':
          return review;
        case 'prompt':
          return sections([id !== 10 ? figures[id] : '', lines([labels.tryPrompt, prompt])]);
        default:
          throw new Error(`Unknown text block for principle ${id}`);
      }
    });
    return sections([`${id}. ${title}`, lead, id === 10 ? figures[10] : '', ...blocks]);
  });

  return sections([
    lines([`GPT · Codex · ${content.title}`, `${labels.writtenBy} ${labels.author} (@loki60542)`, canonical]),
    content.intro,
    labels.textGuideNote,
    ...articles,
    lines([labels.promptTitle, content.fullPrompt]),
    lines([labels.sources, ...sources.map(({ title, url }) => `- ${title} — ${url}`)]),
    sections([content.rights.title, ...content.rights.paragraphs])
  ]) + '\n';
}
