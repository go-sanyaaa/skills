import { shape, rect, head, tick, dot, polygon } from '../assets/construction.mjs';
import { DRAWINGS, ALIASES } from '../assets/example-drawings.mjs';
import { renderPreview } from './preview.mjs';

let checks = 0;
function check(condition, message) {
  if (!condition) throw new Error(message);
  checks++;
}
function rejects(fn, message) {
  let rejected = false;
  try { fn(); } catch { rejected = true; }
  check(rejected, message);
}

check(rect(3, 3, 18, 18).includes('class="b"'), 'Нет роли силуэта');
check(tick([7, 12], [10, 15], [17, 8]).includes('class="k"'), 'Нет роли детали');
check(head(21, 12, 'right', 6, 6).includes('M15 18L21 12L15 6'), 'Неверное острие');
check(!head(21, 12, 'right').includes('C'), 'Острие не должно быть кривой');
check(dot(12, 12).includes('stroke="none"'), 'Точка должна быть залита без обводки');
check(polygon(12, 12, [9, 4], 10, 1).endsWith('Z"/>'), 'Многоугольник не замкнут');
check(!shape([[3, 3, 100], [21, 3, 100], [12, 21, 100]]).includes('NaN'), 'Отступ не ограничен');
rejects(() => shape([[3, 3], [3, 3], [21, 21]]), 'Повторная вершина должна отклоняться');
rejects(() => rect(0, 0, -1, 4), 'Отрицательный размер должен отклоняться');
rejects(() => dot(NaN, 12), 'NaN должен отклоняться');
rejects(() => head(12, 12, 'invalid'), 'Неверное направление должно отклоняться');
rejects(() => rect(3, 3, 18, 18, 5, 'invalid'), 'Неверная роль должна отклоняться');
const html = renderPreview(DRAWINGS, ALIASES, ['Window', 'Confirm', 'ArrowRight']);
check((html.match(/<svg /g) || []).length === 36, 'Неверное число образцов');
for (const size of [48, 18, 14]) check(html.includes(`width="${size}"`), `Нет размера ${size}`);
check(html.includes('fill-opacity:.2'), 'Нет активной заливки');
check(renderPreview({ '<Test>': DRAWINGS.Window }).includes('&lt;Test&gt;'), 'Имя не экранировано');
rejects(() => renderPreview(DRAWINGS, ALIASES, ['Missing']), 'Неизвестная иконка должна отклоняться');
rejects(() => renderPreview({}), 'Пустой набор должен отклоняться');
rejects(() => renderPreview(DRAWINGS, { Broken: 'Missing' }, ['Broken']), 'Сломанный псевдоним должен отклоняться');
console.log(`Проверок пройдено: ${checks}`);
