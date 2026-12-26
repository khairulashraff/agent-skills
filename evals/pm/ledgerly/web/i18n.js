let messages = {};

export async function loadLocale(locale) {
  messages = await (await fetch(`/locales/${locale}.json`)).json();
}

export function t(key, vars = {}) {
  const text = key.split('.').reduce((node, part) => node?.[part], messages) ?? key;
  return text.replace(/\{\{(\w+)\}\}/g, (_, name) => vars[name] ?? '');
}
