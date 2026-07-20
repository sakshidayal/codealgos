// ═══════════════════════════════════════════════════════════════
//  DSA Visualizer — Single-file bundle (no ES modules needed)
// ═══════════════════════════════════════════════════════════════

// ─── Sorting Algorithms ───────────────────────────────────────
function makeSortStep(array, opts = {}) {
  return {
    array:       [...array],
    comparing:   opts.comparing  ?? [],
    swapping:    opts.swapping   ?? [],
    sorted:      opts.sorted     ?? [],
    pivot:       opts.pivot      ?? [],
    merging:     opts.merging    ?? [],
    description: opts.description ?? '',
    codeLine:    opts.codeLine   ?? -1,
  };
}

function bubbleSort(inputArr) {
  const arr = [...inputArr], steps = [], n = arr.length;
  const sortedIdxs = new Set();
  steps.push(makeSortStep(arr, { description: 'Starting Bubble Sort. Repeatedly compare adjacent elements and swap if out of order.', codeLine: 0 }));
  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - i - 1; j++) {
      steps.push(makeSortStep(arr, { comparing: [j, j+1], sorted: [...sortedIdxs], description: `Compare arr[${j}]=${arr[j]} and arr[${j+1}]=${arr[j+1]}`, codeLine: 3 }));
      if (arr[j] > arr[j+1]) {
        [arr[j], arr[j+1]] = [arr[j+1], arr[j]]; swapped = true;
        steps.push(makeSortStep(arr, { swapping: [j, j+1], sorted: [...sortedIdxs], description: `Swap → [${arr.join(', ')}]`, codeLine: 5 }));
      }
    }
    sortedIdxs.add(n - 1 - i);
    if (!swapped) { for (let k = 0; k < n; k++) sortedIdxs.add(k); break; }
  }
  sortedIdxs.add(0);
  steps.push(makeSortStep(arr, { sorted: [...sortedIdxs], description: `Done! [${arr.join(', ')}]`, codeLine: -1 }));
  return steps;
}

function selectionSort(inputArr) {
  const arr = [...inputArr], steps = [], n = arr.length;
  const sortedIdxs = new Set();
  steps.push(makeSortStep(arr, { description: 'Selection Sort: find minimum each pass and place it at the front.', codeLine: 0 }));
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    steps.push(makeSortStep(arr, { pivot: [minIdx], sorted: [...sortedIdxs], description: `Pass ${i+1}: min candidate is arr[${i}]=${arr[i]}`, codeLine: 2 }));
    for (let j = i + 1; j < n; j++) {
      steps.push(makeSortStep(arr, { comparing: [minIdx, j], sorted: [...sortedIdxs], description: `Compare arr[${j}]=${arr[j]} with min arr[${minIdx}]=${arr[minIdx]}`, codeLine: 3 }));
      if (arr[j] < arr[minIdx]) { minIdx = j; steps.push(makeSortStep(arr, { pivot: [minIdx], sorted: [...sortedIdxs], description: `New min: arr[${minIdx}]=${arr[minIdx]}`, codeLine: 4 })); }
    }
    if (minIdx !== i) { [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]]; steps.push(makeSortStep(arr, { swapping: [i, minIdx], sorted: [...sortedIdxs], description: `Swap min ${arr[i]} into position ${i}`, codeLine: 6 })); }
    sortedIdxs.add(i);
  }
  sortedIdxs.add(n - 1);
  steps.push(makeSortStep(arr, { sorted: [...sortedIdxs], description: `Done! [${arr.join(', ')}]`, codeLine: -1 }));
  return steps;
}

function insertionSort(inputArr) {
  const arr = [...inputArr], steps = [], n = arr.length;
  steps.push(makeSortStep(arr, { sorted: [0], description: 'Insertion Sort: build sorted portion left to right.', codeLine: 0 }));
  for (let i = 1; i < n; i++) {
    const key = arr[i]; let j = i - 1;
    steps.push(makeSortStep(arr, { comparing: [i], sorted: Array.from({length: i}, (_, k) => k), description: `Pick arr[${i}]=${key} — insert into sorted portion`, codeLine: 1 }));
    while (j >= 0 && arr[j] > key) {
      steps.push(makeSortStep(arr, { comparing: [j, j+1], sorted: Array.from({length: i}, (_, k) => k), description: `arr[${j}]=${arr[j]} > ${key}, shift right`, codeLine: 3 }));
      arr[j+1] = arr[j]; j--;
    }
    arr[j+1] = key;
    steps.push(makeSortStep(arr, { swapping: [j+1], sorted: Array.from({length: i+1}, (_, k) => k), description: `Place ${key} at position ${j+1} → [${arr.join(', ')}]`, codeLine: 5 }));
  }
  steps.push(makeSortStep(arr, { sorted: Array.from({length: n}, (_, k) => k), description: `Done! [${arr.join(', ')}]`, codeLine: -1 }));
  return steps;
}

function mergeSort(inputArr) {
  const arr = [...inputArr], steps = [];
  steps.push(makeSortStep(arr, { description: 'Merge Sort: recursively split in half, merge sorted halves.', codeLine: 0 }));
  function merge(array, left, mid, right) {
    const L = array.slice(left, mid+1), R = array.slice(mid+1, right+1);
    let i = 0, j = 0, k = left;
    while (i < L.length && j < R.length) {
      steps.push(makeSortStep(array, { comparing: [left+i, mid+1+j], merging: Array.from({length: right-left+1}, (_, x) => left+x), description: `Merge: compare ${L[i]} and ${R[j]}`, codeLine: 7 }));
      if (L[i] <= R[j]) array[k++] = L[i++]; else array[k++] = R[j++];
      steps.push(makeSortStep(array, { swapping: [k-1], merging: Array.from({length: right-left+1}, (_, x) => left+x), description: `Place ${array[k-1]} at index ${k-1}`, codeLine: 9 }));
    }
    while (i < L.length) array[k++] = L[i++];
    while (j < R.length) array[k++] = R[j++];
  }
  function sort(array, left, right) {
    if (left >= right) return;
    const mid = Math.floor((left+right)/2);
    steps.push(makeSortStep(array, { comparing: Array.from({length: right-left+1}, (_, x) => left+x), description: `Split [${array.slice(left,right+1).join(', ')}] at mid=${mid}`, codeLine: 3 }));
    sort(array, left, mid); sort(array, mid+1, right); merge(array, left, mid, right);
  }
  sort(arr, 0, arr.length - 1);
  steps.push(makeSortStep(arr, { sorted: Array.from({length: arr.length}, (_, k) => k), description: `Done! [${arr.join(', ')}]`, codeLine: -1 }));
  return steps;
}

function quickSort(inputArr) {
  const arr = [...inputArr], steps = [];
  const sortedIdxs = new Set();
  steps.push(makeSortStep(arr, { description: 'Quick Sort: pick pivot, partition, recurse on each side.', codeLine: 0 }));
  function partition(array, low, high) {
    const pivotVal = array[high]; let i = low - 1;
    steps.push(makeSortStep(array, { pivot: [high], sorted: [...sortedIdxs], description: `Pivot = ${pivotVal}. Partitioning [${low}..${high}]`, codeLine: 2 }));
    for (let j = low; j < high; j++) {
      steps.push(makeSortStep(array, { pivot: [high], comparing: [j], sorted: [...sortedIdxs], description: `arr[${j}]=${array[j]} vs pivot=${pivotVal}`, codeLine: 4 }));
      if (array[j] <= pivotVal) {
        i++; [array[i], array[j]] = [array[j], array[i]];
        steps.push(makeSortStep(array, { pivot: [high], swapping: [i, j], sorted: [...sortedIdxs], description: `${array[j]} ≤ pivot, swap arr[${i}] and arr[${j}]`, codeLine: 6 }));
      }
    }
    [array[i+1], array[high]] = [array[high], array[i+1]];
    sortedIdxs.add(i+1);
    steps.push(makeSortStep(array, { swapping: [i+1, high], sorted: [...sortedIdxs], description: `Pivot ${pivotVal} placed at final position ${i+1}`, codeLine: 8 }));
    return i+1;
  }
  function sort(array, low, high) {
    if (low < high) { const pi = partition(array, low, high); sort(array, low, pi-1); sort(array, pi+1, high); }
    else if (low === high) sortedIdxs.add(low);
  }
  sort(arr, 0, arr.length - 1);
  steps.push(makeSortStep(arr, { sorted: Array.from({length: arr.length}, (_, k) => k), description: `Done! [${arr.join(', ')}]`, codeLine: -1 }));
  return steps;
}

