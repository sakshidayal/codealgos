// ─── Sorting Algorithm Step Generators ───────────────────────
// Each returns an array of step objects consumed by the visualizer.
// Step shape: { array, comparing, swapping, sorted, pivot, left, right, description, codeLine }

function makeStep(array, opts = {}) {
  return {
    array:       [...array],
    comparing:   opts.comparing  ?? [],
    swapping:    opts.swapping   ?? [],
    sorted:      opts.sorted     ?? [],
    pivot:       opts.pivot      ?? [],
    left:        opts.left       ?? [],
    right:       opts.right      ?? [],
    merging:     opts.merging    ?? [],
    description: opts.description ?? '',
    codeLine:    opts.codeLine   ?? -1,
  };
}

// ── Bubble Sort ──────────────────────────────────────────────
export function bubbleSort(inputArr) {
  const arr = [...inputArr];
  const steps = [];
  const n = arr.length;
  const sortedIdxs = new Set();

  steps.push(makeStep(arr, { description: 'Starting Bubble Sort. We repeatedly compare adjacent elements and swap if out of order.', codeLine: 0 }));

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - i - 1; j++) {
      steps.push(makeStep(arr, {
        comparing: [j, j + 1],
        sorted: [...sortedIdxs],
        description: `Compare arr[${j}]=${arr[j]} and arr[${j+1}]=${arr[j+1]}`,
        codeLine: 3,
      }));

      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
        steps.push(makeStep(arr, {
          swapping: [j, j + 1],
          sorted: [...sortedIdxs],
          description: `${arr[j+1]} > ${arr[j]}, swap them → [${arr.join(', ')}]`,
          codeLine: 5,
        }));
      }
    }
    sortedIdxs.add(n - 1 - i);
    if (!swapped) {
      for (let k = 0; k < n; k++) sortedIdxs.add(k);
      steps.push(makeStep(arr, { sorted: [...sortedIdxs], description: 'No swaps this pass — array is sorted early!', codeLine: 8 }));
      break;
    }
  }

  sortedIdxs.add(0);
  steps.push(makeStep(arr, { sorted: [...sortedIdxs], description: `Bubble Sort complete! Final: [${arr.join(', ')}]`, codeLine: -1 }));
  return steps;
}

// ── Selection Sort ───────────────────────────────────────────
export function selectionSort(inputArr) {
  const arr = [...inputArr];
  const steps = [];
  const n = arr.length;
  const sortedIdxs = new Set();

  steps.push(makeStep(arr, { description: 'Selection Sort: find the minimum element each pass and place it at the front.', codeLine: 0 }));

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    steps.push(makeStep(arr, {
      pivot: [minIdx],
      sorted: [...sortedIdxs],
      description: `Pass ${i+1}: current minimum candidate is arr[${i}]=${arr[i]}`,
      codeLine: 2,
    }));

    for (let j = i + 1; j < n; j++) {
      steps.push(makeStep(arr, {
        comparing: [minIdx, j],
        sorted: [...sortedIdxs],
        description: `Compare arr[${j}]=${arr[j]} with current min arr[${minIdx}]=${arr[minIdx]}`,
        codeLine: 3,
      }));

      if (arr[j] < arr[minIdx]) {
        minIdx = j;
        steps.push(makeStep(arr, {
          pivot: [minIdx],
          sorted: [...sortedIdxs],
          description: `New minimum found: arr[${minIdx}]=${arr[minIdx]}`,
          codeLine: 4,
        }));
      }
    }

    if (minIdx !== i) {
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      steps.push(makeStep(arr, {
        swapping: [i, minIdx],
        sorted: [...sortedIdxs],
        description: `Swap minimum ${arr[i]} into position ${i}`,
        codeLine: 6,
      }));
    }
    sortedIdxs.add(i);
  }
  sortedIdxs.add(n - 1);
  steps.push(makeStep(arr, { sorted: [...sortedIdxs], description: `Selection Sort complete! [${arr.join(', ')}]`, codeLine: -1 }));
  return steps;
}

