export const locales = { ko: '', en: 'en/', ja: 'ja/', 'zh-CN': 'zh-cn/' };

export function localeHref(source, target) {
  return (locales[source] ? '../' : './') + locales[target];
}
