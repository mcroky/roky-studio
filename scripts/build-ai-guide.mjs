import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { guide } from '../ai-guide/content.mjs';

const directory = new URL('../ai-guide/', import.meta.url);
const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const copyIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></svg>';
const chatIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-8 8H5l-3 3V11.5a9 9 0 0 1 18 0Z"/><path d="M7 11h9M7 15h6"/></svg>';

if (guide.principles.length !== 10 || guide.reviewSteps.length !== 5) throw new Error('The guide must retain ten principles and five review steps.');
const ids = new Set();
for (const item of guide.principles) {
  if (ids.has(item.id)) throw new Error(`Duplicate principle ${item.id}`);
  ids.add(item.id);
  if (!item.prompt || !['writing', 'planning', 'coding'].every(key => item.examples[key])) throw new Error(`Missing prompt or example in principle ${item.id}`);
}
const toc = `<ol class="toc-list">${guide.principles.map(item => `<li><a href="#principle-${item.id}"${item.id === 1 ? ' aria-current="true"' : ''}><span>${String(item.id).padStart(2, '0')}</span>${escape(item.shortTitle)}</a></li>`).join('')}</ol>`;
const mobileToc = `<div class="mobile-toc"><label for="principle-select">원칙 바로가기<select id="principle-select">${guide.principles.map(item => `<option value="principle-${item.id}">${item.id}. ${escape(item.shortTitle)}</option>`).join('')}</select></label></div>`;
const principles = guide.principles.map(item => `<article class="principle" id="principle-${item.id}" aria-labelledby="principle-heading-${item.id}">
  <div class="principle-heading"><span class="principle-number" aria-hidden="true">${String(item.id).padStart(2, '0')}</span><h3 id="principle-heading-${item.id}" tabindex="-1">${escape(item.title)}</h3></div>
  <p class="principle-lead">${escape(item.lead)}</p>
  <div class="prose">${item.paragraphs.map(text => `<p>${escape(text)}</p>`).join('')}${item.bullets.length ? `<ul>${item.bullets.map(text => `<li>${escape(text)}</li>`).join('')}</ul>` : ''}</div>
  <div class="application-example" data-writing="${escape(item.examples.writing)}" data-planning="${escape(item.examples.planning)}" data-coding="${escape(item.examples.coding)}"><span class="example-symbol" aria-hidden="true">✳</span><div><p class="example-label">글 · 콘텐츠에 적용하기</p><p class="example-text">${escape(item.examples.writing)}</p></div></div>
  <div class="prompt-box"><div class="prompt-box-top"><span class="prompt-box-label">${chatIcon} 이렇게 요청해 보세요</span><button class="prompt-copy copy-button" type="button" data-copy-target="prompt-${item.id}" aria-label="${item.id}번 원칙 요청문 복사">${copyIcon}<span>요청문 복사</span></button></div><blockquote id="prompt-${item.id}" data-prompt>${escape(item.prompt)}</blockquote></div>
  ${item.sourceIds.length ? `<p class="source-inline">공식 참고 자료: ${item.sourceIds.map(id => `<a href="#source-${id}">${escape(guide.sources.find(source => source.id === id)?.title || '공식 자료')}</a>`).join('')}</p>` : ''}
</article>`).join('\n');
const tabs = guide.reviewSteps.map((step, index) => `<button type="button" role="tab" id="review-tab-${index + 1}" data-review="${index}" aria-controls="review-panel-${index + 1}" aria-selected="${index === 0}" tabindex="${index === 0 ? 0 : -1}">${index + 1}차</button>`).join('');
const panels = guide.reviewSteps.map((step, index) => `<div class="review-panel" id="review-panel-${index + 1}" role="tabpanel" aria-labelledby="review-tab-${index + 1}" tabindex="0"${index ? ' hidden' : ''}><h3>${escape(step.label)}</h3><p class="review-question">${escape(step.question)}</p><p class="review-detail">${escape(step.detail)}</p></div>`).join('');
const sources = `<ol class="source-list">${guide.sources.map(source => `<li id="source-${source.id}"><a href="${escape(source.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escape(source.title)} 새 탭에서 열기"><span>${source.id}.</span>${escape(source.title)}</a></li>`).join('')}</ol>`;
const rights = `<h3>${escape(guide.rights.title)}</h3>${guide.rights.paragraphs.map(text => `<p${text.includes('프롬프트 복사 버튼') ? ' class="rights-permission"' : ''}>${escape(text)}</p>`).join('')}`;
let html = await readFile(new URL('index.template.html', directory), 'utf8');
for (const [marker, content] of Object.entries({TOC:toc,PRINCIPLES:principles,REVIEW_TABS:tabs,REVIEW_PANELS:panels,FULL_PROMPT:escape(guide.fullPrompt),SOURCES:sources,RIGHTS:rights,COPY_ICON:copyIcon})) html = html.replace(`<!-- ${marker} -->`, content);
html = html.replace('<div class="guide-layout">', `${mobileToc}\n      <div class="guide-layout">`);
if (/<!-- (TOC|PRINCIPLES|REVIEW_TABS|REVIEW_PANELS|FULL_PROMPT|SOURCES|RIGHTS|COPY_ICON) -->/.test(html)) throw new Error('Unfilled template marker');
html = html.replace(/[ \t]+$/gm, '');
await writeFile(new URL('index.html', directory), html);
console.log(`Built ${fileURLToPath(new URL('index.html', directory))}: ${guide.principles.length} principles, 11 copy buttons, 5 review stages.`);
