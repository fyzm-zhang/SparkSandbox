type Box = { x: number; y: number; width: number; height: number };
type Point = { x: number; y: number };
type Obstacle = { box: Box; segments?: [Point, Point][]; embeddedParent?: Element | null };
export type DiagramNote = { text: string; color: string };

const originals = new WeakMap<SVGTextElement, { transform: string | null; visibility: string | null }>();
const GAP = 4;

function matrixInRoot(root: SVGSVGElement, element: SVGGraphicsElement): DOMMatrix | null {
  const rootMatrix = root.getScreenCTM();
  const elementMatrix = element.getScreenCTM();
  return rootMatrix && elementMatrix ? rootMatrix.inverse().multiply(elementMatrix) : null;
}

function pointInRoot(x: number, y: number, matrix: DOMMatrix): Point {
  return { x: matrix.a * x + matrix.c * y + matrix.e, y: matrix.b * x + matrix.d * y + matrix.f };
}

function rootBox(box: DOMRect, matrix: DOMMatrix): Box {
  const points = [
    pointInRoot(box.x, box.y, matrix), pointInRoot(box.x + box.width, box.y, matrix),
    pointInRoot(box.x, box.y + box.height, matrix), pointInRoot(box.x + box.width, box.y + box.height, matrix),
  ];
  const xs = points.map((p) => p.x);
  const ys = points.map((p) => p.y);
  return { x: Math.min(...xs), y: Math.min(...ys), width: Math.max(...xs) - Math.min(...xs), height: Math.max(...ys) - Math.min(...ys) };
}

function expand(box: Box, margin: number): Box {
  return { x: box.x - margin, y: box.y - margin, width: box.width + margin * 2, height: box.height + margin * 2 };
}

function overlaps(a: Box, b: Box): boolean {
  return a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y;
}

function segmentHits(a: Point, b: Point, box: Box): boolean {
  let low = 0;
  let high = 1;
  for (const [start, delta, min, max] of [
    [a.x, b.x - a.x, box.x, box.x + box.width],
    [a.y, b.y - a.y, box.y, box.y + box.height],
  ]) {
    if (Math.abs(delta) < 0.00001) {
      if (start < min || start > max) return false;
    } else {
      const t1 = (min - start) / delta;
      const t2 = (max - start) / delta;
      low = Math.max(low, Math.min(t1, t2));
      high = Math.min(high, Math.max(t1, t2));
      if (low > high) return false;
    }
  }
  return true;
}

function inheritedAttribute(element: Element, name: string): string | null {
  return element.closest(`[${name}]`)?.getAttribute(name) ?? null;
}

function collectObstacles(svg: SVGSVGElement, view: Box): Obstacle[] {
  const obstacles: Obstacle[] = [];
  const shapes = svg.querySelectorAll<SVGGeometryElement>('rect, line, circle, ellipse, path, polygon, polyline');
  for (const shape of shapes) {
    if (shape.closest('defs, clipPath, mask, marker') || shape.classList.contains('experiment-flow') ||
        inheritedAttribute(shape, 'display') === 'none' || inheritedAttribute(shape, 'visibility') === 'hidden' ||
        inheritedAttribute(shape, 'opacity') === '0') continue;
    try {
      const matrix = matrixInRoot(svg, shape);
      if (!matrix) continue;
      const box = rootBox(shape.getBBox(), matrix);
      const fill = inheritedAttribute(shape, 'fill') ?? 'black';
      const stroke = inheritedAttribute(shape, 'stroke');
      const tag = shape.tagName.toLowerCase();
      const filled = fill !== 'none' && fill !== 'transparent' && tag !== 'line' && tag !== 'polyline' &&
        (tag !== 'path' || /[zZ]/.test(shape.getAttribute('d') ?? ''));
      // 大面积底色是画布背景，文字可以放在底色上。
      if (tag === 'rect' && filled && box.width * box.height > view.width * view.height * 0.22) continue;
      if (filled && box.width > 0 && box.height > 0) {
        const embeddedParent = ['rect', 'circle', 'ellipse'].includes(tag) ? shape.parentElement : undefined;
        obstacles.push({ box, embeddedParent });
        continue;
      }
      if (!stroke || stroke === 'none') continue;
      const length = shape.getTotalLength();
      if (!Number.isFinite(length) || length <= 0) continue;
      const count = tag === 'line' ? 1 : Math.max(2, Math.min(160, Math.ceil(length / 8)));
      const segments: [Point, Point][] = [];
      const strokeWidth = Number(inheritedAttribute(shape, 'stroke-width') ?? 1);
      let previous = shape.getPointAtLength(0);
      for (let i = 1; i <= count; i++) {
        const next = shape.getPointAtLength(length * i / count);
        segments.push([pointInRoot(previous.x, previous.y, matrix), pointInRoot(next.x, next.y, matrix)]);
        previous = next;
      }
      obstacles.push({ box: expand(box, Math.max(1, strokeWidth / 2)), segments });
    } catch {
      // 某些浏览器无法测量尚未显示的 SVG 元素。
    }
  }
  return obstacles;
}

function isEmbeddedOrScale(text: SVGTextElement): boolean {
  if (text.closest('[data-diagram-fixed]')) return true;
  const content = text.textContent?.trim() ?? '';
  const fill = (inheritedAttribute(text, 'fill') ?? '').toLowerCase().replace(/\s/g, '');
  // 块内白字和坐标刻度需要保持与图形的对应位置。
  return ['#fff', '#ffffff', 'white', 'rgb(255,255,255)'].includes(fill) || /^[-+−]?\d+(\.\d+)?$/.test(content);
}

