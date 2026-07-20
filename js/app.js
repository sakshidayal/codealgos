// ─── DSA Visualizer — Main App ───────────────────────────────
import { bubbleSort, selectionSort, insertionSort, mergeSort, quickSort } from './algorithms/sorts.js';
import { binarySearch, twoPointers, slidingWindow } from './algorithms/search.js';
import { bfs, dfs, makeDefaultGrid } from './algorithms/graphs.js';
import { bstInsertMany, bstSearch, bstInorder } from './algorithms/bst.js';
import { snippets } from './snippets.js';
import { renderArray, renderGrid, renderTree, renderCode } from './render.js';

// ─── Algorithm Registry ───────────────────────────────────────
const ALGOS = {
  // Sorting
  bubbleSort: {
    id: 'bubbleSort', label: 'Bubble Sort', category: 'Sorting', icon: '↕',
    timeAvg: 'O(n²)', timeBest: 'O(n)', space: 'O(1)',
    description: 'Repeatedly compare adjacent elements and swap if out of order.',
    tag: 'O(n²)',
    generate: (arr) => bubbleSort(arr),
    vizType: 'array',
    snippet: 'bubbleSort',
    defaultInput: [64, 34, 25, 12, 22, 11, 90],
    inputLabel: 'Array (comma-separated)',
    parseInput: parseIntArray,
  },
  selectionSort: {
    id: 'selectionSort', label: 'Selection Sort', category: 'Sorting', icon: '⊙',
    timeAvg: 'O(n²)', timeBest: 'O(n²)', space: 'O(1)',
    description: 'Find the minimum element and place it at the front each pass.',
    tag: 'O(n²)',
    generate: (arr) => selectionSort(arr),
    vizType: 'array',
    snippet: 'selectionSort',
    defaultInput: [64, 25, 12, 22, 11],
    inputLabel: 'Array (comma-separated)',
    parseInput: parseIntArray,
  },
  insertionSort: {
    id: 'insertionSort', label: 'Insertion Sort', category: 'Sorting', icon: '↩',
    timeAvg: 'O(n²)', timeBest: 'O(n)', space: 'O(1)',
    description: 'Build the sorted portion one element at a time, inserting each into its place.',
    tag: 'O(n²)',
    generate: (arr) => insertionSort(arr),
    vizType: 'array',
    snippet: 'insertionSort',
    defaultInput: [12, 11, 13, 5, 6],
    inputLabel: 'Array (comma-separated)',
    parseInput: parseIntArray,
  },
  mergeSort: {
    id: 'mergeSort', label: 'Merge Sort', category: 'Sorting', icon: '⊓',
    timeAvg: 'O(n log n)', timeBest: 'O(n log n)', space: 'O(n)',
    description: 'Recursively split the array in half, then merge sorted halves.',
    tag: 'O(n log n)',
    generate: (arr) => mergeSort(arr),
    vizType: 'array',
    snippet: 'mergeSort',
    defaultInput: [38, 27, 43, 3, 9, 82, 10],
    inputLabel: 'Array (comma-separated)',
    parseInput: parseIntArray,
  },
  quickSort: {
    id: 'quickSort', label: 'Quick Sort', category: 'Sorting', icon: '⚡',
    timeAvg: 'O(n log n)', timeBest: 'O(n log n)', space: 'O(log n)',
    description: 'Choose a pivot, partition around it, then recursively sort each partition.',
    tag: 'O(n log n)',
    generate: (arr) => quickSort(arr),
    vizType: 'array',
    snippet: 'quickSort',
    defaultInput: [10, 7, 8, 9, 1, 5],
    inputLabel: 'Array (comma-separated)',
    parseInput: parseIntArray,
  },

  // Searching
  binarySearch: {
    id: 'binarySearch', label: 'Binary Search', category: 'Searching', icon: '🔍',
    timeAvg: 'O(log n)', timeBest: 'O(1)', space: 'O(1)',
    description: 'Halve the search space each step. Requires a sorted array.',
    tag: 'O(log n)',
    generate: (arr) => binarySearch(arr, arr._target ?? arr[Math.floor(arr.length / 2)]),
    vizType: 'array',
    snippet: 'binarySearch',
    defaultInput: (() => { const a = [2, 3, 4, 10, 40]; a._target = 10; return a; })(),
    inputLabel: 'Sorted array, then target (e.g. 2,3,4,10,40,?10)',
    parseInput: parseBinarySearchInput,
  },
  twoPointers: {
    id: 'twoPointers', label: 'Two Pointers', category: 'Searching', icon: '↔',
    timeAvg: 'O(n)', timeBest: 'O(1)', space: 'O(1)',
    description: 'Use two indices moving toward each other to find pairs. Classic interview pattern.',
    tag: 'O(n)',
    generate: (arr) => twoPointers(arr, arr._target ?? 9),
    vizType: 'array',
    snippet: 'twoPointers',
    defaultInput: (() => { const a = [1, 2, 3, 4, 6]; a._target = 6; return a; })(),
    inputLabel: 'Array then target (e.g. 1,2,3,4,6,?6)',
    parseInput: parseBinarySearchInput,
  },
  slidingWindow: {
    id: 'slidingWindow', label: 'Sliding Window', category: 'Searching', icon: '▭',
    timeAvg: 'O(n)', timeBest: 'O(n)', space: 'O(1)',
    description: 'Max sum of subarray of fixed size k. Slide window to avoid recomputation.',
    tag: 'O(n)',
    generate: (arr) => slidingWindow(arr, arr._k ?? 3),
    vizType: 'array',
    snippet: 'slidingWindow',
    defaultInput: (() => { const a = [2, 1, 5, 1, 3, 2]; a._k = 3; return a; })(),
    inputLabel: 'Array then k (e.g. 2,1,5,1,3,2,k3)',
    parseInput: parseSlidingWindowInput,
  },

  // Graphs
  bfs: {
    id: 'bfs', label: 'BFS', category: 'Graphs', icon: '◎',
    timeAvg: 'O(V+E)', timeBest: 'O(1)', space: 'O(V)',
    description: 'Breadth-First Search: explore level by level using a queue. Finds shortest path.',
    tag: 'O(V+E)',
    generate: (grid) => bfs(grid),
    vizType: 'grid',
    snippet: 'bfs',
    defaultInput: makeDefaultGrid(),
    inputLabel: null,
    parseInput: null,
  },
  dfs: {
    id: 'dfs', label: 'DFS', category: 'Graphs', icon: '↓',
    timeAvg: 'O(V+E)', timeBest: 'O(1)', space: 'O(V)',
    description: 'Depth-First Search: explore as deep as possible using a stack. Does not guarantee shortest path.',
    tag: 'O(V+E)',
    generate: (grid) => dfs(grid),
    vizType: 'grid',
    snippet: 'dfs',
    defaultInput: makeDefaultGrid(),
    inputLabel: null,
    parseInput: null,
  },

  // Trees
  bstInsert: {
    id: 'bstInsert', label: 'BST Insert', category: 'Trees', icon: '🌲',
    timeAvg: 'O(log n)', timeBest: 'O(log n)', space: 'O(n)',
    description: 'Insert values one by one, maintaining BST property: left < root < right.',
    tag: 'O(log n)',
    generate: (vals) => {
      const { steps } = bstInsertMany(vals);
      return steps;
    },
    vizType: 'tree',
    snippet: 'bstInsert',
    defaultInput: [5, 3, 7, 1, 4, 6, 8],
    inputLabel: 'Values to insert (comma-separated)',
    parseInput: parseIntArray,
  },
  bstSearch: {
    id: 'bstSearch', label: 'BST Search', category: 'Trees', icon: '🔎',
    timeAvg: 'O(log n)', timeBest: 'O(1)', space: 'O(log n)',
    description: 'Search a BST by going left or right at each node based on comparison.',
    tag: 'O(log n)',
    generate: (vals) => {
      const target = vals._target ?? vals[0];
      const treeVals = vals._tree ?? [5, 3, 7, 1, 4, 6, 8];
      const { finalNodes, finalRoot } = bstInsertMany(treeVals);
      return bstSearch(finalNodes, finalRoot, target);
    },
    vizType: 'tree',
    snippet: 'bstSearch',
    defaultInput: (() => { const a = []; a._target = 4; a._tree = [5, 3, 7, 1, 4, 6, 8]; return a; })(),
    inputLabel: 'Tree values, then target (e.g. 5,3,7,1,4,6,8,?4)',
    parseInput: parseBSTSearchInput,
  },
  bstInorder: {
    id: 'bstInorder', label: 'Inorder Traversal', category: 'Trees', icon: '↶',
    timeAvg: 'O(n)', timeBest: 'O(n)', space: 'O(n)',
    description: 'Left → Root → Right traversal. Visits BST nodes in sorted order.',
    tag: 'O(n)',
    generate: (vals) => {
      const { finalNodes, finalRoot } = bstInsertMany(vals);
      return bstInorder(finalNodes, finalRoot);
    },
    vizType: 'tree',
    snippet: 'bstInorder',
    defaultInput: [5, 3, 7, 1, 4, 6, 8],
    inputLabel: 'Tree values (comma-separated)',
    parseInput: parseIntArray,
  },
};

