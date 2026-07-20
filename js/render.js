// ─── Visualizer Render Functions ─────────────────────────────

// ── Array Bar Chart (sorting, binary search, two pointers, sliding window) ──
export function renderArray(container, step, algoType) {
  const { array } = step;
  if (!array || array.length === 0) return;

  const max = Math.max(...array);
  const BAR_MAX_H = 160;

  const wrapper = document.createElement('div');
  wrapper.className = 'bars-container';

  array.forEach((val, idx) => {
    const barWrapper = document.createElement('div');
    barWrapper.className = 'bar-wrapper';

    // ── pointer label row ──
    const ptrLabel = document.createElement('div');
    ptrLabel.className = 'ptr-label';
    ptrLabel.style.height = '16px';

    if (algoType === 'binarySearch' || algoType === 'twoPointers') {
      const ptrs = [];
      if (step.left  === idx) ptrs.push({ text: 'L', cls: 'ptr-left' });
      if (step.right === idx) ptrs.push({ text: 'R', cls: 'ptr-right' });
      if (step.mid   === idx) ptrs.push({ text: 'M', cls: 'ptr-mid' });
      if (step.found === idx) ptrs.push({ text: '✓', cls: 'ptr-found' });
      if (ptrs.length > 0) {
        ptrLabel.textContent = ptrs.map(p => p.text).join('/');
        ptrLabel.classList.add(ptrs[ptrs.length - 1].cls);
      }
    } else if (algoType === 'slidingWindow') {
      const inWindow = idx >= step.windowStart && idx <= step.windowEnd;
      if (idx === step.windowStart) ptrLabel.textContent = '[';
      else if (idx === step.windowEnd) ptrLabel.textContent = ']';
      else if (inWindow) ptrLabel.textContent = '─';
    }

    barWrapper.appendChild(ptrLabel);

    // ── bar ──
    const bar = document.createElement('div');
    bar.className = 'bar';
    const h = Math.max(4, Math.round((val / max) * BAR_MAX_H));
    bar.style.height = h + 'px';

    // Determine color state
    const comparing = step.comparing ?? [];
    const swapping  = step.swapping  ?? [];
    const sorted    = step.sorted    ?? [];
    const pivot     = step.pivot     ?? [];
    const merging   = step.merging   ?? [];

    if (algoType === 'binarySearch') {
      if (step.found === idx)       bar.classList.add('found');
      else if (step.found === -2)   bar.classList.add('comparing');
      else if (step.mid   === idx)  bar.classList.add('pivot');
      else if (idx >= (step.left ?? 0) && idx <= (step.right ?? array.length - 1)) bar.classList.add('searching');
    } else if (algoType === 'twoPointers') {
      if (step.found && (idx === step.left || idx === step.right)) bar.classList.add('found');
      else if (idx === step.left)  bar.classList.add('left-ptr');
      else if (idx === step.right) bar.classList.add('right-ptr');
    } else if (algoType === 'slidingWindow') {
      const inWindow = idx >= step.windowStart && idx <= step.windowEnd;
      const isMaxWindow = step.maxStart !== null && idx >= step.maxStart && idx <= (step.maxStart + step.k - 1);
      if (step.windowEnd === step.array?.length - 1 && isMaxWindow) bar.classList.add('found');
      else if (inWindow) bar.classList.add('searching');
    } else {
      if (swapping.includes(idx))  bar.classList.add('swapping');
      else if (pivot.includes(idx)) bar.classList.add('pivot');
      else if (comparing.includes(idx)) bar.classList.add('comparing');
      else if (merging.includes(idx))   bar.classList.add('merging');
      else if (sorted.includes(idx))    bar.classList.add('sorted');
    }

    barWrapper.appendChild(bar);

    // ── value label ──
    const label = document.createElement('div');
    label.className = 'bar-label';
    label.textContent = val;
    barWrapper.appendChild(label);

    wrapper.appendChild(barWrapper);
  });

  container.innerHTML = '';
  container.appendChild(wrapper);
}