// ─── Search Algorithms ────────────────────────────────────────
function binarySearch(sortedArr, target) {
  const arr = [...sortedArr].sort((a, b) => a - b), steps = [];
  let left = 0, right = arr.length - 1;
  steps.push({ array: [...arr], left, right, mid: -1, found: -1, target, description: `Binary Search for ${target}. left=${left}, right=${right}.`, codeLine: 0 });
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    steps.push({ array: [...arr], left, right, mid, found: -1, target, description: `mid=${mid}. Check arr[${mid}]=${arr[mid]}`, codeLine: 3 });
    if (arr[mid] === target) { steps.push({ array: [...arr], left, right, mid, found: mid, target, description: `Found ${target} at index ${mid}!`, codeLine: 4 }); return steps; }
    else if (arr[mid] < target) { steps.push({ array: [...arr], left, right, mid, found: -1, target, description: `arr[${mid}]=${arr[mid]} < ${target} → search right. left=${mid+1}`, codeLine: 6 }); left = mid + 1; }
    else { steps.push({ array: [...arr], left, right, mid, found: -1, target, description: `arr[${mid}]=${arr[mid]} > ${target} → search left. right=${mid-1}`, codeLine: 8 }); right = mid - 1; }
  }
  steps.push({ array: [...arr], left, right, mid: -1, found: -2, target, description: `${target} not found.`, codeLine: 10 });
  return steps;
}

function twoPointers(inputArr, target) {
  const arr = [...inputArr].sort((a, b) => a - b), steps = [];
  let left = 0, right = arr.length - 1;
  steps.push({ array: [...arr], left, right, found: false, target, sum: null, description: `Two Pointers: find pair summing to ${target}. left=0, right=${right}.`, codeLine: 0 });
  while (left < right) {
    const sum = arr[left] + arr[right];
    steps.push({ array: [...arr], left, right, found: false, target, sum, description: `arr[${left}]=${arr[left]} + arr[${right}]=${arr[right]} = ${sum} (target=${target})`, codeLine: 3 });
    if (sum === target) { steps.push({ array: [...arr], left, right, found: true, target, sum, description: `Found pair! ${arr[left]} + ${arr[right]} = ${target}`, codeLine: 4 }); return steps; }
    else if (sum < target) { steps.push({ array: [...arr], left, right, found: false, target, sum, description: `Sum ${sum} < ${target} → move left pointer right`, codeLine: 6 }); left++; }
    else { steps.push({ array: [...arr], left, right, found: false, target, sum, description: `Sum ${sum} > ${target} → move right pointer left`, codeLine: 8 }); right--; }
  }
  steps.push({ array: [...arr], left, right, found: false, target, sum: null, description: `No pair found that sums to ${target}.`, codeLine: 10 });
  return steps;
}

function slidingWindow(inputArr, k) {
  const arr = [...inputArr], steps = [], n = arr.length;
  let currentSum = 0, maxSum = -Infinity, maxStart = 0;
  steps.push({ array: [...arr], windowStart: 0, windowEnd: -1, currentSum: 0, maxSum: -Infinity, maxStart: -1, k, description: `Sliding Window: max subarray sum of size k=${k}.`, codeLine: 0 });
  for (let i = 0; i < k; i++) {
    currentSum += arr[i];
    steps.push({ array: [...arr], windowStart: 0, windowEnd: i, currentSum, maxSum, maxStart: 0, k, description: `Add arr[${i}]=${arr[i]} to window. Sum=${currentSum}`, codeLine: 2 });
  }
  maxSum = currentSum;
  steps.push({ array: [...arr], windowStart: 0, windowEnd: k-1, currentSum, maxSum, maxStart: 0, k, description: `Initial window [0..${k-1}] sum=${currentSum}. Current max.`, codeLine: 4 });
  for (let i = k; i < n; i++) {
    currentSum += arr[i] - arr[i-k];
    steps.push({ array: [...arr], windowStart: i-k+1, windowEnd: i, currentSum, maxSum, maxStart, k, description: `Slide: add ${arr[i]}, remove ${arr[i-k]}. Sum=${currentSum}`, codeLine: 6 });
    if (currentSum > maxSum) {
      maxSum = currentSum; maxStart = i-k+1;
      steps.push({ array: [...arr], windowStart: i-k+1, windowEnd: i, currentSum, maxSum, maxStart, k, description: `New max! Sum=${maxSum} at window [${maxStart}..${i}]`, codeLine: 8 });
    }
  }
  steps.push({ array: [...arr], windowStart: maxStart, windowEnd: maxStart+k-1, currentSum: maxSum, maxSum, maxStart, k, description: `Done! Max sum=${maxSum} in window [${maxStart}..${maxStart+k-1}]`, codeLine: -1 });
  return steps;
}

// ─── Graph / Grid Algorithms ──────────────────────────────────
function cloneGrid(grid) { return grid.map(row => row.map(cell => ({ ...cell }))); }

function getGridNeighbors(grid, row, col) {
  const rows = grid.length, cols = grid[0].length;
  return [[-1,0],[1,0],[0,-1],[0,1]]
    .map(([dr,dc]) => [row+dr, col+dc])
    .filter(([r,c]) => r>=0 && r<rows && c>=0 && c<cols && grid[r][c].type !== 'wall');
}

function makeDefaultGrid(rows = 10, cols = 16) {
  const grid = Array.from({length: rows}, (_, r) => Array.from({length: cols}, (_, c) => ({ type: 'empty', r, c })));
  grid[Math.floor(rows/2)][1].type = 'start';
  grid[Math.floor(rows/2)][cols-2].type = 'end';
  const wallCol = Math.floor(cols/2);
  for (let r = 1; r < rows - 2; r++) grid[r][wallCol].type = 'wall';
  return grid;
}

function bfsAlgo(inputGrid) {
  const rows = inputGrid.length, cols = inputGrid[0].length;
  const grid = cloneGrid(inputGrid), steps = [];
  let startCell = null, endCell = null;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    if (grid[r][c].type === 'start') startCell = [r,c];
    if (grid[r][c].type === 'end')   endCell   = [r,c];
  }
  const visited = new Set(), parent = new Map(), queue = [startCell];
  const key = ([r,c]) => `${r},${c}`;
  visited.add(key(startCell));
  steps.push({ grid: cloneGrid(grid), description: `BFS: enqueue start (${startCell[0]},${startCell[1]}). Uses FIFO queue — explores level by level.`, codeLine: 0 });
  let found = false;
  while (queue.length > 0) {
    const current = queue.shift(); const [cr,cc] = current;
    if (grid[cr][cc].type !== 'start' && grid[cr][cc].type !== 'end') grid[cr][cc].type = 'visited';
    steps.push({ grid: cloneGrid(grid), description: `Dequeue (${cr},${cc}). Queue size: ${queue.length}. Exploring neighbors...`, codeLine: 3 });
    if (cr === endCell[0] && cc === endCell[1]) { found = true; break; }
    for (const [nr,nc] of getGridNeighbors(grid, cr, cc)) {
      if (!visited.has(key([nr,nc]))) {
        visited.add(key([nr,nc])); parent.set(key([nr,nc]), current);
        if (grid[nr][nc].type !== 'end') grid[nr][nc].type = 'frontier';
        queue.push([nr,nc]);
        steps.push({ grid: cloneGrid(grid), description: `Enqueue neighbor (${nr},${nc}). Queue: ${queue.length} cells.`, codeLine: 5 });
      }
    }
  }
  if (found) {
    const path = []; let cur = endCell;
    while (cur) { path.unshift(cur); cur = parent.get(key(cur)); }
    for (const [r,c] of path) if (grid[r][c].type !== 'start' && grid[r][c].type !== 'end') grid[r][c].type = 'path';
    steps.push({ grid: cloneGrid(grid), description: `Path found! Length: ${path.length} cells. BFS guarantees the SHORTEST path.`, codeLine: -1 });
  } else {
    steps.push({ grid: cloneGrid(grid), description: 'No path found — end is unreachable.', codeLine: -1 });
  }
  return steps;
}