const CATEGORIES = ['Sorting', 'Searching', 'Graphs', 'Trees'];

// ─── Input Parsers ────────────────────────────────────────────
function parseIntArray(str) {
  const nums = str.split(',').map(s => parseInt(s.trim(), 10)).filter(n => !isNaN(n));
  return nums.length > 0 ? nums : null;
}

function parseBinarySearchInput(str) {
  // Format: "2,3,4,10,40,?10" — ? separates array from target
  const parts = str.split('?');
  const arr = parseIntArray(parts[0]);
  if (!arr) return null;
  const target = parts[1] ? parseInt(parts[1].trim(), 10) : arr[Math.floor(arr.length / 2)];
  if (isNaN(target)) return null;
  arr._target = target;
  return arr;
}

function parseSlidingWindowInput(str) {
  // Format: "2,1,5,1,3,2,k3"
  const kMatch = str.match(/k(\d+)/i);
  const k = kMatch ? parseInt(kMatch[1], 10) : 3;
  const arr = parseIntArray(str.replace(/k\d+/i, ''));
  if (!arr) return null;
  arr._k = k;
  return arr;
}

function parseBSTSearchInput(str) {
  const parts = str.split('?');
  const arr = parseIntArray(parts[0]);
  if (!arr) return null;
  const target = parts[1] ? parseInt(parts[1].trim(), 10) : arr[0];
  if (isNaN(target)) return null;
  const result = [];
  result._tree = arr;
  result._target = target;
  return result;
}