// ── Grid (BFS / DFS) ────────────────────────────────────────
export function renderGrid(container, step) {
  const { grid } = step;
  if (!grid) return;

  const outer = document.createElement('div');

  const gridEl = document.createElement('div');
  gridEl.className = 'grid-container';

  for (const row of grid) {
    const rowEl = document.createElement('div');
    rowEl.className = 'grid-row';
    for (const cell of row) {
      const cellEl = document.createElement('div');
      cellEl.className = `grid-cell ${cell.type}`;
      if (cell.type === 'start') cellEl.textContent = 'S';
      else if (cell.type === 'end') cellEl.textContent = 'E';
      rowEl.appendChild(cellEl);
    }
    gridEl.appendChild(rowEl);
  }

  outer.appendChild(gridEl);

  // Legend
  const legend = document.createElement('div');
  legend.className = 'grid-legend';
  const items = [
    { cls: 'start',    label: 'Start' },
    { cls: 'end',      label: 'End' },
    { cls: 'wall',     label: 'Wall', bg: '#0f172a', border: '#334155' },
    { cls: 'frontier', label: 'Frontier' },
    { cls: 'visited',  label: 'Visited' },
    { cls: 'path',     label: 'Path' },
  ];
  const colorMap = {
    start: '#22c55e', end: '#ef4444', frontier: '#f59e0b',
    visited: 'rgba(99,102,241,0.5)', path: '#06b6d4',
  };
  for (const { cls, label, bg, border } of items) {
    const li = document.createElement('div');
    li.className = 'legend-item';
    const dot = document.createElement('div');
    dot.className = 'legend-dot';
    dot.style.background = bg ?? colorMap[cls] ?? '#334155';
    if (border) dot.style.border = `1px solid ${border}`;
    li.appendChild(dot);
    li.appendChild(document.createTextNode(label));
    legend.appendChild(li);
  }
  outer.appendChild(legend);

  container.innerHTML = '';
  container.appendChild(outer);
}

// ── BST Tree (SVG) ──────────────────────────────────────────
const NODE_R   = 22;
const LEVEL_H  = 70;
const MIN_W    = 54;

function computeLayout(nodes, rootId) {
  const pos = new Map();
  if (rootId === null || rootId === undefined) return pos;

  // Count subtree sizes for proportional spacing
  function subtreeSize(id) {
    if (id === null || id === undefined) return 0;
    const n = nodes.get(id);
    if (!n) return 0;
    return 1 + subtreeSize(n.left) + subtreeSize(n.right);
  }

  function layout(id, x, y, spread) {
    if (id === null || id === undefined) return;
    const n = nodes.get(id);
    if (!n) return;
    pos.set(id, { x, y });
    const lSize = subtreeSize(n.left);
    const rSize = subtreeSize(n.right);
    const total = lSize + rSize + 1;
    const lSpread = total > 1 ? (spread * lSize) / total : 0;
    const rSpread = total > 1 ? (spread * rSize) / total : 0;
    if (n.left  !== null && n.left  !== undefined) layout(n.left,  x - Math.max(MIN_W, lSpread), y + LEVEL_H, lSpread);
    if (n.right !== null && n.right !== undefined) layout(n.right, x + Math.max(MIN_W, rSpread), y + LEVEL_H, rSpread);
  }

  const total = subtreeSize(rootId);
  const initSpread = Math.max(200, total * MIN_W / 2);
  layout(rootId, 0, NODE_R + 4, initSpread);
  return pos;
}

