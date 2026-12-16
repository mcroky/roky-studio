import { initialGate, step, observe, visible } from './gesture.mjs';
import { makeCamera } from './camera.mjs?v=1.1.0';
import { loadDetector } from './vision.mjs';
import { languages, dictionary } from './strings.mjs?v=1.1.0';
import { showGuide } from './guide.mjs?v=1.1.0';

const $ = id => document.getElementById(id);
const icon = (button, name) => button.querySelector('use').setAttribute('href', 'icons.svg#' + name);
let lang = 'ko';
try { lang = localStorage.getItem('handAlbum.lang') || lang; } catch {}
if (!languages.includes(lang)) lang = 'ko';
let t = dictionary(lang);
const samplePhotos = t.photos.map((_, i) => ({ src: 'photos/' + (i+1) + '.jpg' }));
const series = ['EMERALD LAKE','MISTY HILLS','COASTAL VILLAGE','SUNLIT SHORES','ABOVE THE CLOUDS','STARRY NIGHT'];
let photos = samplePhotos;
let index = 0;
const pad = n => String(n).padStart(2, '0');
const label = i => photos[i].name || t.photos[i];
const full = () => document.fullscreenElement || $('stage').classList.contains('large');

function select(i) {
  index = (i + photos.length) % photos.length;
  const current = photos[index];
  const photo = $('photo');
  if (photo.getAttribute('src') !== current.src) {
    photo.src = current.src;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      photo.animate([{opacity:.65}, {opacity:1}], { duration:210 });
    }
  }
  photo.alt = label(index);
  $('number').textContent = pad(index + 1) + ' / ' + pad(photos.length);
  $('series').textContent = photos === samplePhotos && lang !== 'en' ? series[index] : '';
  $('caption').textContent = label(index);
  $('thumbs').querySelector('[aria-current]')?.removeAttribute('aria-current');
  const b = $('thumbs').children[index];
  b.setAttribute('aria-current','true');
  if (!full() && !$('album').hidden) {
    const strip = $('thumbs');
    const delta = b.getBoundingClientRect().left - strip.getBoundingClientRect().left;
    if (delta < 4 || delta + b.offsetWidth > strip.clientWidth - 4)
      strip.scrollLeft += delta + (b.offsetWidth - strip.clientWidth) / 2;
  }
}

function showAlbum() {
  const custom = photos !== samplePhotos;
  $('stage').classList.toggle('custom',custom);
  $('collection').textContent = custom ? t.mine : t.gallery;
  $('size').textContent = photos.length + t.size;
  $('reset').hidden = !custom;
  $('thumbs').replaceChildren(...photos.map(({src}, i) => {
    const b = document.createElement('button');
    const img = new Image();
    img.alt = '';
    img.loading = 'lazy';
    img.src = src;
    b.setAttribute('aria-label', (i+1) + '. ' + label(i));
    b.append(img);
    b.onclick = () => select(i);
    return b;
  }));
  select(index);
}

function release(items) {
  if (items !== samplePhotos) for (const item of items) URL.revokeObjectURL(item.src);
}
function replacePhotos(items) {
  release(photos);
  photos = items;
  index = 0;
  showAlbum();
}
$('next').onclick = () => select(index + 1);
$('prev').onclick = () => select(index - 1);
$('reset').onclick = () => replacePhotos(samplePhotos);
$('open').onclick = () => $('files').click();
$('files').onchange = async () => {
  const files = Array.from($('files').files);
  $('files').value = '';
  if (!files.length) return;
  if (files.length < 2) return modal('open',t.one);
  $('open').disabled = true;
  const items = files.map(f => ({src:URL.createObjectURL(f), name:f.name}));
  try {
    for (const item of items) {
      const image = new Image();
      image.src = item.src;
      await image.decode();
    }
    replacePhotos(items);
  } catch {
    release(items);
    modal('open', t.unsupported);
  } finally { $('open').disabled = false; }
};

function updateFull() {
  const expanded = !!full();
  icon($('fullscreen'), expanded ? 'close' : 'expand');
  $('fullscreen').setAttribute('aria-label', expanded ? t.close : t.expand);
  $('fullHint').hidden = !(expanded && camera.running);
}
document.addEventListener('fullscreenchange',updateFull);
$('fullscreen').onclick = async () => {
  if (document.fullscreenElement) await document.exitFullscreen();
  else if ($('stage').classList.contains('large')) $('stage').classList.remove('large');
  else {
    try { await $('stage').requestFullscreen(); }
    catch { $('stage').classList.add('large'); }
  }
  updateFull();
};
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && $('stage').classList.contains('large')) {
    $('stage').classList.remove('large');
    updateFull();
  }
  if ($('modal').open || $('album').hidden || e.target.matches('select,input') ||
      e.altKey || e.metaKey || e.ctrlKey || !['ArrowLeft','ArrowRight'].includes(e.key)) return;
  e.preventDefault();
  if (!e.repeat) select(index + (e.key === 'ArrowLeft' ? -1 : 1));
});