// ─── App State ────────────────────────────────────────────────
let currentAlgoId = null;
let steps = [];
let stepIndex = 0;
let currentInput = null;
let activeLang = 'python';

// ─── DOM Refs ─────────────────────────────────────────────────
const welcomeScreen  = document.getElementById('welcome-screen');
const algoView       = document.getElementById('algo-view');
const algoTitle      = document.getElementById('algo-title');
const algoDesc       = document.getElementById('algo-description');
const complexityEl   = document.getElementById('complexity-badges');
const vizEl          = document.getElementById('visualization');
const stepDesc       = document.getElementById('step-description');
const stepCounter    = document.getElementById('step-counter');
const stepBadge      = document.getElementById('step-badge');
const btnPrev        = document.getElementById('btn-prev');
const btnNext        = document.getElementById('btn-next');
const btnReset       = document.getElementById('btn-reset');
const btnRand        = document.getElementById('btn-rand');
const btnApply       = document.getElementById('btn-apply');
const customInput    = document.getElementById('custom-input');
const customInputArea= document.getElementById('custom-input-area');
const codeLines      = document.getElementById('code-lines');
const codeTabs       = document.querySelectorAll('.code-tab');
const algoSearch     = document.getElementById('algo-search');
const algoNav        = document.getElementById('algo-nav');

// ─── Sidebar ─────────────────────────────────────────────────
function buildSidebar(filter = '') {
  algoNav.innerHTML = '';
  for (const cat of CATEGORIES) {
    const catAlgos = Object.values(ALGOS).filter(a =>
      a.category === cat &&
      (filter === '' || a.label.toLowerCase().includes(filter.toLowerCase()))
    );
    if (catAlgos.length === 0) continue;

    const catDiv = document.createElement('div');
    catDiv.className = 'nav-category';
    catDiv.textContent = cat;
    algoNav.appendChild(catDiv);

    for (const algo of catAlgos) {
      const item = document.createElement('div');
      item.className = 'nav-item' + (algo.id === currentAlgoId ? ' active' : '');
      item.dataset.id = algo.id;
      item.innerHTML = `
        <span class="nav-icon">${algo.icon}</span>
        <span>${algo.label}</span>
        <span class="nav-tag">${algo.tag}</span>
      `;
      item.addEventListener('click', () => loadAlgo(algo.id));
      algoNav.appendChild(item);
    }
  }
}

algoSearch.addEventListener('input', () => buildSidebar(algoSearch.value));

// ─── Load Algorithm ───────────────────────────────────────────
function loadAlgo(id) {
  currentAlgoId = id;
  const algo = ALGOS[id];
  currentInput = algo.defaultInput;
  generateSteps();
  updateHeader(algo);
  updateCustomInputUI(algo);
  buildSidebar(algoSearch.value);
  welcomeScreen.classList.add('hidden');
  algoView.classList.remove('hidden');
}

function generateSteps() {
  const algo = ALGOS[currentAlgoId];
  steps = algo.generate(currentInput);
  stepIndex = 0;
  render();
}

