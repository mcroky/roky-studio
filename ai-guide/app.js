(() => {
  'use strict';
  const root = document.documentElement;
  const toast = document.getElementById('toast');
  let toastTimer;
  let authorizedCopy = null;
  const copiedTimers = new WeakMap();
  const messages = JSON.parse(document.getElementById('guide-messages').textContent);
  const { audienceLabels } = messages;
  const languageMenu = document.querySelector('.language-menu');
  const languageLinks = [...languageMenu.querySelectorAll('[data-locale-href]')];

  function updateLanguageLinks() {
    for (const link of languageLinks) {
      link.href = link.dataset.localeHref + location.hash;
    }
  }
  updateLanguageLinks();
  addEventListener('hashchange', updateLanguageLinks);

  function notify(message) {
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add('is-visible');
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 3000);
  }

  // This controls normal browser interactions, not access to the published source.
  document.addEventListener('copy', event => {
    event.preventDefault();
    if (authorizedCopy !== null && event.clipboardData) {
      event.clipboardData.setData('text/plain', authorizedCopy);
    } else {
      notify(messages.bodyCopy);
    }
  });
  document.addEventListener('cut', event => event.preventDefault());
  document.addEventListener('selectstart', event => {
    if (!event.target.closest?.('.clipboard-helper')) event.preventDefault();
  });
  document.addEventListener('contextmenu', event => {
    if (!event.target.closest('a, button, select, option')) event.preventDefault();
  });
  document.addEventListener('dragstart', event => {
    if (!event.target.closest('a')) event.preventDefault();
  });

  async function copyPrompt(text) {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        return;
      }
    } catch (_) { /* Use a synchronous, user-initiated copy as a fallback. */ }
    const focused = document.activeElement;
    const helper = document.createElement('textarea');
    helper.className = 'clipboard-helper';
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.setAttribute('aria-hidden', 'true');
    helper.tabIndex = -1;
    document.body.append(helper);
    let copied = false;
    try {
      authorizedCopy = text;
      helper.focus({ preventScroll: true });
      helper.select();
      copied = document.execCommand('copy');
    } finally {
      authorizedCopy = null;
      helper.remove();
      focused?.focus({ preventScroll: true });
    }
    if (!copied) throw new Error('Clipboard unavailable');
  }

  document.querySelectorAll('[data-copy-target]').forEach(button => {
    const label = button.querySelector('span');
    const originalLabel = label.textContent;
    let copying = false;
    button.addEventListener('click', async () => {
      if (copying) return;
      const target = document.getElementById(button.dataset.copyTarget);
      if (!target || !target.matches('[data-prompt], #full-review-prompt')) return;
      const text = target.textContent.trim();
      copying = true;
      button.setAttribute('aria-busy', 'true');
      try {
        await copyPrompt(text);
        clearTimeout(copiedTimers.get(button));
        label.textContent = messages.copied;
        button.classList.add('is-copied');
        notify(messages.copySuccess);
        copiedTimers.set(button, setTimeout(() => {
          label.textContent = originalLabel;
          button.classList.remove('is-copied');
        }, 2200));
      } catch (_) {
        notify(messages.copyError);
      } finally {
        copying = false;
        button.removeAttribute('aria-busy');
      }
    });
  });

  function selectAudience(audience, save = true) {
    if (!audienceLabels[audience]) return;
    document.querySelectorAll('[data-audience]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.audience === audience)));
    document.querySelectorAll('.application-example').forEach(example => {
      example.querySelector('.example-label').textContent = audienceLabels[audience];
      example.querySelector('.example-text').textContent = example.dataset[audience];
    });
    if (save) {
      try { localStorage.setItem('rokyAiGuideAudience', audience); } catch (_) { /* Reading stays available when storage is blocked. */ }
    }
  }
  document.querySelectorAll('[data-audience]').forEach(button => button.addEventListener('click', () => selectAudience(button.dataset.audience)));

  const themeButton = document.querySelector('.theme-toggle');
  function setTheme(theme, save = true) {
    root.dataset.theme = theme;
    themeButton.setAttribute('aria-pressed', String(theme === 'dark'));
    themeButton.setAttribute('aria-label', theme === 'dark' ? messages.light : messages.dark);
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#101725' : '#f7f8fc';
    if (save) {
      try { localStorage.setItem('rokyAiGuideTheme', theme); } catch (_) {}
    }
  }
  themeButton.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
  try {
    const savedTheme = localStorage.getItem('rokyAiGuideTheme');
    if (savedTheme === 'dark' || savedTheme === 'light') setTheme(savedTheme, false);
    const savedAudience = localStorage.getItem('rokyAiGuideAudience');
    if (audienceLabels[savedAudience]) selectAudience(savedAudience, false);
  } catch (_) {}

  const menuButton = document.querySelector('.menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  function closeMenu() {
    mobileMenu.hidden = true;
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', messages.openMenu);
  }
  menuButton.addEventListener('click', () => {
    const opening = mobileMenu.hidden;
    mobileMenu.hidden = !opening;
    menuButton.setAttribute('aria-expanded', String(opening));
    menuButton.setAttribute('aria-label', opening ? messages.closeMenu : messages.openMenu);
  });
  mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (languageMenu.open) {
      languageMenu.open = false;
      languageMenu.querySelector('summary').focus();
    } else if (!mobileMenu.hidden) {
      closeMenu();
      menuButton.focus();
    }
  });

  const reviewTabs = [...document.querySelectorAll('[role="tab"][data-review]')];
  function chooseReview(index, focus = false) {
    reviewTabs.forEach((tab, i) => {
      const active = i === index;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
    });
    if (focus) reviewTabs[index].focus();
  }
  reviewTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => chooseReview(index));
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % reviewTabs.length;
      if (event.key === 'ArrowLeft') next = (index + reviewTabs.length - 1) % reviewTabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = reviewTabs.length - 1;
      if (next !== undefined) { event.preventDefault(); chooseReview(next, true); }
    });
  });

  document.querySelectorAll('.source-inline a').forEach(link => link.addEventListener('click', () => {
    document.querySelector('.reference-section .info-details').open = true;
  }));
  document.getElementById('principle-select')?.addEventListener('change', event => {
    const target = document.getElementById(event.target.value);
    if (target) { location.hash = target.id; target.querySelector('h3')?.focus({ preventScroll: true }); }
  });

  const progress = document.getElementById('reading-progress-bar');
  const sections = [...document.querySelectorAll('.principle')];
  const tocLinks = [...document.querySelectorAll('.toc-list a')];
  let scheduled = false;
  function updateReadingPosition() {
    const scrollable = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = `${scrollable > 0 ? Math.max(0, Math.min(100, scrollY / scrollable * 100)) : 100}%`;
    let current = sections[0]?.id;
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= 180) current = section.id;
    }
    tocLinks.forEach(link => {
      if (link.hash === `#${current}`) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    scheduled = false;
  }
  function scheduleReadingUpdate() {
    if (!scheduled) { scheduled = true; requestAnimationFrame(updateReadingPosition); }
  }
  addEventListener('scroll', scheduleReadingUpdate, { passive: true });
  addEventListener('resize', scheduleReadingUpdate);
  updateReadingPosition();
})();