let gate = initialGate;
let mode = 'off';
let prompt = 'find';
const ctx = $('joints').getContext('2d');
function plot(points = []) {
  const canvas = $('joints'), video = $('video');
  if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
  }
  const {width:w,height:h} = canvas;
  ctx.clearRect(0,0,w,h);
  const r = Math.max(4,w/100);
  ctx.lineWidth = r/2;
  ctx.strokeStyle = 'white';
  for (const i of [11,12,15,16]) {
    const point = points[i];
    if (!visible(point)) continue;
    const x = point.x*w, y = point.y*h;
    if (i < 13) {
      ctx.beginPath();
      ctx.setLineDash([r,r]);
      ctx.moveTo(x,y);
      ctx.lineTo(point.x < .5 ? 0 : w,y);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.beginPath();
    ctx.fillStyle = i < 13 ? '#ffb53e' : '#2264ff';
    ctx.arc(x,y,r,0,2*Math.PI);
    ctx.fill();
    ctx.stroke();
  }
}

function renderCamera() {
  const live = mode === 'active';
  const loading = mode === 'asking' || mode === 'loading';
  const other = {asking:'allow',loading:'modelWait',raise:'how',down:'again',find:camera.frontOnly ? 'phoneFrame' : 'frame'};
  const title = live ? prompt : loading ? mode : mode === 'off' ? 'raise' : 'error';
  $('panel').dataset.mode = mode;
  $('badge').textContent = live ? t.active : loading ? t.wait : t.off;
  const startLabel = camera.frontOnly ? t.frontOn : t.on;
  $('camera').querySelector('span').textContent = live ? t.stop : loading ? t.cancel : startLabel;
  icon($('camera'),live ? 'stop' : loading ? 'close' : 'video');
  $('instruction').textContent = t[title];
  $('fullHint').textContent = t[title];
  $('hint').textContent = t[other[title] || (mode === 'ended' ? 'device' : mode)];
  $('drawing').hidden = live || loading;
  $('video').hidden = !$('drawing').hidden;
  $('joints').hidden = !live;
  updateFull();
}

const camera = makeCamera({
  device: navigator,
  video: $('video'),
  acquire: options => navigator.mediaDevices.getUserMedia(options),
  load: loadDetector,
  status: value => {
    mode = value;
    gate = initialGate;
    prompt = 'find';
    ctx.clearRect(0,0,ctx.canvas.width,ctx.canvas.height);
    renderCamera();
  },
  sample(points) {
    plot(points);
    if ($('modal').open) return;
    const [left,right] = observe(points);
    const result = step(gate,left,right);
    gate = result.state;
    if (result.flip) select(index+1);
    const next = gate.locked ? 'down' : left === '?' && right === '?' ? 'find' : 'raise';
    if (prompt !== next) {
      prompt = next;
      renderCamera();
    }
  },
  schedule: f => requestAnimationFrame(f),
  cancel: id => cancelAnimationFrame(id),
});
$('camera').onclick = () => {
  if (camera.running) camera.stop();
  else if (!navigator.mediaDevices?.getUserMedia) camera.stop('secure');
  else camera.start();
};
function shutdown() { if (camera.running) camera.stop(); }
window.addEventListener('pagehide',shutdown);
document.addEventListener('visibilitychange',() => { if (document.hidden) shutdown(); });

function modal(title, text) {
  $('modalTitle').textContent = t[title];
  $('support').hidden = title !== 'donate';
  $('report').textContent = '';
  $('account').hidden = true;
  $('content').replaceChildren(...text.split('|').map(line => {
    const p = document.createElement('p');
    p.textContent = line;
    return p;
  }));
  $('modal').showModal();
}
$('help').onclick = () => modal('help', camera.frontOnly ? t.phoneTips + '|' + t.tips : t.tips);
document.querySelector('[data-dialog=donate]').onclick = () => modal('donate',t.donation);
document.querySelector('[data-dialog=changes]').onclick = () => modal('changes',
  'v1.1.0 · 2026.12.16|' + t.mobileRelease + '|v1.0.0 · 2026.12.16|' + t.release);
$('close').onclick = () => $('modal').close();
$('copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText($('account').value);
    $('report').textContent = t.copied;
  } catch {
    $('account').hidden = false;
    $('account').select();
    $('report').textContent = t.manual;
  }
};
function route() {
  const guide = location.hash === '#guide';
  $('album').hidden = guide;
  $('guide').hidden = !guide;
  $('guideLink').href = guide ? '#album' : '#guide';
  $('guideLink').querySelector('span').textContent = guide ? t.name : t.learn;
  icon($('guideLink'),guide ? 'back' : 'book');
  document.title = (guide ? t.learn + ' · ' : '') + t.name + ' · Roky Studio';
  if (guide) {
    shutdown();
    showGuide($('guide'), lang, t);
  } else {
    showAlbum();
    renderCamera();
  }
}
function translate() {
  t = dictionary(lang);
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
  $('locale').value = lang;
  document.querySelectorAll('[data-t]').forEach(el => el.textContent = t[el.dataset.t]);
  document.querySelectorAll('[data-label]').forEach(el => el.setAttribute('aria-label',t[el.dataset.label]));
  document.querySelectorAll('a[target]').forEach(a => {
    a.setAttribute('aria-label', (a.classList.contains('studio') ? t.studio : a.textContent) + ' · ' + t.tab);
  });
  route();
}
$('locale').onchange = e => {
  lang = e.target.value;
  try { localStorage.setItem('handAlbum.lang',lang); } catch {}
  translate();
};
window.addEventListener('hashchange', () => {
  route();
  window.scrollTo(0,0);
});
translate();