function dfsAlgo(inputGrid) {
  const rows = inputGrid.length, cols = inputGrid[0].length;
  const grid = cloneGrid(inputGrid), steps = [];
  let startCell = null, endCell = null;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    if (grid[r][c].type === 'start') startCell = [r,c];
    if (grid[r][c].type === 'end')   endCell   = [r,c];
  }
  const visited = new Set(), parent = new Map(), stack = [startCell];
  const key = ([r,c]) => `${r},${c}`;
  steps.push({ grid: cloneGrid(grid), description: `DFS: push start (${startCell[0]},${startCell[1]}) onto stack. Explores as deep as possible before backtracking.`, codeLine: 0 });
  let found = false;
  while (stack.length > 0) {
    const current = stack.pop(); const [cr,cc] = current;
    if (visited.has(key(current))) continue;
    visited.add(key(current));
    if (grid[cr][cc].type !== 'start' && grid[cr][cc].type !== 'end') grid[cr][cc].type = 'visited';
    steps.push({ grid: cloneGrid(grid), description: `Pop (${cr},${cc}) from stack. Stack size: ${stack.length}.`, codeLine: 3 });
    if (cr === endCell[0] && cc === endCell[1]) { found = true; break; }
    for (const [nr,nc] of getGridNeighbors(grid, cr, cc)) {
      if (!visited.has(key([nr,nc]))) {
        parent.set(key([nr,nc]), current);
        if (grid[nr][nc].type !== 'end') grid[nr][nc].type = 'frontier';
        stack.push([nr,nc]);
        steps.push({ grid: cloneGrid(grid), description: `Push neighbor (${nr},${nc}) onto stack. Stack: ${stack.length}.`, codeLine: 5 });
      }
    }
  }
  if (found) {
    const path = []; let cur = endCell; const k = ([r,c]) => `${r},${c}`;
    while (cur) { path.unshift(cur); cur = parent.get(k(cur)); }
    for (const [r,c] of path) if (grid[r][c].type !== 'start' && grid[r][c].type !== 'end') grid[r][c].type = 'path';
    steps.push({ grid: cloneGrid(grid), description: `Path found! Length: ${path.length} cells. Note: DFS does NOT guarantee shortest path.`, codeLine: -1 });
  } else {
    steps.push({ grid: cloneGrid(grid), description: 'No path found — end is unreachable.', codeLine: -1 });
  }
  return steps;
}

// ─── BST Algorithms ───────────────────────────────────────────
let _nextBstId = 1;
function resetBstId() { _nextBstId = 1; }
function newBstNode(value) { return { id: _nextBstId++, value, left: null, right: null }; }
function cloneBstNodes(nodes) { const m = new Map(); for (const [id,n] of nodes) m.set(id, {...n}); return m; }
function makeBstStep(nodes, root, opts = {}) {
  return { nodes: cloneBstNodes(nodes), root, visiting: opts.visiting??[], found: opts.found??[], path: opts.path??[], inserting: opts.inserting??[], description: opts.description??'', codeLine: opts.codeLine??-1 };
}

function bstInsertMany(values) {
  resetBstId();
  const nodes = new Map(), steps = [];
  let root = null;
  steps.push(makeBstStep(nodes, root, { description: `Building BST with values: [${values.join(', ')}]`, codeLine: 0 }));
  function insert(rootId, value, path = []) {
    if (rootId === null) {
      const n = newBstNode(value); nodes.set(n.id, n);
      steps.push(makeBstStep(nodes, root, { inserting: [n.id], path, description: `Insert ${value}: place new node here`, codeLine: 3 }));
      return n.id;
    }
    const node = nodes.get(rootId);
    steps.push(makeBstStep(nodes, root, { visiting: [rootId], path, description: `At node ${node.value}: ${value} ${value<node.value?'<':'>'} ${node.value} → go ${value<node.value?'left':'right'}`, codeLine: value<node.value?5:7 }));
    if (value < node.value) node.left = insert(node.left, value, [...path, rootId]);
    else node.right = insert(node.right, value, [...path, rootId]);
    nodes.set(rootId, node);
    return rootId;
  }
  for (const v of values) {
    steps.push(makeBstStep(nodes, root, { description: `— Inserting ${v} —`, codeLine: 1 }));
    root = insert(root, v, []);
  }
  steps.push(makeBstStep(nodes, root, { description: `BST built with ${values.length} nodes.`, codeLine: -1 }));
  return { steps, finalNodes: nodes, finalRoot: root };
}

function bstSearch(nodes, root, target) {
  const steps = [];
  steps.push(makeBstStep(nodes, root, { description: `BST Search for ${target}. Start at root.`, codeLine: 0 }));
  function search(nodeId, path = []) {
    if (nodeId === null || nodeId === undefined) {
      steps.push(makeBstStep(nodes, root, { path, description: `Reached null — ${target} NOT in tree.`, codeLine: 5 })); return;
    }
    const node = nodes.get(nodeId);
    steps.push(makeBstStep(nodes, root, { visiting: [nodeId], path, description: `Visit node ${node.value}. Compare with ${target}.`, codeLine: 1 }));
    if (node.value === target) { steps.push(makeBstStep(nodes, root, { found: [nodeId], path, description: `Found ${target}! O(log n) for balanced trees.`, codeLine: 2 })); }
    else if (target < node.value) { steps.push(makeBstStep(nodes, root, { visiting: [nodeId], path, description: `${target} < ${node.value} → go left`, codeLine: 3 })); search(node.left, [...path, nodeId]); }
    else { steps.push(makeBstStep(nodes, root, { visiting: [nodeId], path, description: `${target} > ${node.value} → go right`, codeLine: 4 })); search(node.right, [...path, nodeId]); }
  }
  search(root);
  return steps;
}

function bstInorder(nodes, root) {
  const steps = [], result = [];
  steps.push(makeBstStep(nodes, root, { description: 'Inorder: Left → Root → Right. Visits BST nodes in sorted order.', codeLine: 0 }));
  function inorder(nodeId, path = []) {
    if (nodeId === null || nodeId === undefined) return;
    const node = nodes.get(nodeId);
    steps.push(makeBstStep(nodes, root, { visiting: [nodeId], path, description: `At node ${node.value}: recurse LEFT first`, codeLine: 1 }));
    inorder(node.left, [...path, nodeId]);
    result.push(node.value);
    steps.push(makeBstStep(nodes, root, { found: [nodeId], path, description: `Visit ${node.value}. Sorted so far: [${result.join(', ')}]`, codeLine: 2 }));
    steps.push(makeBstStep(nodes, root, { visiting: [nodeId], path, description: `At node ${node.value}: recurse RIGHT`, codeLine: 3 }));
    inorder(node.right, [...path, nodeId]);
  }
  inorder(root);
  steps.push(makeBstStep(nodes, root, { description: `Inorder complete. Sorted: [${result.join(', ')}]`, codeLine: -1 }));
  return steps;
}

