import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { guide as korean } from '../ai-guide/content.mjs';
import { guide as english } from '../ai-guide/content.en.mjs';
import { guide as japanese } from '../ai-guide/content.ja.mjs';
import { guide as chinese } from '../ai-guide/content.zh-cn.mjs';
import { diagrams } from '../ai-guide/diagrams.mjs';
import { ui } from '../ai-guide/ui.mjs';
import { localeHref, locales } from './ai-guide-locales.mjs';
import { renderGuideText } from './ai-guide-text.mjs';

const directory = new URL('../ai-guide/', import.meta.url);
const publicUrl = 'https://mcroky.github.io/roky-studio/ai-guide/';
const guides = { ko: korean, en: english, ja: japanese, 'zh-CN': chinese };
const languages = Object.keys(locales);
const principleCount = 11;
const reviewStageCount = 5;
const template = await readFile(new URL('index.template.html', directory), 'utf8');
const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escape = value => String(value).replace(/[&<>"']/g, char => entities[char]);
const copyIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></svg>';

function guideDiagrams({ rooms, review, workflow }) {
  return [
    {
      principle: 4,
      id: 'project-rooms-diagram',
      title: rooms.title,
      body: `<div class="diagram-node diagram-lead">
      <strong>${escape(rooms.lead)}</strong>
      <span>${escape(rooms.leadDetail)}</span>
    </div>
    <span class="diagram-arrow" aria-hidden="true">↓</span>
    <ul class="diagram-teams" role="list">${rooms.teams.map(team => `<li class="diagram-node">${escape(team)}</li>`).join('')}</ul>`
    },
    {
      principle: 5,
      id: 'independent-review-diagram',
      title: review.title,
      body: `<ol class="diagram-sequence" role="list">
      ${review.steps.map((step, index) => `<li class="diagram-node"><strong>AI ${index + 1}</strong>${escape(step)}</li>`).join('\n      ')}
    </ol>
    <div class="diagram-review-links" aria-hidden="true"><span></span><span></span><span></span></div>
    <span class="diagram-arrow diagram-review-arrow" aria-hidden="true">↓</span>
    <p class="diagram-node diagram-lead"><strong>${escape(review.outcome)}</strong></p>`
    },
    {
      principle: 7,
      id: 'reusable-workflow-diagram',
      title: workflow.title,
      body: `<ol class="diagram-sequence diagram-vertical" role="list">
      ${workflow.steps.map(step => `<li class="diagram-node">${escape(step)}</li>`).join('\n      ')}
    </ol>`
    }
  ];
}

function render(lang) {
  const content = guides[lang];
  const labels = ui[lang];
  const { dark, light, openMenu, closeMenu, bodyCopy, copied, copySuccess, copyError } = labels;
  const messages = { dark, light, openMenu, closeMenu, bodyCopy, copied, copySuccess, copyError };
  const canonical = publicUrl + locales[lang];
  const assetRoot = locales[lang] ? '../' : '';
  const values = { ...labels, lang, canonical, assetRoot, studioRoot: assetRoot + '../', intro: content.intro, title: content.title };

  if (content.principles.length !== principleCount || content.reviewSteps.length !== reviewStageCount) {
    throw new Error(`${lang}: expected ${principleCount} principles and ${reviewStageCount} review stages`);
  }
  const principles = content.principles.map((item, index) => {
    const { id } = korean.principles[index];
    if (id !== index + 1) throw new Error(`${lang}: principle IDs must be consecutive in reading order`);
    for (const field of ['title', 'shortTitle', 'lead', 'prompt']) {
      if (!item[field]) throw new Error(`${lang}: missing ${field} for principle ${id}`);
    }
    const promptCount = item.body.filter(block => block.kind === 'prompt').length;
    const reviewCount = item.body.filter(block => block.kind === 'review').length;
    if (promptCount !== 1 || reviewCount !== (id === 1 ? 1 : 0)) {
      throw new Error(`${lang}: incorrect prompt or review placement for principle ${id}`);
    }
    return { ...item, id };
  });

  const sources = korean.sources.map((source, index) => ({
    ...source,
    title: lang === 'ko' ? source.title : content.sourceTitles[index]
  }));
  if (!content.fullPrompt || sources.some(source => !source.title)) throw new Error(`${lang}: incomplete references or review prompt`);

  const number = id => String(id).padStart(2, '0');
  const figures = guideDiagrams(diagrams[lang]);
  const figureByPrinciple = new Map(figures.map(({ principle, id, title, body }) => [principle, `<figure class="guide-diagram" id="${id}" tabindex="-1">
    <figcaption>${escape(title)}</figcaption>
    <div class="diagram-body">
    ${body}
    </div>
  </figure>`]));
  const diagramLinks = `<details class="link-menu diagram-jump">
    <summary>${escape(labels.diagramLinksTitle)}</summary>
    <nav aria-label="${escape(labels.diagramLinksTitle)}">
      ${figures.map(({ principle, id, title }) => `<a href="#${id}">${principle}. ${escape(title)}</a>`).join('\n      ')}
      <a href="#review-table">${escape(labels.reviewTableLink)}</a>
    </nav>
  </details>`;
  const roleSplit = content.roleSplitExample;
  const roleTable = `<table class="guide-table" id="role-split-table" tabindex="-1">
    <caption>${escape(roleSplit.caption)}</caption>
    <thead><tr>${roleSplit.columns.map(label => `<th scope="col">${escape(label)}</th>`).join('')}</tr></thead>
    <tbody>
      ${roleSplit.rows.map(([room, task]) => `<tr><th scope="row">${escape(room)}</th><td>${escape(task)}</td></tr>`).join('\n      ')}
    </tbody>
  </table>`;
  const simulatorImage = `${assetRoot}simulator-example.png`;
  const simulatorFigure = `<figure class="simulator-example">
    <a href="${simulatorImage}" target="_blank" rel="noopener" aria-label="${escape(labels.simulatorEnlarge)}">
      <img src="${simulatorImage}" width="1004" height="420" loading="lazy" decoding="async" alt="${escape(labels.simulatorAlt)}">
      <span class="simulator-enlarge" aria-hidden="true">${escape(labels.simulatorEnlarge)}</span>
    </a>
    <figcaption>${escape(labels.simulatorCaption)}</figcaption>
  </figure>`;
  const toc = principles.map(({ id, shortTitle }, index) =>
    `<li><a href="#principle-${id}"${index === 0 ? ' aria-current="true"' : ''}><span>${number(id)}</span>${escape(shortTitle)}</a></li>`
  ).join('\n              ');
  const options = principles.map(({ id, shortTitle }) =>
    `<option value="principle-${id}">${id}. ${escape(shortTitle)}</option>`
  ).join('\n          ');
  const reviewRows = content.reviewSteps.map((step, index) => {
    const stage = escape(labels.reviewStage.replace('{number}', index + 1));
    return `<tr>
        <th scope="row"><span class="review-stage">${stage}</span>${escape(step.label)}</th>
        <td>${escape(step.question)}</td>
      </tr>`;
  }).join('\n      ');
  const reviewTable = `<section class="article-review" id="review" aria-labelledby="review-title">
    <h4 id="review-title">${escape(labels.review)}</h4>
    ${content.reviewIntro.map(text => `<p>${escape(text)}</p>`).join('')}
    <table class="guide-table" id="review-table" aria-labelledby="review-title" tabindex="-1">
      <thead><tr><th scope="col">${escape(labels.reviewStageColumn)}</th><th scope="col">${escape(labels.reviewCheckColumn)}</th></tr></thead>
      <tbody>${reviewRows}</tbody>
    </table>
  </section>`;
  const articles = principles.map(item => {
    const { id, title, lead, body, prompt } = item;
    const promptBox = `<div class="prompt-box">
    <div class="prompt-box-top">
      <span class="prompt-box-label">${escape(labels.tryPrompt)}</span>
      <button class="copy-button" type="button" data-copy-target="prompt-${id}" aria-label="${escape(labels.copyFor.replace('{number}', id))}">${copyIcon}<span>${escape(labels.copyPrompt)}</span></button>
    </div>
    <blockquote id="prompt-${id}" data-prompt>${escape(prompt)}</blockquote>
  </div>`;
    const renderedBody = body.map(block => {
      if (typeof block === 'string') return `<p>${escape(block)}</p>`;
      if (Array.isArray(block)) return `<ul>${block.map(text => `<li>${escape(text)}</li>`).join('')}</ul>`;
      switch (block.kind) {
        case 'terms':
          return `<dl class="document-terms">${block.rows.map(([term, description]) => `<div><dt>${escape(term)}</dt><dd>${escape(description)}</dd></div>`).join('')}</dl>`;
        case 'source': {
          const source = sources.find(source => source.id === block.id);
          if (!source) throw new Error(`${lang}: unknown reference ${block.id}`);
          return `<p>${escape(block.text)}</p><p class="source-inline"><a href="#source-${block.id}">${escape(source.title)}</a></p>`;
        }
        case 'review':
          return reviewTable;
        case 'prompt':
          return [figureByPrinciple.get(id), id === 4 ? roleTable : '', promptBox].filter(Boolean).join('\n    ');
        default:
          throw new Error(`${lang}: unknown document block for principle ${id}`);
      }
    }).join('\n    ');
    return `<article class="principle" id="principle-${id}" aria-labelledby="principle-heading-${id}">
  <div class="principle-heading">
    <span class="principle-number" aria-hidden="true">${number(id)}</span>
    <h3 id="principle-heading-${id}" tabindex="-1">${escape(title)}</h3>
  </div>
  <p class="principle-lead">${escape(lead)}</p>
  <div class="prose">
    ${id === 10 ? `${simulatorFigure}\n    ${diagramLinks}\n    ` : ''}${renderedBody}
  </div>
</article>`;
  }).join('\n');
  const languageLinks = languages.map(target => {
    const href = localeHref(lang, target);
    return `<a href="${href}" data-locale-href="${href}" lang="${target}" hreflang="${target}"${lang === target ? ' aria-current="page"' : ''}>${escape(ui[target].languageName)}</a>`;
  }).join('');
  const alternateLinks = [...languages, 'x-default'].map(target =>
    `<link rel="alternate" hreflang="${target}" href="${publicUrl}${locales[target] ?? ''}">`
  ).join('\n  ');
  const replacements = {
    MESSAGES: JSON.stringify(messages).replaceAll('<', '\\u003c'),
    ALTERNATES: alternateLinks,
    LOCALE_LINKS: languageLinks,
    DIAGRAM_LINKS: diagramLinks,
    MOBILE_TOC: `<div class="mobile-toc"><label for="principle-select">${escape(labels.jump)}
        <select id="principle-select">
          ${options}
        </select>
      </label></div>`,
    TOC: `<ol class="toc-list">\n              ${toc}\n            </ol>`,
    PRINCIPLES: articles,
    COPY_ICON: copyIcon,
    FULL_PROMPT: escape(content.fullPrompt),
    SOURCES: `<ol class="source-list">${sources.map(source => `<li id="source-${source.id}"><a href="${escape(source.url)}" target="_blank" rel="noopener noreferrer"><span>${source.id}.</span>${escape(source.title)}</a></li>`).join('')}</ol>`,
    RIGHTS: `<h3>${escape(content.rights.title)}</h3>${content.rights.paragraphs.map(text => `<p>${escape(text)}</p>`).join('')}`
  };

  const html = template.replace(/\{\{(\w+)\}\}|<!-- ([A-Z_]+) -->/g, (_, label, marker) => {
    const value = label ? values[label] : replacements[marker];
    if (typeof value !== 'string') throw new Error(`${lang}: missing template value ${label ?? marker}`);
    return label ? escape(value) : value;
  });
  return {
    html: html.replace(/[ \t]+$/gm, '').replaceAll('\r\n', '\n'),
    plainText: renderGuideText({
      canonical, content, labels, principles, sources, diagrams: diagrams[lang],
      simulatorUrl: publicUrl + 'simulator-example.png'
    })
  };
}

const pages = languages.map(lang => ({ lang, ...render(lang) }));
for (const { lang, html, plainText } of pages) {
  const route = new URL(locales[lang], directory);
  await mkdir(route, { recursive: true });
  await writeFile(new URL('index.html', route), html);
  await writeFile(new URL('guide.txt', route), plainText);
  console.log(`Built ${lang}: HTML and TXT with ${principleCount} principles, ${principleCount + 1} prompts, ${reviewStageCount} review stages.`);
}
