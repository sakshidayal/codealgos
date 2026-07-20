// ─── Search Algorithm Step Generators ────────────────────────

// ── Binary Search ────────────────────────────────────────────
// Step shape: { array, left, right, mid, found, target, description, codeLine }
export function binarySearch(sortedArr, target) {
  const arr = [...sortedArr].sort((a, b) => a - b);
  const steps = [];
  let left = 0, right = arr.length - 1;

  steps.push({
    array: [...arr], left, right, mid: -1, found: -1, target,
    description: `Binary Search for ${target}. Array must be sorted. left=${left}, right=${right}.`,
    codeLine: 0,
  });

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    steps.push({
      array: [...arr], left, right, mid, found: -1, target,
      description: `mid = ⌊(${left}+${right})/2⌋ = ${mid}. Check arr[${mid}]=${arr[mid]}`,
      codeLine: 3,
    });

    if (arr[mid] === target) {
      steps.push({
        array: [...arr], left, right, mid, found: mid, target,
        description: `Found ${target} at index ${mid}!`,
        codeLine: 4,
      });
      return steps;
    } else if (arr[mid] < target) {
      steps.push({
        array: [...arr], left, right: right, mid, found: -1, target,
        description: `arr[${mid}]=${arr[mid]} < ${target} → search right half. left = ${mid+1}`,
        codeLine: 6,
      });
      left = mid + 1;
    } else {
      steps.push({
        array: [...arr], left, right, mid, found: -1, target,
        description: `arr[${mid}]=${arr[mid]} > ${target} → search left half. right = ${mid-1}`,
        codeLine: 8,
      });
      right = mid - 1;
    }
  }

  steps.push({
    array: [...arr], left, right, mid: -1, found: -2, target,
    description: `left > right — ${target} not found in array.`,
    codeLine: 10,
  });
  return steps;
}

// ── Two Pointers ─────────────────────────────────────────────
// Two Sum variant: find pair that sums to target in sorted array
// Step shape: { array, left, right, found, target, sum, description, codeLine }
export function twoPointers(inputArr, target) {
  const arr = [...inputArr].sort((a, b) => a - b);
  const steps = [];
  let left = 0, right = arr.length - 1;

  steps.push({
    array: [...arr], left, right, found: false, target,
    sum: null,
    description: `Two Pointers: find pair summing to ${target} in sorted array. left=0, right=${right}.`,
    codeLine: 0,
  });

  while (left < right) {
    const sum = arr[left] + arr[right];
    steps.push({
      array: [...arr], left, right, found: false, target, sum,
      description: `arr[${left}]=${arr[left]} + arr[${right}]=${arr[right]} = ${sum} (target=${target})`,
      codeLine: 3,
    });

    if (sum === target) {
      steps.push({
        array: [...arr], left, right, found: true, target, sum,
        description: `Found pair! arr[${left}]=${arr[left]} + arr[${right}]=${arr[right]} = ${target}`,
        codeLine: 4,
      });
      return steps;
    } else if (sum < target) {
      steps.push({
        array: [...arr], left, right, found: false, target, sum,
        description: `Sum ${sum} < ${target} → move left pointer right to increase sum`,
        codeLine: 6,
      });
      left++;
    } else {
      steps.push({
        array: [...arr], left, right, found: false, target, sum,
        description: `Sum ${sum} > ${target} → move right pointer left to decrease sum`,
        codeLine: 8,
      });
      right--;
    }
  }

  steps.push({
    array: [...arr], left, right, found: false, target, sum: null,
    description: `No pair found that sums to ${target}.`,
    codeLine: 10,
  });
  return steps;
}

// ── Sliding Window (Max Sum Subarray of size k) ──────────────
// Step shape: { array, windowStart, windowEnd, currentSum, maxSum, maxStart, description, codeLine }
export function slidingWindow(inputArr, k) {
  const arr = [...inputArr];
  const steps = [];
  const n = arr.length;

  steps.push({
    array: [...arr], windowStart: 0, windowEnd: -1,
    currentSum: 0, maxSum: -Infinity, maxStart: -1, k,
    description: `Sliding Window: max subarray sum of size k=${k}. Build initial window.`,
    codeLine: 0,
  });

  let currentSum = 0;
  let maxSum = -Infinity;
  let maxStart = 0;

  // Build first window
  for (let i = 0; i < k; i++) {
    currentSum += arr[i];
    steps.push({
      array: [...arr], windowStart: 0, windowEnd: i,
      currentSum, maxSum, maxStart, k,
      description: `Add arr[${i}]=${arr[i]} to window. Current sum = ${currentSum}`,
      codeLine: 2,
    });
  }
  maxSum = currentSum;

  steps.push({
    array: [...arr], windowStart: 0, windowEnd: k - 1,
    currentSum, maxSum, maxStart: 0, k,
    description: `Initial window [0..${k-1}] sum = ${currentSum}. This is our current max.`,
    codeLine: 4,
  });

  // Slide window
  for (let i = k; i < n; i++) {
    currentSum += arr[i] - arr[i - k];
    steps.push({
      array: [...arr], windowStart: i - k + 1, windowEnd: i,
      currentSum, maxSum, maxStart, k,
      description: `Slide: add arr[${i}]=${arr[i]}, remove arr[${i-k}]=${arr[i-k]}. Sum = ${currentSum}`,
      codeLine: 6,
    });

    if (currentSum > maxSum) {
      maxSum = currentSum;
      maxStart = i - k + 1;
      steps.push({
        array: [...arr], windowStart: i - k + 1, windowEnd: i,
        currentSum, maxSum, maxStart, k,
        description: `New max! Sum=${maxSum} at window [${maxStart}..${i}]`,
        codeLine: 8,
      });
    }
  }

  steps.push({
    array: [...arr], windowStart: maxStart, windowEnd: maxStart + k - 1,
    currentSum: maxSum, maxSum, maxStart, k,
    description: `Done! Max sum = ${maxSum} in window [${maxStart}..${maxStart + k - 1}]`,
    codeLine: -1,
  });
  return steps;
}
