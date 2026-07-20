// ─── BST (Binary Search Tree) Step Generator ─────────────────
// Each step: { nodes: Map<id, {value,left,right}>, root, highlights, description, codeLine }

let nextId = 1;

function newNode(value) {
  return { id: nextId++, value, left: null, right: null };
}

function cloneNodes(nodes) {
  const m = new Map();
  for (const [id, n] of nodes) m.set(id, { ...n });
  return m;
}

function makeStep(nodes, root, opts = {}) {
  return {
    nodes: cloneNodes(nodes),
    root,
    visiting: opts.visiting ?? [],
    found:    opts.found    ?? [],
    path:     opts.path     ?? [],
    inserting:opts.inserting?? [],
    description: opts.description ?? '',
    codeLine: opts.codeLine ?? -1,
  };
}

// Build tree from array and return steps for successive insertions
export function bstInsertMany(values) {
  nextId = 1;
  const nodes = new Map();
  const steps = [];
  let root = null;

  steps.push(makeStep(nodes, root, {
    description: `Building BST by inserting values one by one: [${values.join(', ')}]`,
    codeLine: 0,
  }));

  function insert(rootId, value, path = []) {
    if (rootId === null) {
      const n = newNode(value);
      nodes.set(n.id, n);
      steps.push(makeStep(nodes, root, {
        inserting: [n.id],
        path,
        description: `Insert ${value}: no child here — place new node`,
        codeLine: 3,
      }));
      return n.id;
    }
    const node = nodes.get(rootId);
    steps.push(makeStep(nodes, root, {
      visiting: [rootId],
      path,
      description: `At node ${node.value}: ${value} ${value < node.value ? '<' : '>'} ${node.value} → go ${value < node.value ? 'left' : 'right'}`,
      codeLine: value < node.value ? 5 : 7,
    }));

    if (value < node.value) {
      node.left = insert(node.left, value, [...path, rootId]);
    } else {
      node.right = insert(node.right, value, [...path, rootId]);
    }
    nodes.set(rootId, node);
    return rootId;
  }

  for (const v of values) {
    steps.push(makeStep(nodes, root, {
      description: `— Inserting ${v} into BST —`,
      codeLine: 1,
    }));
    root = insert(root, v, []);
  }

  steps.push(makeStep(nodes, root, {
    description: `BST built with ${values.length} nodes. Left subtree < root < right subtree at every node.`,
    codeLine: -1,
  }));

  return { steps, finalNodes: nodes, finalRoot: root };
}

// BST Search steps, reusing an existing tree
export function bstSearch(nodes, root, target) {
  const steps = [];

  steps.push(makeStep(nodes, root, {
    description: `BST Search for ${target}. Start at root.`,
    codeLine: 0,
  }));

  function search(nodeId, path = []) {
    if (nodeId === null) {
      steps.push(makeStep(nodes, root, {
        path,
        description: `Reached null — ${target} is NOT in the tree.`,
        codeLine: 5,
      }));
      return;
    }
    const node = nodes.get(nodeId);
    steps.push(makeStep(nodes, root, {
      visiting: [nodeId],
      path,
      description: `Visit node ${node.value}. Compare with ${target}.`,
      codeLine: 1,
    }));

    if (node.value === target) {
      steps.push(makeStep(nodes, root, {
        found: [nodeId],
        path,
        description: `Found ${target}! BST search is O(log n) for balanced trees.`,
        codeLine: 2,
      }));
    } else if (target < node.value) {
      steps.push(makeStep(nodes, root, {
        visiting: [nodeId],
        path,
        description: `${target} < ${node.value} → go left`,
        codeLine: 3,
      }));
      search(node.left, [...path, nodeId]);
    } else {
      steps.push(makeStep(nodes, root, {
        visiting: [nodeId],
        path,
        description: `${target} > ${node.value} → go right`,
        codeLine: 4,
      }));
      search(node.right, [...path, nodeId]);
    }
  }

  search(root);
  return steps;
}

// Inorder traversal (produces sorted output)
export function bstInorder(nodes, root) {
  const steps = [];
  const result = [];

  steps.push(makeStep(nodes, root, {
    description: 'Inorder traversal: Left → Root → Right. Visits BST nodes in SORTED order.',
    codeLine: 0,
  }));

  function inorder(nodeId, path = []) {
    if (nodeId === null) return;
    const node = nodes.get(nodeId);

    steps.push(makeStep(nodes, root, {
      visiting: [nodeId],
      path,
      description: `At node ${node.value}: first recurse LEFT subtree`,
      codeLine: 1,
    }));
    inorder(node.left, [...path, nodeId]);

    result.push(node.value);
    steps.push(makeStep(nodes, root, {
      found: [nodeId],
      path: result.map(v => [...nodes.values()].find(n => n.value === v)?.id).filter(Boolean),
      description: `Visit node ${node.value}. Sorted output so far: [${result.join(', ')}]`,
      codeLine: 2,
    }));

    steps.push(makeStep(nodes, root, {
      visiting: [nodeId],
      path,
      description: `At node ${node.value}: now recurse RIGHT subtree`,
      codeLine: 3,
    }));
    inorder(node.right, [...path, nodeId]);
  }

  inorder(root);
  steps.push(makeStep(nodes, root, {
    description: `Inorder traversal complete. Sorted output: [${result.join(', ')}]`,
    codeLine: -1,
  }));
  return steps;
}