export function renderTree(container, step) {
  const { nodes, root, visiting = [], found = [], path = [], inserting = [] } = step;
  if (!nodes || nodes.size === 0) {
    container.innerHTML = '<div style="color:var(--text-muted);font-size:13px">Tree is empty — add values to start</div>';
    return;
  }

  const pos = computeLayout(nodes, root);

  // Compute bounding box
  let minX = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const { x, y } of pos.values()) {
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y > maxY) maxY = y;
  }

  const padX = NODE_R + 10;
  const padY = NODE_R + 4;
  const W = maxX - minX + padX * 2;
  const H = maxY + padY + NODE_R + 8;
  const ox = -minX + padX; // offset to shift all x coords positive

  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.setAttribute('width', Math.min(W, container.clientWidth || 600));
  svg.setAttribute('height', H);
  svg.classList.add('tree-svg');

  // Draw edges first (behind nodes)
  for (const [id, { x, y }] of pos) {
    const node = nodes.get(id);
    if (!node) continue;
    for (const childId of [node.left, node.right]) {
      if (childId === null || childId === undefined) continue;
      const cp = pos.get(childId);
      if (!cp) continue;
      const line = document.createElementNS(svgNS, 'line');
      line.setAttribute('x1', x + ox);
      line.setAttribute('y1', y);
      line.setAttribute('x2', cp.x + ox);
      line.setAttribute('y2', cp.y);
      line.classList.add('tree-edge');
      if (path.includes(childId) && path.includes(id)) line.classList.add('path');
      svg.appendChild(line);
    }
  }

  // Draw nodes
  for (const [id, { x, y }] of pos) {
    const node = nodes.get(id);
    if (!node) continue;

    const g = document.createElementNS(svgNS, 'g');
    g.setAttribute('transform', `translate(${x + ox}, ${y})`);

    const circle = document.createElementNS(svgNS, 'circle');
    circle.setAttribute('cx', 0);
    circle.setAttribute('cy', 0);
    circle.setAttribute('r', NODE_R);
    circle.classList.add('tree-node-circle');
    if (found.includes(id))      circle.classList.add('found');
    else if (inserting.includes(id)) circle.classList.add('inserting');
    else if (visiting.includes(id))  circle.classList.add('visiting');
    else if (path.includes(id))      circle.classList.add('path');

    const text = document.createElementNS(svgNS, 'text');
    text.setAttribute('x', 0);
    text.setAttribute('y', 1);
    text.classList.add('tree-node-text');
    text.textContent = node.value;

    g.appendChild(circle);
    g.appendChild(text);
    svg.appendChild(g);
  }

  container.innerHTML = '';
  container.appendChild(svg);
}

// ── Code Panel ──────────────────────────────────────────────
export function renderCode(pre, lines, activeLine) {
  pre.innerHTML = '';
  lines.forEach((lineText, idx) => {
    const div = document.createElement('div');
    div.className = 'code-line';
    if (idx === activeLine) div.classList.add('active');

    const numSpan = document.createElement('span');
    numSpan.className = 'line-num';
    numSpan.textContent = idx + 1;

    const codeSpan = document.createElement('span');
    codeSpan.className = 'line-code';
    codeSpan.innerHTML = highlight(lineText);

    div.appendChild(numSpan);
    div.appendChild(codeSpan);
    pre.appendChild(div);
  });

  // Scroll active line into view
  const activeDom = pre.querySelector('.code-line.active');
  if (activeDom) activeDom.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

// Minimal syntax highlighter (keywords only — no parser needed)
function highlight(code) {
  if (!code.trim()) return code || '&nbsp;';
  const escaped = code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  return escaped
    // Comments
    .replace(/(#.*$|\/\/.*$)/gm, '<span class="cmt">$1</span>')
    // Strings
    .replace(/(".*?"|'.*?')/g, '<span class="str">$1</span>')
    // Python keywords
    .replace(/\b(def|return|if|else|elif|while|for|in|not|and|or|None|True|False|import|from|class|self|pass|break|continue|lambda)\b/g, '<span class="kw">$1</span>')
    // JS/C++ keywords
    .replace(/\b(function|const|let|var|return|if|else|while|for|of|in|new|null|true|false|void|int|bool|auto|struct|vector|pair|queue|stack|set|map|include|using|namespace|std|public|private)\b/g, '<span class="kw">$1</span>')
    // Numbers
    .replace(/\b(\d+)\b/g, '<span class="num">$1</span>');
}