// ── Insertion Sort ───────────────────────────────────────────
export function insertionSort(inputArr) {
  const arr = [...inputArr];
  const steps = [];
  const n = arr.length;

  steps.push(makeStep(arr, { sorted: [0], description: 'Insertion Sort: build the sorted portion one element at a time (left to right).', codeLine: 0 }));

  for (let i = 1; i < n; i++) {
    const key = arr[i];
    let j = i - 1;
    steps.push(makeStep(arr, {
      comparing: [i],
      sorted: Array.from({length: i}, (_, k) => k),
      description: `Pick arr[${i}]=${key} — insert it into the sorted portion`,
      codeLine: 1,
    }));

    while (j >= 0 && arr[j] > key) {
      steps.push(makeStep(arr, {
        comparing: [j, j + 1],
        sorted: Array.from({length: i}, (_, k) => k),
        description: `arr[${j}]=${arr[j]} > ${key}, shift right`,
        codeLine: 3,
      }));
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
    steps.push(makeStep(arr, {
      swapping: [j + 1],
      sorted: Array.from({length: i + 1}, (_, k) => k),
      description: `Place ${key} at position ${j+1} → [${arr.join(', ')}]`,
      codeLine: 5,
    }));
  }
  steps.push(makeStep(arr, { sorted: Array.from({length: n}, (_, k) => k), description: `Insertion Sort complete! [${arr.join(', ')}]`, codeLine: -1 }));
  return steps;
}

// ── Merge Sort ───────────────────────────────────────────────
export function mergeSort(inputArr) {
  const arr = [...inputArr];
  const steps = [];

  steps.push(makeStep(arr, { description: 'Merge Sort: recursively split the array in half, then merge sorted halves.', codeLine: 0 }));

  function merge(array, left, mid, right) {
    const leftArr  = array.slice(left, mid + 1);
    const rightArr = array.slice(mid + 1, right + 1);
    let i = 0, j = 0, k = left;

    while (i < leftArr.length && j < rightArr.length) {
      steps.push(makeStep(array, {
        comparing: [left + i, mid + 1 + j],
        merging: Array.from({length: right - left + 1}, (_, x) => left + x),
        description: `Merge: compare ${leftArr[i]} and ${rightArr[j]}`,
        codeLine: 7,
      }));

      if (leftArr[i] <= rightArr[j]) {
        array[k++] = leftArr[i++];
      } else {
        array[k++] = rightArr[j++];
      }
      steps.push(makeStep(array, {
        swapping: [k - 1],
        merging: Array.from({length: right - left + 1}, (_, x) => left + x),
        description: `Place ${array[k-1]} at index ${k-1}`,
        codeLine: 9,
      }));
    }
    while (i < leftArr.length) { array[k++] = leftArr[i++]; }
    while (j < rightArr.length) { array[k++] = rightArr[j++]; }
  }

  function sort(array, left, right) {
    if (left >= right) return;
    const mid = Math.floor((left + right) / 2);
    steps.push(makeStep(array, {
      comparing: Array.from({length: right - left + 1}, (_, x) => left + x),
      description: `Split [${array.slice(left, right+1).join(', ')}] at index ${mid}`,
      codeLine: 3,
    }));
    sort(array, left, mid);
    sort(array, mid + 1, right);
    merge(array, left, mid, right);
  }

  sort(arr, 0, arr.length - 1);
  const allIdxs = Array.from({length: arr.length}, (_, k) => k);
  steps.push(makeStep(arr, { sorted: allIdxs, description: `Merge Sort complete! [${arr.join(', ')}]`, codeLine: -1 }));
  return steps;
}

// ── Quick Sort ───────────────────────────────────────────────
export function quickSort(inputArr) {
  const arr = [...inputArr];
  const steps = [];
  const sortedIdxs = new Set();

  steps.push(makeStep(arr, { description: 'Quick Sort: choose a pivot, partition array so smaller elements are left, larger are right.', codeLine: 0 }));

  function partition(array, low, high) {
    const pivotVal = array[high];
    let i = low - 1;

    steps.push(makeStep(array, {
      pivot: [high],
      left: [low],
      right: [high - 1],
      sorted: [...sortedIdxs],
      description: `Pivot = ${pivotVal} (last element). Partitioning range [${low}..${high}]`,
      codeLine: 2,
    }));

    for (let j = low; j < high; j++) {
      steps.push(makeStep(array, {
        pivot: [high],
        comparing: [j, i + 1],
        sorted: [...sortedIdxs],
        description: `arr[${j}]=${array[j]} vs pivot=${pivotVal}`,
        codeLine: 4,
      }));

      if (array[j] <= pivotVal) {
        i++;
        [array[i], array[j]] = [array[j], array[i]];
        steps.push(makeStep(array, {
          pivot: [high],
          swapping: [i, j],
          sorted: [...sortedIdxs],
          description: `${array[j]} ≤ pivot, swap arr[${i}] and arr[${j}]`,
          codeLine: 6,
        }));
      }
    }

    [array[i + 1], array[high]] = [array[high], array[i + 1]];
    sortedIdxs.add(i + 1);
    steps.push(makeStep(array, {
      swapping: [i + 1, high],
      sorted: [...sortedIdxs],
      description: `Place pivot ${pivotVal} at its final position ${i+1}`,
      codeLine: 8,
    }));
    return i + 1;
  }

  function sort(array, low, high) {
    if (low < high) {
      const pi = partition(array, low, high);
      sort(array, low, pi - 1);
      sort(array, pi + 1, high);
    } else if (low === high) {
      sortedIdxs.add(low);
    }
  }

  sort(arr, 0, arr.length - 1);
  const allIdxs = Array.from({length: arr.length}, (_, k) => k);
  steps.push(makeStep(arr, { sorted: allIdxs, description: `Quick Sort complete! [${arr.join(', ')}]`, codeLine: -1 }));
  return steps;
}