// ─── Code Snippets ────────────────────────────────────────────
const SNIPPETS = {
  bubbleSort: {
    python: ['def bubble_sort(arr):', '    n = len(arr)', '    for i in range(n - 1):', '        for j in range(n - i - 1):', '            if arr[j] > arr[j + 1]:', '                arr[j], arr[j+1] = arr[j+1], arr[j]', '    # Early exit if no swaps', '    return arr'],
    javascript: ['function bubbleSort(arr) {', '  const n = arr.length;', '  for (let i = 0; i < n - 1; i++) {', '    for (let j = 0; j < n - i - 1; j++) {', '      if (arr[j] > arr[j + 1]) {', '        [arr[j], arr[j+1]] = [arr[j+1], arr[j]];', '      }', '    }', '  }', '  return arr;', '}'],
    cpp: ['void bubbleSort(vector<int>& arr) {', '    int n = arr.size();', '    for (int i = 0; i < n-1; i++) {', '        for (int j = 0; j < n-i-1; j++) {', '            if (arr[j] > arr[j+1])', '                swap(arr[j], arr[j+1]);', '        }', '    }', '}'],
  },
  selectionSort: {
    python: ['def selection_sort(arr):', '    n = len(arr)', '    for i in range(n - 1):', '        min_idx = i', '        for j in range(i + 1, n):', '            if arr[j] < arr[min_idx]:', '                min_idx = j', '        if min_idx != i:', '            arr[i], arr[min_idx] = arr[min_idx], arr[i]', '    return arr'],
    javascript: ['function selectionSort(arr) {', '  for (let i = 0; i < arr.length-1; i++) {', '    let minIdx = i;', '    for (let j = i+1; j < arr.length; j++) {', '      if (arr[j] < arr[minIdx]) minIdx = j;', '    }', '    if (minIdx !== i)', '      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];', '  }', '  return arr;', '}'],
    cpp: ['void selectionSort(vector<int>& arr) {', '    int n = arr.size();', '    for (int i = 0; i < n-1; i++) {', '        int minIdx = i;', '        for (int j = i+1; j < n; j++)', '            if (arr[j] < arr[minIdx]) minIdx = j;', '        if (minIdx != i) swap(arr[i], arr[minIdx]);', '    }', '}'],
  },
  insertionSort: {
    python: ['def insertion_sort(arr):', '    for i in range(1, len(arr)):', '        key = arr[i]', '        j = i - 1', '        while j >= 0 and arr[j] > key:', '            arr[j + 1] = arr[j]', '            j -= 1', '        arr[j + 1] = key', '    return arr'],
    javascript: ['function insertionSort(arr) {', '  for (let i = 1; i < arr.length; i++) {', '    const key = arr[i];', '    let j = i - 1;', '    while (j >= 0 && arr[j] > key) {', '      arr[j + 1] = arr[j];', '      j--;', '    }', '    arr[j + 1] = key;', '  }', '  return arr;', '}'],
    cpp: ['void insertionSort(vector<int>& arr) {', '    for (int i = 1; i < arr.size(); i++) {', '        int key = arr[i], j = i - 1;', '        while (j >= 0 && arr[j] > key) {', '            arr[j+1] = arr[j]; j--;', '        }', '        arr[j+1] = key;', '    }', '}'],
  },
  mergeSort: {
    python: ['def merge_sort(arr):', '    if len(arr) <= 1: return arr', '    mid = len(arr) // 2', '    left  = merge_sort(arr[:mid])', '    right = merge_sort(arr[mid:])', '    return merge(left, right)', '', 'def merge(left, right):', '    result, i, j = [], 0, 0', '    while i < len(left) and j < len(right):', '        if left[i] <= right[j]:', '            result.append(left[i]); i += 1', '        else:', '            result.append(right[j]); j += 1', '    return result + left[i:] + right[j:]'],
    javascript: ['function mergeSort(arr) {', '  if (arr.length <= 1) return arr;', '  const mid = Math.floor(arr.length / 2);', '  const left  = mergeSort(arr.slice(0, mid));', '  const right = mergeSort(arr.slice(mid));', '  return merge(left, right);', '}', 'function merge(left, right) {', '  const result = []; let i = 0, j = 0;', '  while (i < left.length && j < right.length)', '    result.push(left[i]<=right[j] ? left[i++] : right[j++]);', '  return [...result, ...left.slice(i), ...right.slice(j)];', '}'],
    cpp: ['void merge(vector<int>& a, int l, int m, int r) {', '    vector<int> L(a.begin()+l, a.begin()+m+1);', '    vector<int> R(a.begin()+m+1, a.begin()+r+1);', '    int i=0,j=0,k=l;', '    while (i<L.size()&&j<R.size())', '        a[k++]=(L[i]<=R[j])?L[i++]:R[j++];', '    while(i<L.size()) a[k++]=L[i++];', '    while(j<R.size()) a[k++]=R[j++];', '}', 'void mergeSort(vector<int>& a, int l, int r) {', '    if (l>=r) return;', '    int m=(l+r)/2;', '    mergeSort(a,l,m); mergeSort(a,m+1,r); merge(a,l,m,r);', '}'],
  },
  quickSort: {
    python: ['def quick_sort(arr, low, high):', '    if low < high:', '        pi = partition(arr, low, high)', '        quick_sort(arr, low, pi - 1)', '        quick_sort(arr, pi + 1, high)', '', 'def partition(arr, low, high):', '    pivot = arr[high]; i = low - 1', '    for j in range(low, high):', '        if arr[j] <= pivot:', '            i += 1', '            arr[i], arr[j] = arr[j], arr[i]', '    arr[i+1], arr[high] = arr[high], arr[i+1]', '    return i + 1'],
    javascript: ['function quickSort(arr, low=0, high=arr.length-1) {', '  if (low < high) {', '    const pi = partition(arr, low, high);', '    quickSort(arr, low, pi-1);', '    quickSort(arr, pi+1, high);', '  }', '}', 'function partition(arr, low, high) {', '  const pivot = arr[high]; let i = low-1;', '  for (let j=low; j<high; j++) {', '    if (arr[j] <= pivot) {', '      i++;', '      [arr[i],arr[j]] = [arr[j],arr[i]];', '    }', '  }', '  [arr[i+1],arr[high]] = [arr[high],arr[i+1]];', '  return i+1;', '}'],
    cpp: ['int partition(vector<int>& a, int l, int h) {', '    int pivot=a[h], i=l-1;', '    for(int j=l;j<h;j++)', '        if(a[j]<=pivot) swap(a[++i],a[j]);', '    swap(a[i+1],a[h]); return i+1;', '}', 'void quickSort(vector<int>& a, int l, int h) {', '    if (l<h) {', '        int pi=partition(a,l,h);', '        quickSort(a,l,pi-1);', '        quickSort(a,pi+1,h);', '    }', '}'],
  },
  binarySearch: {
    python: ['def binary_search(arr, target):', '    left, right = 0, len(arr) - 1', '    while left <= right:', '        mid = (left + right) // 2', '        if arr[mid] == target:', '            return mid', '        elif arr[mid] < target:', '            left = mid + 1', '        else:', '            right = mid - 1', '    return -1  # not found'],
    javascript: ['function binarySearch(arr, target) {', '  let left = 0, right = arr.length - 1;', '  while (left <= right) {', '    const mid = Math.floor((left + right) / 2);', '    if (arr[mid] === target) return mid;', '    else if (arr[mid] < target) left = mid + 1;', '    else right = mid - 1;', '  }', '  return -1;', '}'],
    cpp: ['int binarySearch(vector<int>& arr, int target) {', '    int l=0, r=arr.size()-1;', '    while (l <= r) {', '        int mid = l + (r-l)/2;', '        if (arr[mid]==target) return mid;', '        else if (arr[mid]<target) l=mid+1;', '        else r=mid-1;', '    }', '    return -1;', '}'],
  },
  twoPointers: {
    python: ['# Two Sum (sorted array)', 'def two_sum(arr, target):', '    left, right = 0, len(arr) - 1', '    while left < right:', '        s = arr[left] + arr[right]', '        if s == target:', '            return (left, right)', '        elif s < target:', '            left += 1', '        else:', '            right -= 1', '    return None'],
    javascript: ['// Two Sum (sorted array)', 'function twoSum(arr, target) {', '  let left=0, right=arr.length-1;', '  while (left < right) {', '    const sum = arr[left] + arr[right];', '    if (sum === target) return [left, right];', '    else if (sum < target) left++;', '    else right--;', '  }', '  return null;', '}'],
    cpp: ['pair<int,int> twoSum(vector<int>& arr, int t) {', '    int l=0, r=arr.size()-1;', '    while (l < r) {', '        int s=arr[l]+arr[r];', '        if (s==t) return {l,r};', '        else if (s<t) l++;', '        else r--;', '    }', '    return {-1,-1};', '}'],
  },
  slidingWindow: {
    python: ['# Max sum subarray of size k', 'def max_sum_subarray(arr, k):', '    curr = sum(arr[:k])', '    best, best_start = curr, 0', '    for i in range(k, len(arr)):', '        curr += arr[i] - arr[i - k]', '        if curr > best:', '            best = curr', '            best_start = i - k + 1', '    return best, best_start'],
    javascript: ['// Max sum subarray of size k', 'function maxSumSubarray(arr, k) {', '  let curr = arr.slice(0,k).reduce((a,b)=>a+b,0);', '  let best=curr, bestStart=0;', '  for (let i=k; i<arr.length; i++) {', '    curr += arr[i] - arr[i-k];', '    if (curr > best) {', '      best=curr;', '      bestStart=i-k+1;', '    }', '  }', '  return {best, bestStart};', '}'],
    cpp: ['pair<int,int> maxSumSubarray(vector<int>& a, int k) {', '    int curr=0; for(int i=0;i<k;i++) curr+=a[i];', '    int best=curr, bs=0;', '    for(int i=k;i<a.size();i++) {', '        curr += a[i]-a[i-k];', '        if(curr>best) { best=curr; bs=i-k+1; }', '    }', '    return {best, bs};', '}'],
  },
  bfs: {
    python: ['from collections import deque', '', 'def bfs(grid, start, end):', '    queue = deque([start])', '    visited = {start}', '    parent = {start: None}', '    while queue:', '        node = queue.popleft()  # FIFO', '        if node == end: return reconstruct(parent, end)', '        for nb in get_neighbors(grid, node):', '            if nb not in visited:', '                visited.add(nb)', '                parent[nb] = node', '                queue.append(nb)', '    return None'],
    javascript: ['function bfs(grid, start, end) {', '  const queue = [start];', '  const visited = new Set([key(start)]);', '  const parent = new Map();', '  while (queue.length) {', '    const node = queue.shift(); // FIFO', '    if (node === end) return reconstruct(parent, end);', '    for (const nb of getNeighbors(grid, node)) {', '      if (!visited.has(key(nb))) {', '        visited.add(key(nb));', '        parent.set(key(nb), node);', '        queue.push(nb);', '      }', '    }', '  }', '  return null;', '}'],
    cpp: ['#include <queue>', 'bool bfs(grid, start, end) {', '    queue<Cell> q; q.push(start);', '    set<Cell> visited = {start};', '    while (!q.empty()) {', '        auto node = q.front(); q.pop();', '        if (node == end) return true;', '        for (auto nb : getNeighbors(node)) {', '            if (!visited.count(nb)) {', '                visited.insert(nb);', '                q.push(nb);', '            }', '        }', '    }', '    return false;', '}'],
  },
  dfs: {
    python: ['def dfs(grid, start, end):', '    stack = [start]', '    visited = set()', '    parent = {start: None}', '    while stack:', '        node = stack.pop()  # LIFO', '        if node in visited: continue', '        visited.add(node)', '        if node == end: return reconstruct(parent, end)', '        for nb in get_neighbors(grid, node):', '            if nb not in visited:', '                parent[nb] = node', '                stack.append(nb)', '    return None'],
    javascript: ['function dfs(grid, start, end) {', '  const stack = [start];', '  const visited = new Set();', '  const parent = new Map();', '  while (stack.length) {', '    const node = stack.pop(); // LIFO', '    if (visited.has(key(node))) continue;', '    visited.add(key(node));', '    if (node === end) return reconstruct(parent, end);', '    for (const nb of getNeighbors(grid, node)) {', '      if (!visited.has(key(nb))) {', '        parent.set(key(nb), node);', '        stack.push(nb);', '      }', '    }', '  }', '  return null;', '}'],
    cpp: ['bool dfs(grid, start, end) {', '    stack<Cell> s; s.push(start);', '    set<Cell> visited;', '    while (!s.empty()) {', '        auto node = s.top(); s.pop();', '        if (visited.count(node)) continue;', '        visited.insert(node);', '        if (node == end) return true;', '        for (auto nb : getNeighbors(node))', '            if (!visited.count(nb)) s.push(nb);', '    }', '    return false;', '}'],
  },
  bstInsert: {
    python: ['class TreeNode:', '    def __init__(self, val):', '        self.val = val', '        self.left = self.right = None', '', 'def insert(root, val):', '    if root is None: return TreeNode(val)', '    if val < root.val:', '        root.left = insert(root.left, val)', '    else:', '        root.right = insert(root.right, val)', '    return root'],
    javascript: ['class TreeNode {', '  constructor(val) {', '    this.val = val;', '    this.left = this.right = null;', '  }', '}', 'function insert(root, val) {', '  if (!root) return new TreeNode(val);', '  if (val < root.val)', '    root.left  = insert(root.left,  val);', '  else', '    root.right = insert(root.right, val);', '  return root;', '}'],
    cpp: ['struct TreeNode {', '    int val;', '    TreeNode *left, *right;', '    TreeNode(int v):val(v),left(nullptr),right(nullptr){}', '};', 'TreeNode* insert(TreeNode* root, int val) {', '    if (!root) return new TreeNode(val);', '    if (val < root->val)', '        root->left  = insert(root->left,  val);', '    else', '        root->right = insert(root->right, val);', '    return root;', '}'],
  },
  bstSearch: {
    python: ['def search(root, target):', '    if root is None: return None', '    if root.val == target: return root', '    if target < root.val:', '        return search(root.left, target)', '    return search(root.right, target)'],
    javascript: ['function search(root, target) {', '  if (!root) return null;', '  if (root.val === target) return root;', '  if (target < root.val)', '    return search(root.left, target);', '  return search(root.right, target);', '}'],
    cpp: ['TreeNode* search(TreeNode* root, int t) {', '    if (!root) return nullptr;', '    if (root->val == t) return root;', '    if (t < root->val)', '        return search(root->left, t);', '    return search(root->right, t);', '}'],
  },
  bstInorder: {
    python: ['def inorder(root, result=[]):', '    if root is None: return', '    inorder(root.left,  result)  # left', '    result.append(root.val)       # root', '    inorder(root.right, result)  # right', '    return result', '# → sorted output for BST!'],
    javascript: ['function inorder(root, result=[]) {', '  if (!root) return result;', '  inorder(root.left,  result); // left', '  result.push(root.val);        // root', '  inorder(root.right, result); // right', '  return result;', '  // → sorted output for BST!', '}'],
    cpp: ['void inorder(TreeNode* root,', '             vector<int>& result) {', '    if (!root) return;', '    inorder(root->left,  result); // left', '    result.push_back(root->val);  // root', '    inorder(root->right, result); // right', '    // → sorted output for BST!', '}'],
  },
};