function updateHeader(algo) {
  algoTitle.textContent = algo.label;
  algoDesc.textContent  = algo.description;
  complexityEl.innerHTML = `
    <div class="complexity-badge"><span class="label">Avg</span><span class="value">${algo.timeAvg}</span></div>
    <div class="complexity-badge"><span class="label">Best</span><span class="value">${algo.timeBest}</span></div>
    <div class="complexity-badge"><span class="label">Space</span><span class="value">${algo.space}</span></div>
  `;
}

function updateCustomInputUI(algo) {
  if (algo.inputLabel && algo.vizType !== 'grid') {
    customInputArea.style.display = 'flex';
    customInput.placeholder = algo.inputLabel;
  } else {
    customInputArea.style.display = 'none';
  }
}

// ─── Render ───────────────────────────────────────────────────
function render() {
  if (steps.length === 0) return;
  const step = steps[stepIndex];
  const algo = ALGOS[currentAlgoId];

  // Visualization
  if (algo.vizType === 'array') {
    renderArray(vizEl, step, currentAlgoId);
  } else if (algo.vizType === 'grid') {
    renderGrid(vizEl, step);
  } else if (algo.vizType === 'tree') {
    renderTree(vizEl, step);
  }

  // Step info
  stepDesc.textContent = step.description ?? '';
  stepCounter.textContent = `Step ${stepIndex + 1} of ${steps.length}`;
  stepBadge.textContent   = `${stepIndex + 1} / ${steps.length}`;

  // Controls
  btnPrev.disabled = stepIndex === 0;
  btnNext.disabled = stepIndex === steps.length - 1;
  if (stepIndex === steps.length - 1) {
    btnNext.textContent = 'Done ✓';
    btnNext.classList.add('btn-primary');
  } else {
    btnNext.textContent = 'Next →';
  }

  // Code panel
  const snippetSet = snippets[algo.snippet];
  if (snippetSet) {
    const langLines = snippetSet[activeLang] ?? snippetSet.python;
    renderCode(codeLines, langLines, step.codeLine);
  }
}

// ─── Controls ─────────────────────────────────────────────────
btnNext.addEventListener('click', () => {
  if (stepIndex < steps.length - 1) { stepIndex++; render(); }
});
btnPrev.addEventListener('click', () => {
  if (stepIndex > 0) { stepIndex--; render(); }
});
btnReset.addEventListener('click', () => {
  stepIndex = 0; render();
});
btnRand.addEventListener('click', () => {
  const algo = ALGOS[currentAlgoId];
  if (!algo) return;
  if (algo.vizType === 'grid') {
    currentInput = makeDefaultGrid();
  } else if (algo.vizType === 'tree') {
    const count = Math.floor(Math.random() * 4) + 5;
    const vals = Array.from({ length: count }, () => Math.floor(Math.random() * 90) + 5);
    currentInput = [...new Set(vals)];
    if (algo.id === 'bstSearch') {
      const tgt = currentInput[Math.floor(Math.random() * currentInput.length)];
      const inp = [];
      inp._tree = [...currentInput];
      inp._target = tgt;
      currentInput = inp;
    }
  } else if (algo.id === 'binarySearch' || algo.id === 'twoPointers') {
    const arr = Array.from({ length: 8 }, () => Math.floor(Math.random() * 80) + 1).sort((a, b) => a - b);
    arr._target = arr[Math.floor(Math.random() * arr.length)];
    currentInput = arr;
  } else if (algo.id === 'slidingWindow') {
    const arr = Array.from({ length: 8 }, () => Math.floor(Math.random() * 20) + 1);
    arr._k = 3;
    currentInput = arr;
  } else {
    const count = Math.floor(Math.random() * 4) + 5;
    currentInput = Array.from({ length: count }, () => Math.floor(Math.random() * 90) + 5);
  }
  generateSteps();
});

btnApply.addEventListener('click', () => {
  const algo = ALGOS[currentAlgoId];
  if (!algo || !algo.parseInput) return;
  const parsed = algo.parseInput(customInput.value);
  if (!parsed) {
    customInput.style.borderColor = 'var(--red)';
    setTimeout(() => customInput.style.borderColor = '', 1000);
    return;
  }
  currentInput = parsed;
  generateSteps();
  customInput.value = '';
});

customInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') btnApply.click();
});

// Keyboard shortcuts
document.addEventListener('keydown', e => {
  if (e.target === customInput || e.target === algoSearch) return;
  if (e.key === 'ArrowRight' || e.key === 'l') btnNext.click();
  if (e.key === 'ArrowLeft'  || e.key === 'h') btnPrev.click();
  if (e.key === 'r') btnReset.click();
});

// ─── Code Language Tabs ───────────────────────────────────────
codeTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    codeTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    activeLang = tab.dataset.lang;
    render();
  });
});

// ─── Init ─────────────────────────────────────────────────────
buildSidebar();
