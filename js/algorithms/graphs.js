// ─── Graph / Grid Algorithm Step Generators ──────────────────
// Grid cells: 'empty' | 'wall' | 'start' | 'end' | 'visited' | 'frontier' | 'path'
// Step shape: { grid (2D array of cell states), queue/stack snapshot, description, codeLine }

function cloneGrid(grid) {
  return grid.map(row => row.map(cell => ({ ...cell })));
}

function getNeighbors(grid, row, col, rows, cols) {
  const dirs = [[-1,0],[1,0],[0,-1],[0,1]]; // up, down, left, right
  return dirs
    .map(([dr, dc]) => [row + dr, col + dc])
    .filter(([r, c]) => r >= 0 && r < rows && c >= 0 && c < cols && grid[r][c].type !== 'wall');
}

// Build a default grid with start and end positions
export function makeDefaultGrid(rows = 10, cols = 16) {
  const grid = [];
  for (let r = 0; r < rows; r++) {
    const row = [];
    for (let c = 0; c < cols; c++) {
      row.push({ type: 'empty', r, c });
    }
    grid.push(row);
  }
  grid[Math.floor(rows/2)][1].type = 'start';
  grid[Math.floor(rows/2)][cols - 2].type = 'end';
  // Add a small wall
  const wallCol = Math.floor(cols / 2);
  for (let r = 1; r < rows - 2; r++) {
    grid[r][wallCol].type = 'wall';
  }
  return grid;
}

// ── BFS ──────────────────────────────────────────────────────
export function bfs(inputGrid) {
  const rows = inputGrid.length;
  const cols = inputGrid[0].length;
  const grid = cloneGrid(inputGrid);
  const steps = [];

  let startCell = null, endCell = null;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c].type === 'start') startCell = [r, c];
      if (grid[r][c].type === 'end')   endCell   = [r, c];
    }
  }

  const visited = new Set();
  const parent  = new Map();
  const queue   = [startCell];
  const key     = ([r, c]) => `${r},${c}`;
  visited.add(key(startCell));

  steps.push({
    grid: cloneGrid(grid),
    queue: [...queue],
    description: `BFS starts. Enqueue start cell (${startCell[0]},${startCell[1]}). Uses a FIFO queue — explores level by level.`,
    codeLine: 0,
  });

  let found = false;

  while (queue.length > 0) {
    const current = queue.shift();
    const [cr, cc] = current;

    if (current[0] !== startCell[0] || current[1] !== startCell[1]) {
      if (grid[cr][cc].type !== 'end') grid[cr][cc].type = 'visited';
    }

    steps.push({
      grid: cloneGrid(grid),
      queue: [...queue],
      description: `Dequeue (${cr},${cc}). Queue length: ${queue.length}. Exploring neighbors...`,
      codeLine: 3,
    });

    if (cr === endCell[0] && cc === endCell[1]) {
      found = true;
      break;
    }

    for (const [nr, nc] of getNeighbors(grid, cr, cc, rows, cols)) {
      if (!visited.has(key([nr, nc]))) {
        visited.add(key([nr, nc]));
        parent.set(key([nr, nc]), current);
        if (grid[nr][nc].type !== 'end') grid[nr][nc].type = 'frontier';
        queue.push([nr, nc]);
        steps.push({
          grid: cloneGrid(grid),
          queue: [...queue],
          description: `Enqueue neighbor (${nr},${nc}). Queue: ${queue.length} cells.`,
          codeLine: 5,
        });
      }
    }
  }

  if (found) {
    // Reconstruct path
    const path = [];
    let cur = endCell;
    while (cur) {
      path.unshift(cur);
      cur = parent.get(key(cur));
    }
    for (const [r, c] of path) {
      if (grid[r][c].type !== 'start' && grid[r][c].type !== 'end') {
        grid[r][c].type = 'path';
      }
    }
    steps.push({
      grid: cloneGrid(grid),
      queue: [],
      description: `Path found! Length: ${path.length} cells. BFS guarantees the SHORTEST path.`,
      codeLine: -1,
    });
  } else {
    steps.push({
      grid: cloneGrid(grid),
      queue: [],
      description: 'No path found — end is unreachable.',
      codeLine: -1,
    });
  }

  return steps;
}

// ── DFS ──────────────────────────────────────────────────────
export function dfs(inputGrid) {
  const rows = inputGrid.length;
  const cols = inputGrid[0].length;
  const grid = cloneGrid(inputGrid);
  const steps = [];

  let startCell = null, endCell = null;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c].type === 'start') startCell = [r, c];
      if (grid[r][c].type === 'end')   endCell   = [r, c];
    }
  }

  const visited = new Set();
  const parent  = new Map();
  const stack   = [startCell];
  const key     = ([r, c]) => `${r},${c}`;

  steps.push({
    grid: cloneGrid(grid),
    stack: [...stack],
    description: `DFS starts. Push start cell (${startCell[0]},${startCell[1]}) onto stack. Explores as deep as possible before backtracking.`,
    codeLine: 0,
  });

  let found = false;

  while (stack.length > 0) {
    const current = stack.pop();
    const [cr, cc] = current;

    if (visited.has(key(current))) continue;
    visited.add(key(current));

    if (grid[cr][cc].type !== 'start' && grid[cr][cc].type !== 'end') {
      grid[cr][cc].type = 'visited';
    }

    steps.push({
      grid: cloneGrid(grid),
      stack: [...stack],
      description: `Pop (${cr},${cc}) from stack. Stack size: ${stack.length}. Exploring...`,
      codeLine: 3,
    });

    if (cr === endCell[0] && cc === endCell[1]) {
      found = true;
      break;
    }

    for (const [nr, nc] of getNeighbors(grid, cr, cc, rows, cols)) {
      if (!visited.has(key([nr, nc]))) {
        parent.set(key([nr, nc]), current);
        if (grid[nr][nc].type !== 'end') grid[nr][nc].type = 'frontier';
        stack.push([nr, nc]);
        steps.push({
          grid: cloneGrid(grid),
          stack: [...stack],
          description: `Push neighbor (${nr},${nc}) onto stack. Stack size: ${stack.length}.`,
          codeLine: 5,
        });
      }
    }
  }

  if (found) {
    const path = [];
    let cur = endCell;
    const k = ([r, c]) => `${r},${c}`;
    while (cur) {
      path.unshift(cur);
      cur = parent.get(k(cur));
    }
    for (const [r, c] of path) {
      if (grid[r][c].type !== 'start' && grid[r][c].type !== 'end') {
        grid[r][c].type = 'path';
      }
    }
    steps.push({
      grid: cloneGrid(grid),
      stack: [],
      description: `Path found! Length: ${path.length} cells. Note: DFS does NOT guarantee the shortest path.`,
      codeLine: -1,
    });
  } else {
    steps.push({
      grid: cloneGrid(grid),
      stack: [],
      description: 'No path found — end is unreachable.',
      codeLine: -1,
    });
  }

  return steps;
}