// ─── Renderers ────────────────────────────────────────────────
function renderArray(container, step, algoType) {
  const { array } = step;
  if (!array || array.length === 0) return;
  const max = Math.max(...array);
  const BAR_MAX_H = 160;
  const wrapper = document.createElement('div');
  wrapper.className = 'bars-container';
  array.forEach((val, idx) => {
    const barWrapper = document.createElement('div');
    barWrapper.className = 'bar-wrapper';
    const ptrLabel = document.createElement('div');
    ptrLabel.className = 'ptr-label';
    ptrLabel.style.height = '16px';
    if (algoType === 'binarySearch') {
      const ptrs = [];
      if (step.left  === idx) ptrs.push({ text: 'L', cls: 'ptr-left' });
      if (step.right === idx) ptrs.push({ text: 'R', cls: 'ptr-right' });
      if (step.mid   === idx) ptrs.push({ text: 'M', cls: 'ptr-mid' });
      if (step.found === idx) ptrs.push({ text: '✓', cls: 'ptr-found' });
      if (ptrs.length) { ptrLabel.textContent = ptrs.map(p => p.text).join('/'); ptrLabel.classList.add(ptrs[ptrs.length-1].cls); }
    } else if (algoType === 'twoPointers') {
      if (idx === step.left)  { ptrLabel.textContent = 'L'; ptrLabel.classList.add('ptr-left'); }
      if (idx === step.right) { ptrLabel.textContent = ptrLabel.textContent ? ptrLabel.textContent+'/R' : 'R'; ptrLabel.classList.add('ptr-right'); }
      if (step.found && (idx === step.left || idx === step.right)) { ptrLabel.textContent = '✓'; ptrLabel.classList.remove('ptr-left','ptr-right'); ptrLabel.classList.add('ptr-found'); }
    } else if (algoType === 'slidingWindow') {
      const inW = idx >= step.windowStart && idx <= step.windowEnd;
      if (idx === step.windowStart) { ptrLabel.textContent = '['; ptrLabel.classList.add('ptr-left'); }
      else if (idx === step.windowEnd) { ptrLabel.textContent = ']'; ptrLabel.classList.add('ptr-right'); }
      else if (inW) { ptrLabel.textContent = '─'; }
    }
    barWrapper.appendChild(ptrLabel);
    const bar = document.createElement('div');
    bar.className = 'bar';
    bar.style.height = Math.max(4, Math.round((val / max) * BAR_MAX_H)) + 'px';
    const comparing = step.comparing??[], swapping = step.swapping??[], sorted = step.sorted??[], pivot = step.pivot??[], merging = step.merging??[];
    if (algoType === 'binarySearch') {
      if (step.found === idx) bar.classList.add('found');
      else if (step.found === -2) bar.classList.add('comparing');
      else if (step.mid === idx) bar.classList.add('pivot');
      else if (idx >= (step.left??0) && idx <= (step.right??array.length-1)) bar.classList.add('searching');
    } else if (algoType === 'twoPointers') {
      if (step.found && (idx===step.left||idx===step.right)) bar.classList.add('found');
      else if (idx===step.left) bar.classList.add('left-ptr');
      else if (idx===step.right) bar.classList.add('right-ptr');
    } else if (algoType === 'slidingWindow') {
      const inW = idx>=step.windowStart && idx<=step.windowEnd;
      const isMax = step.maxStart!==null && idx>=step.maxStart && idx<=(step.maxStart+step.k-1);
      if (step.windowEnd >= array.length-1 && isMax) bar.classList.add('found');
      else if (inW) bar.classList.add('searching');
    } else {
      if (swapping.includes(idx)) bar.classList.add('swapping');
      else if (pivot.includes(idx)) bar.classList.add('pivot');
      else if (comparing.includes(idx)) bar.classList.add('comparing');
      else if (merging.includes(idx)) bar.classList.add('merging');
      else if (sorted.includes(idx)) bar.classList.add('sorted');
    }
    barWrapper.appendChild(bar);
    const label = document.createElement('div');
    label.className = 'bar-label';
    label.textContent = val;
    barWrapper.appendChild(label);
    wrapper.appendChild(barWrapper);
  });
  container.innerHTML = '';
  container.appendChild(wrapper);
}

