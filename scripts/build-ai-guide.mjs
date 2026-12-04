import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { guide as korean } from '../ai-guide/content.mjs';
import { guide as english } from '../ai-guide/content.en.mjs';
import { guide as japanese } from '../ai-guide/content.ja.mjs';
import { guide as chinese } from '../ai-guide/content.zh-cn.mjs';
import { ui } from '../ai-guide/ui.mjs';
import { localeHref, locales } from './ai-guide-locales.mjs';

const directory = new URL('../ai-guide/', import.meta.url);
const publicUrl = 'https://mcroky.github.io/roky-studio/ai-guide/';
const guides = { ko: korean, en: english, ja: japanese, 'zh-CN': chinese };
const languages = Object.keys(locales);
const template = await readFile(new URL('index.template.html', directory), 'utf8');
const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escape = value => String(value).replace(/[&<>"']/g, char => entities[char]);
const copyIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></svg>';

function render(lang) {
  const content = guides[lang];
  const labels = ui[lang];
  const { audienceLabels, dark, light, openMenu, closeMenu, bodyCopy, copied, copySuccess, copyError } = labels;
  const messages = { audienceLabels, dark, light, openMenu, closeMenu, bodyCopy, copied, copySuccess, copyError };
  const canonical = publicUrl + locales[lang];
  const assetRoot = locales[lang] ? '../' : '';
  const values = { ...labels, lang, canonical, assetRoot, studioRoot: assetRoot + '../', intro: content.intro, title: content.title };

  if (content.principles.length !== 10 || content.reviewSteps.length !== 5) {
    throw new Error(`${lang}: expected ten principles and five review stages`);
  }
  const principles = content.principles.map((item, index) => {
    const { id, sourceIds } = korean.principles[index];
    for (const field of ['title', 'shortTitle', 'lead', 'prompt']) {
      if (!item[field]) throw new Error(`${lang}: missing ${field} for principle ${id}`);
    }
    for (const audience of Object.keys(audienceLabels)) {
      if (!item.examples[audience]) throw new Error(`${lang}: missing ${audience} example for principle ${id}`);
    }
    return { ...item, id, sourceIds };
  });
  if (new Set(principles.map(item => item.id)).size !== 10) throw new Error('Duplicate principle IDs');

  const sources = korean.sources.map((source, index) => ({
    ...source,
    title: lang === 'ko' ? source.title : content.sourceTitles[index]
  }));
  if (!content.fullPrompt || sources.some(source => !source.title)) throw new Error(`${lang}: incomplete references or review prompt`);

  const number = id => String(id).padStart(2, '0');
  const toc = principles.map(({ id, shortTitle }, index) =>
    `<li><a href="#principle-${id}"${index === 0 ? ' aria-current="true"' : ''}><span>${number(id)}</span>${escape(shortTitle)}</a></li>`
  ).join('\n              ');
  const options = principles.map(({ id, shortTitle }) =>
    `<option value="principle-${id}">${id}. ${escape(shortTitle)}</option>`
  ).join('\n          ');
  const articles = principles.map(item => {
    const { id, title, lead, paragraphs, bullets, examples, prompt, sourceIds } = item;
    const exampleData = Object.entries(examples).map(([key, value]) => `data-${key}="${escape(value)}"`).join(' ');
    const bulletList = bullets.length ? `<ul>${bullets.map(text => `<li>${escape(text)}</li>`).join('')}</ul>` : '';
    const references = sourceIds.map(id => `<a href="#source-${id}">${escape(sources.find(source => source.id === id).title)}</a>`).join(' ');
    return `<article class="principle" id="principle-${id}" aria-labelledby="principle-heading-${id}">
  <div class="principle-heading">
    <span class="principle-number" aria-hidden="true">${number(id)}</span>
    <h3 id="principle-heading-${id}" tabindex="-1">${escape(title)}</h3>
  </div>
  <p class="principle-lead">${escape(lead)}</p>
  <div class="prose">${paragraphs.map(text => `<p>${escape(text)}</p>`).join('')}${bulletList}</div>
  <div class="application-example" ${exampleData}>
    <p class="example-label">${escape(audienceLabels.writing)}</p>
    <p class="example-text">${escape(examples.writing)}</p>
  </div>
  <div class="prompt-box">
    <div class="prompt-box-top">
      <span class="prompt-box-label">${escape(labels.tryPrompt)}</span>
      <button class="copy-button" type="button" data-copy-target="prompt-${id}" aria-label="${escape(labels.copyFor.replace('{number}', id))}">${copyIcon}<span>${escape(labels.copyPrompt)}</span></button>
    </div>
    <blockquote id="prompt-${id}" data-prompt>${escape(prompt)}</blockquote>
  </div>
  ${references ? `<p class="source-inline">${references}</p>` : ''}
</article>`;
  }).join('\n');
  const tabs = content.reviewSteps.map((step, index) => {
    const id = index + 1;
    return `<button type="button" role="tab" id="review-tab-${id}" data-review="${index}" aria-controls="review-panel-${id}" aria-selected="${index === 0}" tabindex="${index === 0 ? 0 : -1}">${escape(labels.reviewStage.replace('{number}', id))}</button>`;
  }).join('');
  const panels = content.reviewSteps.map((step, index) => {
    const id = index + 1;
    return `<div class="review-panel" id="review-panel-${id}" role="tabpanel" aria-labelledby="review-tab-${id}" tabindex="0"${index ? ' hidden' : ''}><h3>${escape(step.label)}</h3><p class="review-question">${escape(step.question)}</p>${step.detail ? `<p class="review-detail">${escape(step.detail)}</p>` : ''}</div>`;
  }).join('\n        ');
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
    MOBILE_TOC: `<div class="mobile-toc"><label for="principle-select">${escape(labels.jump)}
        <select id="principle-select">
          ${options}
        </select>
      </label></div>`,
    TOC: `<ol class="toc-list">\n              ${toc}\n            </ol>`,
    PRINCIPLES: articles,
    REVIEW_INTRO: content.reviewIntro.map(text => `<p>${escape(text)}</p>`).join('\n      '),
    REVIEW_TABS: tabs,
    REVIEW_PANELS: panels,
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
  return html.replace(/[ \t]+$/gm, '').replaceAll('\r\n', '\n');
}

const pages = languages.map(lang => ({ lang, html: render(lang) }));
for (const { lang, html } of pages) {
  const route = new URL(locales[lang], directory);
  await mkdir(route, { recursive: true });
  await writeFile(new URL('index.html', route), html);
  console.log(`Built ${lang}: 10 principles, 11 copy buttons, 5 review stages.`);
}
