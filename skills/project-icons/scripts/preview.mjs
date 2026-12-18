import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

export function renderPreview(drawings, aliases = {}, requested = []) {
  if (!drawings || typeof drawings !== 'object' || Array.isArray(drawings)) throw new Error('Нужен словарь DRAWINGS');
  if (!aliases || typeof aliases !== 'object' || Array.isArray(aliases)) throw new Error('ALIASES должен быть словарём');
  const names = requested.length ? requested : Object.keys(drawings);
  if (!names.length) throw new Error('Нет рисунков для предпросмотра');
  const rows = names.map(name => {
    const target = Object.hasOwn(aliases, name) ? aliases[name] : name;
    if (!Object.hasOwn(drawings, target) || typeof drawings[target] !== 'string' || !drawings[target].trim()) {
      throw new Error(`Не найден рисунок: ${name}`);
    }
    const markup = drawings[target];
    // Это не санитайзер. Модуль уже выполнен: допускается только доверенный вход.
    const svg = size => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${markup}</svg>`;
    return `<article><h2>${escape(name)}</h2>${['light', 'dark'].map(theme => `<section class="${theme}" aria-label="${theme}">${[false, true].map(active => `<div class="samples${active ? ' active' : ''}"><span>${active ? 'Активная' : 'Обычная'}</span>${[48, 18, 14].map(size => `<figure>${svg(size)}<figcaption>${size} px</figcaption></figure>`).join('')}</div>`).join('')}</section>`).join('')}</article>`;
  });
  return `<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Проверка иконок</title><style>
body{font-family:system-ui,sans-serif;margin:24px;background:#eee;color:#222}main{max-width:900px;margin:auto}h1{font-size:1.4rem}h2{font-size:1rem}article{margin:24px 0}section{padding:12px;border-radius:8px;margin:8px 0}.light{background:#fff;color:#252525}.dark{background:#191919;color:#eee}.samples{display:flex;align-items:center;gap:24px;flex-wrap:wrap;min-height:100px}.samples>span{width:100px;font-size:.85rem}figure{margin:8px 0;min-width:56px;text-align:center}figcaption{font-size:.75rem;margin-top:8px;opacity:.7}svg{display:inline-block;vertical-align:middle}.active .b{fill:currentColor;fill-opacity:.2}.k{fill:none}
</style><main><h1>Проверка собственных иконок</h1><p>Сравните массу, читаемость и заливку силуэта. Автоматическая генерация не заменяет визуальную проверку.</p>${rows.join('')}</main></html>`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    const [input, output, ...names] = process.argv.slice(2);
    if (!input || !output) throw new Error('Использование: node preview.mjs drawings.mjs output.html [Name ...]');
    const { DRAWINGS, ALIASES = {} } = await import(pathToFileURL(resolve(input)).href);
    const html = renderPreview(DRAWINGS, ALIASES, names);
    writeFileSync(resolve(output), html, { encoding: 'utf8', flag: 'wx' });
    console.log(resolve(output));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