function renderGrid(container, step) {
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
  const legend = document.createElement('div');
  legend.className = 'grid-legend';
  const colorMap = { start: '#22c55e', end: '#ef4444', wall: '#0f172a', frontier: '#f59e0b', visited: 'rgba(99,102,241,0.5)', path: '#06b6d4' };
  for (const [cls, label] of [['start','Start'],['end','End'],['wall','Wall'],['frontier','Frontier'],['visited','Visited'],['path','Path']]) {
    const li = document.createElement('div'); li.className = 'legend-item';
    const dot = document.createElement('div'); dot.className = 'legend-dot'; dot.style.background = colorMap[cls];
    li.appendChild(dot); li.appendChild(document.createTextNode(label));
    legend.appendChild(li);
  }
  outer.appendChild(legend);
  container.innerHTML = ''; container.appendChild(outer);
}

const NODE_R = 22, LEVEL_H = 70, MIN_W = 54;
function computeTreeLayout(nodes, rootId) {
  const pos = new Map();
  if (rootId === null || rootId === undefined) return pos;
  function subtreeSize(id) {
    if (id === null || id === undefined) return 0;
    const n = nodes.get(id); if (!n) return 0;
    return 1 + subtreeSize(n.left) + subtreeSize(n.right);
  }
  function layout(id, x, y, spread) {
    if (id === null || id === undefined) return;
    const n = nodes.get(id); if (!n) return;
    pos.set(id, {x, y});
    const lSize = subtreeSize(n.left), rSize = subtreeSize(n.right), total = lSize + rSize + 1;
    if (n.left  !== null && n.left  !== undefined) layout(n.left,  x - Math.max(MIN_W, total>1?(spread*lSize/total):0), y+LEVEL_H, spread*(lSize/total||0.5));
    if (n.right !== null && n.right !== undefined) layout(n.right, x + Math.max(MIN_W, total>1?(spread*rSize/total):0), y+LEVEL_H, spread*(rSize/total||0.5));
  }
  const total = subtreeSize(rootId);
  layout(rootId, 0, NODE_R+4, Math.max(200, total*MIN_W/2));
  return pos;
}

function renderTree(container, step) {
  const { nodes, root, visiting=[], found=[], path=[], inserting=[] } = step;
  if (!nodes || nodes.size === 0) { container.innerHTML = '<div style="color:var(--text-muted);font-size:13px;text-align:center">Tree is empty — add values to start</div>'; return; }
  const pos = computeTreeLayout(nodes, root);
  let minX=Infinity, maxX=-Infinity, maxY=-Infinity;
  for (const {x,y} of pos.values()) { if(x<minX)minX=x; if(x>maxX)maxX=x; if(y>maxY)maxY=y; }
  const padX=NODE_R+10, padY=NODE_R+4, W=maxX-minX+padX*2, H=maxY+padY+NODE_R+8, ox=-minX+padX;
  const svgNS='http://www.w3.org/2000/svg';
  const svg=document.createElementNS(svgNS,'svg');
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
  svg.setAttribute('width',Math.min(W,(container.clientWidth||600)));
  svg.setAttribute('height',H);
  svg.classList.add('tree-svg');
  for (const [id,{x,y}] of pos) {
    const node=nodes.get(id); if(!node) continue;
    for (const childId of [node.left, node.right]) {
      if (childId===null||childId===undefined) continue;
      const cp=pos.get(childId); if(!cp) continue;
      const line=document.createElementNS(svgNS,'line');
      line.setAttribute('x1',x+ox); line.setAttribute('y1',y); line.setAttribute('x2',cp.x+ox); line.setAttribute('y2',cp.y);
      line.classList.add('tree-edge');
      svg.appendChild(line);
    }
  }
  for (const [id,{x,y}] of pos) {
    const node=nodes.get(id); if(!node) continue;
    const g=document.createElementNS(svgNS,'g'); g.setAttribute('transform',`translate(${x+ox},${y})`);
    const circle=document.createElementNS(svgNS,'circle'); circle.setAttribute('cx',0); circle.setAttribute('cy',0); circle.setAttribute('r',NODE_R);
    circle.classList.add('tree-node-circle');
    if (found.includes(id)) circle.classList.add('found');
    else if (inserting.includes(id)) circle.classList.add('inserting');
    else if (visiting.includes(id)) circle.classList.add('visiting');
    else if (path.includes(id)) circle.classList.add('path');
    const text=document.createElementNS(svgNS,'text'); text.setAttribute('x',0); text.setAttribute('y',1);
    text.classList.add('tree-node-text'); text.textContent=node.value;
    g.appendChild(circle); g.appendChild(text); svg.appendChild(g);
  }
  container.innerHTML=''; container.appendChild(svg);
}

