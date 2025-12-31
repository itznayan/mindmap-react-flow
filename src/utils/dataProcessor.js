export function processMindmapData(data, expandedNodes) {
  const nodes = [];
  const edges = [];
  const positions = new Map();
  const nodeMap = new Map();

  const processNode = (
    node,
    parentId = null,
    parentNode = null,
    level = 0,
    index = 0,
    total = 1
  ) => {
    const id = node.id;
    const expanded = expandedNodes.has(id);
    const hasChildren = node.children && node.children.length > 0;

    nodeMap.set(id, node);

    const position = calculatePosition(
      node,
      level,
      parentId,
      parentNode,
      index,
      total,
      positions,
      expandedNodes,
      nodeMap
    );
    positions.set(id, position);

    const color = getNodeColor(level);

    nodes.push({
      id,
      type: "mindmapNode",
      position,
      data: {
        label: node.label,
        summary: node.summary,
        level,
        hasChildren,
        isExpanded: expanded,
      },
      style: {
        background: color.background,
        border: `2px solid ${color.border}`,
        borderRadius: "50px",
        padding: "10px 20px",
        color: "#fff",
        fontSize: level === 0 ? "18px" : level === 1 ? "16px" : "14px",
        fontWeight: level === 0 ? "bold" : "normal",
        minWidth: "120px",
        textAlign: "center",
      },
    });

    if (parentId) {
      const parentPos = positions.get(parentId) || { x: 500, y: 400 };
      const isAbove = position.y < parentPos.y;

      edges.push({
        id: `e${parentId}-${id}`,
        source: parentId,
        target: id,
        sourceHandle: isAbove ? "top" : "bottom",
        targetHandle: isAbove ? "bottom" : "top",
        type: "default",
        animated: false,
        style: { stroke: "#94a3b8", strokeWidth: 2 },
      });
    }

    if (expanded && hasChildren) {
      node.children.forEach((child, idx) => {
        processNode(child, id, node, level + 1, idx, node.children.length);
      });
    }
  };

  if (data.root) {
    processNode(data.root);
  }

  return { nodes, edges };
}

function calculatePosition(
  node,
  level,
  parentId,
  parentNode,
  index,
  total,
  positions,
  expandedNodes,
  nodeMap
) {
  if (level === 0) return { x: 500, y: 400 };

  const parentPos = positions.get(parentId) || { x: 500, y: 400 };
  const expanded = expandedNodes.has(node.id);
  const hasChildren = node.children && node.children.length > 0;
  const baseRadius = level === 1 ? 300 : 240;

  const nodeWidth = 180;
  const nodeHeight = 60;
  const buffer = 50;
  const baseSpacing = nodeWidth + buffer;
  const minSpacing = nodeWidth + buffer;
  const multiplier = 5.5;

  const countVisibleDescendants = (n) => {
    if (!n.children) return 0;
    if (!expandedNodes.has(n.id)) return 0;
    return n.children.reduce(
      (acc, c) => acc + 1 + countVisibleDescendants(c),
      0
    );
  };

  let siblingSpacings = [];
  if (parentNode && parentNode.children) {
    parentNode.children.forEach((sibling) => {
      if (
        expandedNodes.has(sibling.id) &&
        sibling.children &&
        sibling.children.length > 0
      ) {
        const descendantCount = countVisibleDescendants(sibling);
        siblingSpacings.push(
          Math.max(
            baseSpacing * multiplier,
            sibling.children.length * baseSpacing * 1.5,
            minSpacing * (sibling.children.length + 1)
          )
        );
      } else {
        siblingSpacings.push(Math.max(baseSpacing, minSpacing));
      }
    });
  } else {
    siblingSpacings = Array(total).fill(baseSpacing);
  }

  let x, y;

  if (level === 1) {
    const half = Math.ceil(total / 2);
    const above = index < half;
    if (above) {
      const offset = siblingSpacings.slice(0, index).reduce((a, b) => a + b, 0);
      const mySpacing = siblingSpacings[index];
      x =
        parentPos.x -
        siblingSpacings.slice(0, half).reduce((a, b) => a + b, 0) / 2 +
        offset +
        mySpacing / 2;
      y = parentPos.y - baseRadius;
    } else {
      const offset = siblingSpacings
        .slice(half, index)
        .reduce((a, b) => a + b, 0);
      const mySpacing = siblingSpacings[index];
      x =
        parentPos.x -
        siblingSpacings.slice(half).reduce((a, b) => a + b, 0) / 2 +
        offset +
        mySpacing / 2;
      y = parentPos.y + baseRadius;
    }
  } else {
    const centerY = 400;
    const isParentAbove = parentPos.y < centerY;

    if (parentNode && parentNode.children) {
      siblingSpacings = [];
      parentNode.children.forEach((sibling) => {
        if (
          expandedNodes.has(sibling.id) &&
          sibling.children &&
          sibling.children.length > 0
        ) {
          const descendantCount = countVisibleDescendants(sibling);
          siblingSpacings.push(
            Math.max(
              baseSpacing * 3.0,
              sibling.children.length * baseSpacing * 1.3,
              minSpacing * (sibling.children.length + 1)
            )
          );
        } else {
          siblingSpacings.push(Math.max(baseSpacing * 0.95, minSpacing * 0.9));
        }
      });
    }

    if (total === 1) {
      x = parentPos.x;
      y = isParentAbove ? parentPos.y - baseRadius : parentPos.y + baseRadius;
    } else {
      const offset = siblingSpacings.slice(0, index).reduce((a, b) => a + b, 0);
      const mySpacing = siblingSpacings[index];
      const totalWidth = siblingSpacings.reduce((a, b) => a + b, 0);
      x = parentPos.x - totalWidth / 2 + offset + mySpacing / 2;
      y = isParentAbove ? parentPos.y - baseRadius : parentPos.y + baseRadius;
    }
  }

  return { x, y };
}

function getNodeColor(level) {
  const colors = [
    { background: "#3b82f6", border: "#1e40af" },
    { background: "#10b981", border: "#059669" },
    { background: "#f59e0b", border: "#d97706" },
    { background: "#a855f7", border: "#9333ea" },
    { background: "#ef4444", border: "#dc2626" },
  ];
  return colors[Math.min(level, colors.length - 1)];
}

export function getNodeById(data, nodeId) {
  const find = (node) => {
    if (node.id === nodeId) return node;
    if (node.children) {
      for (const c of node.children) {
        const found = find(c);
        if (found) return found;
      }
    }
    return null;
  };
  return find(data.root);
}

export function updateNodeInData(data, nodeId, updates) {
  const update = (node) => {
    if (node.id === nodeId) return { ...node, ...updates };
    if (node.children) return { ...node, children: node.children.map(update) };
    return node;
  };
  return { ...data, root: update(data.root) };
}
