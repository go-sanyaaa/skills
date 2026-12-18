// Собственная реализация: k — отступ вдоль ребра, не радиус окружности.
const number = value => {
  if (!Number.isFinite(value)) throw new Error('Координаты должны быть конечными числами');
  return Number(value.toFixed(4));
};
const point = ([x, y]) => `${number(x)} ${number(y)}`;
const path = (d, role) => {
  if (role !== '' && role !== 'b' && role !== 'k') throw new Error('Ожидается роль b, k или пустая строка');
  return `<path${role ? ` class="${role}"` : ''} d="${d}"/>`;
};

export function shape(vertices, role = 'b') {
  if (!Array.isArray(vertices) || vertices.length < 3) throw new Error('Нужно минимум три вершины');
  for (const vertex of vertices) {
    if (!Array.isArray(vertex) || vertex.length < 2) throw new Error('Неверная вершина');
    vertex.forEach(number);
    if ((vertex[2] ?? 0) < 0) throw new Error('k не может быть отрицательным');
  }
  const corners = vertices.map(([x, y, k = 0], i) => {
    const previous = vertices[(i + vertices.length - 1) % vertices.length];
    const next = vertices[(i + 1) % vertices.length];
    const before = Math.hypot(previous[0] - x, previous[1] - y);
    const after = Math.hypot(next[0] - x, next[1] - y);
    if (!before || !after) throw new Error('Соседние вершины должны различаться');
    const offset = Math.min(k, before / 2, after / 2);
    const entry = [x + (previous[0] - x) * offset / before, y + (previous[1] - y) * offset / before];
    const exit = [x + (next[0] - x) * offset / after, y + (next[1] - y) * offset / after];
    return { entry, exit, vertex: [x, y] };
  });
  let d = `M${point(corners[0].entry)}`;
  for (const { entry, exit, vertex } of corners) {
    d += `L${point(entry)}C${point(vertex)} ${point(vertex)} ${point(exit)}`;
  }
  return path(`${d}Z`, role);
}

export function rect(x, y, width, height, k = 5, role = 'b') {
  [x, y, width, height, k].forEach(number);
  if (width <= 0 || height <= 0) throw new Error('Размеры должны быть положительными');
  return shape([[x, y, k], [x + width, y, k], [x + width, y + height, k], [x, y + height, k]], role);
}

export function head(x, y, direction, depth = 5, half = 4, role = '') {
  [x, y, depth, half].forEach(number);
  if (depth <= 0 || half <= 0) throw new Error('Размеры наконечника должны быть положительными');
  const vectors = { right: [1, 0], down: [0, 1], left: [-1, 0], up: [0, -1] };
  const vector = Object.hasOwn(vectors, direction) ? vectors[direction] : null;
  if (!vector) throw new Error('Направление: right, down, left или up');
  const [dx, dy] = vector;
  return path(`M${point([x - dx * depth - dy * half, y - dy * depth + dx * half])}L${point([x, y])}L${point([x - dx * depth + dy * half, y - dy * depth - dx * half])}`, role);
}

export function tick(a, vertex, b, role = 'k') {
  return path(`M${point(a)}L${point(vertex)}L${point(b)}`, role);
}

export function dot(x, y, radius = 1.2) {
  [x, y, radius].forEach(number);
  if (radius <= 0) throw new Error('Радиус должен быть положительным');
  return `<circle cx="${number(x)}" cy="${number(y)}" r="${number(radius)}" fill="currentColor" stroke="none"/>`;
}

export function polygon(cx, cy, radii, count, k = 0, role = 'b') {
  [cx, cy, k].forEach(number);
  if (!Number.isInteger(count) || count < 3) throw new Error('Нужно минимум три вершины');
  const values = Array.isArray(radii) ? radii : [radii];
  if (!values.length || values.some(r => !Number.isFinite(r) || r <= 0)) throw new Error('Радиусы должны быть положительными');
  return shape(Array.from({ length: count }, (_, i) => {
    const angle = -Math.PI / 2 + i * 2 * Math.PI / count;
    const radius = values[i % values.length];
    return [cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius, k];
  }), role);
}