function hlCode(code) {
  if (!code.trim()) return '&nbsp;';
  return code.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/(#.*$|\/\/.*$)/gm,'<span class="cmt">$1</span>')
    .replace(/(".*?"|'.*?')/g,'<span class="str">$1</span>')
    .replace(/\b(def|return|if|else|elif|while|for|in|not|and|or|None|True|False|import|from|class|self|pass|break|continue|function|const|let|var|of|new|null|true|false|void|int|bool|auto|struct|vector|pair|queue|stack|set|map|include|using|namespace|std)\b/g,'<span class="kw">$1</span>')
    .replace(/\b(\d+)\b/g,'<span class="num">$1</span>');
}

function renderCode(pre, lines, activeLine) {
  pre.innerHTML='';
  lines.forEach((lineText,idx) => {
    const div=document.createElement('div'); div.className='code-line';
    if (idx===activeLine) div.classList.add('active');
    const num=document.createElement('span'); num.className='line-num'; num.textContent=idx+1;
    const code=document.createElement('span'); code.className='line-code'; code.innerHTML=hlCode(lineText);
    div.appendChild(num); div.appendChild(code); pre.appendChild(div);
  });
  const active=pre.querySelector('.code-line.active');
  if (active) active.scrollIntoView({block:'nearest',behavior:'smooth'});
}

// ─── Algorithm Registry ───────────────────────────────────────
function parseIntArray(str) {
  const nums = str.split(',').map(s=>parseInt(s.trim(),10)).filter(n=>!isNaN(n));
  return nums.length > 0 ? nums : null;
}
function parseBinarySearchInput(str) {
  const parts=str.split('?');
  const arr=parseIntArray(parts[0]); if(!arr) return null;
  const target=parts[1]?parseInt(parts[1].trim(),10):arr[Math.floor(arr.length/2)];
  if(isNaN(target)) return null;
  arr._target=target; return arr;
}
function parseSlidingWindowInput(str) {
  const km=str.match(/k(\d+)/i); const k=km?parseInt(km[1],10):3;
  const arr=parseIntArray(str.replace(/k\d+/i,'')); if(!arr) return null;
  arr._k=k; return arr;
}
function parseBSTSearchInput(str) {
  const parts=str.split('?');
  const arr=parseIntArray(parts[0]); if(!arr) return null;
  const target=parts[1]?parseInt(parts[1].trim(),10):arr[0];
  if(isNaN(target)) return null;
  const result=[]; result._tree=arr; result._target=target; return result;
}

const ALGOS = {
  bubbleSort:    { id:'bubbleSort',    label:'Bubble Sort',         category:'Sorting',    icon:'↕', timeAvg:'O(n²)',       timeBest:'O(n)',        space:'O(1)',      description:'Repeatedly compare adjacent elements and swap if out of order.',      tag:'O(n²)',       generate:arr=>bubbleSort(arr),    vizType:'array', snippet:'bubbleSort',    defaultInput:[64,34,25,12,22,11,90], parseInput:parseIntArray,           inputLabel:'Array (comma-separated)' },
  selectionSort: { id:'selectionSort', label:'Selection Sort',      category:'Sorting',    icon:'⊙', timeAvg:'O(n²)',       timeBest:'O(n²)',       space:'O(1)',      description:'Find the minimum element and place it at the front each pass.',      tag:'O(n²)',       generate:arr=>selectionSort(arr), vizType:'array', snippet:'selectionSort', defaultInput:[64,25,12,22,11],       parseInput:parseIntArray,           inputLabel:'Array (comma-separated)' },
  insertionSort: { id:'insertionSort', label:'Insertion Sort',      category:'Sorting',    icon:'↩', timeAvg:'O(n²)',       timeBest:'O(n)',        space:'O(1)',      description:'Build the sorted portion one element at a time, inserting each into its place.', tag:'O(n²)', generate:arr=>insertionSort(arr), vizType:'array', snippet:'insertionSort', defaultInput:[12,11,13,5,6],         parseInput:parseIntArray,           inputLabel:'Array (comma-separated)' },
  mergeSort:     { id:'mergeSort',     label:'Merge Sort',          category:'Sorting',    icon:'⊓', timeAvg:'O(n log n)',  timeBest:'O(n log n)', space:'O(n)',      description:'Recursively split the array in half, then merge sorted halves.',      tag:'O(n log n)', generate:arr=>mergeSort(arr),     vizType:'array', snippet:'mergeSort',     defaultInput:[38,27,43,3,9,82,10],   parseInput:parseIntArray,           inputLabel:'Array (comma-separated)' },
  quickSort:     { id:'quickSort',     label:'Quick Sort',          category:'Sorting',    icon:'⚡', timeAvg:'O(n log n)',  timeBest:'O(n log n)', space:'O(log n)', description:'Choose a pivot, partition around it, then recursively sort each partition.', tag:'O(n log n)', generate:arr=>quickSort(arr),  vizType:'array', snippet:'quickSort',     defaultInput:[10,7,8,9,1,5],         parseInput:parseIntArray,           inputLabel:'Array (comma-separated)' },
  binarySearch:  { id:'binarySearch',  label:'Binary Search',       category:'Searching',  icon:'🔍',timeAvg:'O(log n)',   timeBest:'O(1)',        space:'O(1)',      description:'Halve the search space each step. Requires a sorted array.',           tag:'O(log n)',   generate:arr=>binarySearch(arr.sort((a,b)=>a-b), arr._target??arr[2]), vizType:'array', snippet:'binarySearch', defaultInput:Object.assign([2,3,4,10,40],{_target:10}), parseInput:parseBinarySearchInput, inputLabel:'Sorted array then target (e.g. 2,3,10,40,?10)' },
  twoPointers:   { id:'twoPointers',   label:'Two Pointers',        category:'Searching',  icon:'↔', timeAvg:'O(n)',        timeBest:'O(1)',        space:'O(1)',      description:'Two indices moving toward each other to find pairs. Classic interview pattern.', tag:'O(n)', generate:arr=>twoPointers(arr, arr._target??6), vizType:'array', snippet:'twoPointers', defaultInput:Object.assign([1,2,3,4,6],{_target:6}), parseInput:parseBinarySearchInput, inputLabel:'Array then target (e.g. 1,2,3,4,6,?6)' },
  slidingWindow: { id:'slidingWindow', label:'Sliding Window',      category:'Searching',  icon:'▭', timeAvg:'O(n)',        timeBest:'O(n)',        space:'O(1)',      description:'Max sum of subarray of fixed size k. Slide window to avoid recomputation.', tag:'O(n)', generate:arr=>slidingWindow(arr, arr._k??3), vizType:'array', snippet:'slidingWindow', defaultInput:Object.assign([2,1,5,1,3,2],{_k:3}), parseInput:parseSlidingWindowInput, inputLabel:'Array then k (e.g. 2,1,5,1,3,2,k3)' },
  bfs:           { id:'bfs',           label:'BFS',                 category:'Graphs',     icon:'◎', timeAvg:'O(V+E)',      timeBest:'O(1)',        space:'O(V)',      description:'Explore level by level using a queue. Guarantees shortest path.',       tag:'O(V+E)',     generate:grid=>bfsAlgo(grid),     vizType:'grid',  snippet:'bfs',           defaultInput:makeDefaultGrid(),      parseInput:null,                    inputLabel:null },
  dfs:           { id:'dfs',           label:'DFS',                 category:'Graphs',     icon:'↓', timeAvg:'O(V+E)',      timeBest:'O(1)',        space:'O(V)',      description:'Explore as deep as possible using a stack. Does not guarantee shortest path.', tag:'O(V+E)', generate:grid=>dfsAlgo(grid),   vizType:'grid',  snippet:'dfs',           defaultInput:makeDefaultGrid(),      parseInput:null,                    inputLabel:null },
  bstInsert:     { id:'bstInsert',     label:'BST Insert',          category:'Trees',      icon:'🌲',timeAvg:'O(log n)',   timeBest:'O(log n)',    space:'O(n)',      description:'Insert values maintaining BST property: left < root < right.',         tag:'O(log n)',   generate:vals=>{const{steps}=bstInsertMany(vals);return steps;}, vizType:'tree', snippet:'bstInsert', defaultInput:[5,3,7,1,4,6,8], parseInput:parseIntArray, inputLabel:'Values to insert (comma-separated)' },
  bstSearch:     { id:'bstSearch',     label:'BST Search',          category:'Trees',      icon:'🔎',timeAvg:'O(log n)',   timeBest:'O(1)',        space:'O(log n)', description:'Search a BST by going left or right at each node based on comparison.',  tag:'O(log n)',   generate:vals=>{const{finalNodes,finalRoot}=bstInsertMany(vals._tree??[5,3,7,1,4,6,8]);return bstSearch(finalNodes,finalRoot,vals._target??4);}, vizType:'tree', snippet:'bstSearch', defaultInput:Object.assign([],{_tree:[5,3,7,1,4,6,8],_target:4}), parseInput:parseBSTSearchInput, inputLabel:'Tree values then target (e.g. 5,3,7,1,4,6,8,?4)' },
  bstInorder:    { id:'bstInorder',    label:'Inorder Traversal',   category:'Trees',      icon:'↶', timeAvg:'O(n)',        timeBest:'O(n)',        space:'O(n)',      description:'Left → Root → Right traversal. Visits BST nodes in sorted order.',      tag:'O(n)',       generate:vals=>{const{finalNodes,finalRoot}=bstInsertMany(vals);return bstInorder(finalNodes,finalRoot);}, vizType:'tree', snippet:'bstInorder', defaultInput:[5,3,7,1,4,6,8], parseInput:parseIntArray, inputLabel:'Tree values (comma-separated)' },
};

const CATEGORIES = ['Sorting','Searching','Graphs','Trees'];

// ─── App State ────────────────────────────────────────────────
let currentAlgoId = null, steps = [], stepIndex = 0, currentInput = null, activeLang = 'python';

const $ = id => document.getElementById(id);
const welcomeScreen=$('welcome-screen'), algoView=$('algo-view'), algoTitle=$('algo-title'), algoDesc=$('algo-description');
const complexityEl=$('complexity-badges'), vizEl=$('visualization'), stepDesc=$('step-description');
const stepCounter=$('step-counter'), stepBadge=$('step-badge'), btnPrev=$('btn-prev'), btnNext=$('btn-next');
const btnReset=$('btn-reset'), btnRand=$('btn-rand'), btnApply=$('btn-apply'), customInput=$('custom-input');
const customInputArea=$('custom-input-area'), codeLines=$('code-lines'), algoSearch=$('algo-search'), algoNav=$('algo-nav');
const codeTabs = document.querySelectorAll('.code-tab');

function buildSidebar(filter='') {
  algoNav.innerHTML='';
  for (const cat of CATEGORIES) {
    const catAlgos=Object.values(ALGOS).filter(a=>a.category===cat&&(filter===''||a.label.toLowerCase().includes(filter.toLowerCase())));
    if (!catAlgos.length) continue;
    const catDiv=document.createElement('div'); catDiv.className='nav-category'; catDiv.textContent=cat;
    algoNav.appendChild(catDiv);
    for (const algo of catAlgos) {
      const item=document.createElement('div'); item.className='nav-item'+(algo.id===currentAlgoId?' active':''); item.dataset.id=algo.id;
      item.innerHTML=`<span class="nav-icon">${algo.icon}</span><span>${algo.label}</span><span class="nav-tag">${algo.tag}</span>`;
      item.addEventListener('click',()=>loadAlgo(algo.id));
      algoNav.appendChild(item);
    }
  }
}

function loadAlgo(id) {
  currentAlgoId=id; const algo=ALGOS[id]; currentInput=algo.defaultInput;
  generateSteps();
  algoTitle.textContent=algo.label; algoDesc.textContent=algo.description;
  complexityEl.innerHTML=`<div class="complexity-badge"><span class="label">Avg</span><span class="value">${algo.timeAvg}</span></div><div class="complexity-badge"><span class="label">Best</span><span class="value">${algo.timeBest}</span></div><div class="complexity-badge"><span class="label">Space</span><span class="value">${algo.space}</span></div>`;
  customInputArea.style.display=(algo.inputLabel&&algo.vizType!=='grid')?'flex':'none';
  if (algo.inputLabel) customInput.placeholder=algo.inputLabel;
  buildSidebar(algoSearch.value);
  welcomeScreen.classList.add('hidden'); algoView.classList.remove('hidden');
}

function generateSteps() { steps=ALGOS[currentAlgoId].generate(currentInput); stepIndex=0; render(); }

function render() {
  if (!steps.length) return;
  const step=steps[stepIndex], algo=ALGOS[currentAlgoId];
  if (algo.vizType==='array')      renderArray(vizEl, step, currentAlgoId);
  else if (algo.vizType==='grid')  renderGrid(vizEl, step);
  else if (algo.vizType==='tree')  renderTree(vizEl, step);
  stepDesc.textContent=step.description??'';
  stepCounter.textContent=`Step ${stepIndex+1} of ${steps.length}`;
  stepBadge.textContent=`${stepIndex+1} / ${steps.length}`;
  btnPrev.disabled=stepIndex===0; btnNext.disabled=stepIndex===steps.length-1;
  btnNext.textContent=stepIndex===steps.length-1?'Done ✓':'Next →';
  if (stepIndex===steps.length-1) btnNext.classList.add('btn-primary'); else btnNext.classList.remove('btn-primary');
  const snip=SNIPPETS[algo.snippet];
  if (snip) renderCode(codeLines, snip[activeLang]??snip.python, step.codeLine);
}

btnNext.addEventListener('click',()=>{ if(stepIndex<steps.length-1){stepIndex++;render();} });
btnPrev.addEventListener('click',()=>{ if(stepIndex>0){stepIndex--;render();} });
btnReset.addEventListener('click',()=>{ stepIndex=0; render(); });
btnRand.addEventListener('click',()=>{
  const algo=ALGOS[currentAlgoId]; if(!algo) return;
  if (algo.vizType==='grid') { currentInput=makeDefaultGrid(); }
  else if (algo.vizType==='tree') {
    const vals=[...new Set(Array.from({length:Math.floor(Math.random()*4)+5},()=>Math.floor(Math.random()*80)+5))];
    if (algo.id==='bstSearch') { currentInput=Object.assign([],{_tree:vals,_target:vals[Math.floor(Math.random()*vals.length)]}); }
    else currentInput=vals;
  } else if (algo.id==='binarySearch'||algo.id==='twoPointers') {
    const arr=Array.from({length:8},()=>Math.floor(Math.random()*80)+1).sort((a,b)=>a-b);
    currentInput=Object.assign(arr,{_target:arr[Math.floor(Math.random()*arr.length)]});
  } else if (algo.id==='slidingWindow') {
    currentInput=Object.assign(Array.from({length:8},()=>Math.floor(Math.random()*20)+1),{_k:3});
  } else {
    currentInput=Array.from({length:Math.floor(Math.random()*4)+5},()=>Math.floor(Math.random()*90)+5);
  }
  generateSteps();
});
btnApply.addEventListener('click',()=>{
  const algo=ALGOS[currentAlgoId]; if(!algo||!algo.parseInput) return;
  const parsed=algo.parseInput(customInput.value);
  if (!parsed) { customInput.style.borderColor='var(--red)'; setTimeout(()=>customInput.style.borderColor='',1000); return; }
  currentInput=parsed; generateSteps(); customInput.value='';
});
customInput.addEventListener('keydown',e=>{ if(e.key==='Enter') btnApply.click(); });
document.addEventListener('keydown',e=>{
  if(e.target===customInput||e.target===algoSearch) return;
  if(e.key==='ArrowRight'||e.key==='l') btnNext.click();
  if(e.key==='ArrowLeft' ||e.key==='h') btnPrev.click();
  if(e.key==='r') btnReset.click();
});
codeTabs.forEach(tab=>{ tab.addEventListener('click',()=>{ codeTabs.forEach(t=>t.classList.remove('active')); tab.classList.add('active'); activeLang=tab.dataset.lang; render(); }); });

buildSidebar();