function isCenteredInShape(text: Box, parent: Element | null, obstacles: Obstacle[]): boolean {
  return obstacles.some(({ box, embeddedParent }) => {
    if (!parent || embeddedParent !== parent || text.x < box.x + 1 || text.y < box.y + 1 ||
        text.x + text.width > box.x + box.width - 1 || text.y + text.height > box.y + box.height - 1) return false;
    const dx = Math.abs(text.x + text.width / 2 - box.x - box.width / 2);
    const dy = Math.abs(text.y + text.height / 2 - box.y - box.height / 2);
    return dx <= box.width * 0.22 && dy <= box.height * 0.22;
  });
}

function setAttributeOrRemove(element: Element, name: string, value: string | null): void {
  if (element.getAttribute(name) === value) return;
  if (value === null) element.removeAttribute(name);
  else element.setAttribute(name, value);
}

/** 为说明文字寻找避开图形和其他文字的位置。放不下时移到画布下方。 */
export function arrangeDiagramLabels(container: HTMLElement): DiagramNote[] {
  const notes: DiagramNote[] = [];
  const diagrams = Array.from(container.querySelectorAll<SVGSVGElement>('svg[viewBox]'))
    .filter((svg) => !svg.classList.contains('lucide') && !svg.parentElement?.closest('svg'));
  for (const svg of diagrams) {
    const view = svg.viewBox.baseVal;
    if (!view.width || !view.height) continue;
    const texts = Array.from(svg.querySelectorAll<SVGTextElement>('text')).filter((text) => !text.closest('defs, clipPath'));
    for (const text of texts) {
      let original = originals.get(text);
      if (!original) {
        original = { transform: text.getAttribute('transform'), visibility: text.getAttribute('visibility') };
        originals.set(text, original);
      }
      setAttributeOrRemove(text, 'transform', original.transform);
      setAttributeOrRemove(text, 'visibility', original.visibility);
    }
    const obstacles = collectObstacles(svg, view);
    const placed: Box[] = [];
    const movable: { text: SVGTextElement; box: Box; inverse: DOMMatrix | null }[] = [];
    const centered: typeof movable = [];
    for (const text of texts) {
      try {
        const matrix = matrixInRoot(svg, text);
        if (!matrix) continue;
        const box = rootBox(text.getBBox(), matrix);
        if (isEmbeddedOrScale(text)) placed.push(expand(box, GAP));
        else {
          const parent = text.parentElement as unknown as SVGGraphicsElement | null;
          const parentMatrix = parent && matrixInRoot(svg, parent);
          const item = { text, box, inverse: parentMatrix?.inverse() ?? null };
          if (isCenteredInShape(box, text.parentElement, obstacles)) centered.push(item);
          else movable.push(item);
        }
      } catch { /* 跳过不可测量的文字。 */ }
    }
    for (const item of centered) {
      const padded = expand(item.box, GAP);
      if (placed.some((p) => overlaps(padded, p))) movable.push(item);
      else placed.push(padded);
    }
    const changes: { text: SVGTextElement; transform?: string; hidden?: boolean }[] = [];
    for (const { text, box, inverse } of movable) {
      try {
        if (!box.width || !box.height) continue;
        const offsets: Point[] = [{ x: 0, y: 0 }];
        for (const distance of [12, 24, 40, 60, 84, 112, 144]) {
          for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0], [-1, -1], [1, -1], [-1, 1], [1, 1]]) {
            offsets.push({ x: dx * distance, y: dy * distance });
          }
        }
        const offset = offsets.find(({ x, y }) => {
          const candidate = { ...box, x: box.x + x, y: box.y + y };
          const padded = expand(candidate, GAP);
          if (padded.x < view.x || padded.y < view.y || padded.x + padded.width > view.x + view.width ||
              padded.y + padded.height > view.y + view.height || placed.some((p) => overlaps(padded, p))) return false;
          return !obstacles.some((obstacle) => overlaps(padded, obstacle.box) &&
            (!obstacle.segments || obstacle.segments.some(([a, b]) => segmentHits(a, b, padded))));
        });
        if (!offset) {
          const content = text.textContent?.replace(/\s+/g, ' ').trim();
          const fill = inheritedAttribute(text, 'fill') ?? '';
          if (content) notes.push({ text: content, color: /^#[\da-f]{3,8}$/i.test(fill) ? fill : '#334155' });
          changes.push({ text, hidden: true });
          continue;
        }
        if ((offset.x || offset.y) && inverse) {
            const dx = inverse.a * offset.x + inverse.c * offset.y;
            const dy = inverse.b * offset.x + inverse.d * offset.y;
            const original = originals.get(text)?.transform;
            changes.push({ text, transform: `translate(${dx} ${dy})${original ? ` ${original}` : ''}` });
        }
        placed.push(expand({ ...box, x: box.x + offset.x, y: box.y + offset.y }, GAP));
      } catch { /* 保留浏览器无法测量的文字。 */ }
    }
    for (const change of changes) {
      if (change.hidden) change.text.setAttribute('visibility', 'hidden');
      else if (change.transform) change.text.setAttribute('transform', change.transform);
    }
  }
  return notes;
}
