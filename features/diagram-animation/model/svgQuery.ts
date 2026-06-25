import type { AnimationStep, DiagramEdge, DiagramNode, PlaybackPlan } from "./types";

const NODE_SELECTOR = "g.node";
const EDGE_SELECTOR = "g.edgePath, .edgePaths > path.flowchart-link, path.flowchart-link";

export function createPlaybackPlan(svg: SVGSVGElement): PlaybackPlan {
  const nodes = Array.from(svg.querySelectorAll<SVGGElement>(NODE_SELECTOR))
    .map(toDiagramNode)
    .filter((node): node is DiagramNode => Boolean(node))
    .sort(byPosition);

  const edges = Array.from(svg.querySelectorAll<SVGElement>(EDGE_SELECTOR))
    .map((edgeGroup, index) => toDiagramEdge(edgeGroup, nodes, index))
    .filter((edge): edge is DiagramEdge => Boolean(edge))
    .filter((edge, index, list) => list.findIndex((candidate) => candidate.path === edge.path) === index)
    .sort(byPosition);

  return {
    nodes,
    edges,
    steps: createBuildOrder(nodes, edges),
  };
}

function toDiagramNode(group: SVGGElement): DiagramNode | null {
  const box = readScreenBox(group);

  if (!box) {
    return null;
  }

  return {
    id: group.id || group.dataset.id || crypto.randomUUID(),
    key: getNodeKey(group),
    group,
    x: box.x + box.width / 2,
    y: box.y + box.height / 2,
  };
}

function toDiagramEdge(edgeGroup: SVGElement, nodes: DiagramNode[], index: number): DiagramEdge | null {
  const path = edgeGroup instanceof SVGPathElement ? edgeGroup : edgeGroup.querySelector<SVGPathElement>("path");

  if (!path) {
    return null;
  }

  const id = edgeGroup.id || path.id || `edge-${index}`;
  const label = findEdgeLabel(edgeGroup, id);
  const points = readPathEndpoints(path);
  const edgeKeys = getEdgeKeys(id || path.id);
  const parsedFromNode = edgeKeys ? findNodeByKey(nodes, edgeKeys.from) : null;
  const parsedToNode = edgeKeys ? findNodeByKey(nodes, edgeKeys.to) : null;

  return {
    id,
    group: edgeGroup,
    path,
    label,
    fromNodeId: parsedFromNode?.id ?? (points ? findNearestNode(nodes, points.start)?.id ?? null : null),
    toNodeId: parsedToNode?.id ?? (points ? findNearestNode(nodes, points.end)?.id ?? null : null),
    x: points ? (points.start.x + points.end.x) / 2 : readScreenBox(edgeGroup as SVGGraphicsElement)?.x ?? index,
    y: points ? (points.start.y + points.end.y) / 2 : readScreenBox(edgeGroup as SVGGraphicsElement)?.y ?? index,
  };
}

function createBuildOrder(nodes: DiagramNode[], edges: DiagramEdge[]): AnimationStep[] {
  const visibleNodes = new Set<string>();
  const usedEdges = new Set<string>();
  const steps: AnimationStep[] = [];
  const incomingNodeIds = new Set(edges.map((edge) => edge.toNodeId).filter((id): id is string => Boolean(id)));
  const roots = nodes.filter((node) => !incomingNodeIds.has(node.id));
  const startNodes = roots.length > 0 ? roots.sort(byPosition) : [...nodes].sort(byPosition);

  for (const node of startNodes) {
    visitNode(node);
  }

  for (const node of nodes) {
    if (!visibleNodes.has(node.id)) {
      visitNode(node);
    }
  }

  return steps;

  function visitNode(node: DiagramNode) {
    if (visibleNodes.has(node.id)) {
      return;
    }

    visibleNodes.add(node.id);
    steps.push({ type: "node", node });

    const outgoing = getOutgoingEdges(node);
    const targetNodes: DiagramNode[] = [];

    for (const edge of outgoing) {
      usedEdges.add(edge.id);
      steps.push({ type: "edge", edge });

      const target = nodes.find((candidate) => candidate.id === edge.toNodeId);

      if (target && !visibleNodes.has(target.id) && !targetNodes.some((candidate) => candidate.id === target.id)) {
        targetNodes.push(target);
      }
    }

    for (const target of targetNodes) {
      visitNode(target);
    }
  }

  function getOutgoingEdges(node: DiagramNode) {
    const outgoing = edges
      .filter((edge) => !usedEdges.has(edge.id) && edge.fromNodeId === node.id)
      .sort(compareOutgoingEdges);

    return outgoing;
  }
}

function byPosition<T extends { x: number; y: number }>(first: T, second: T) {
  const yDiff = first.y - second.y;
  return Math.abs(yDiff) > 16 ? yDiff : first.x - second.x;
}

function readBox(element: SVGGraphicsElement | null) {
  if (!element) {
    return null;
  }

  try {
    return element.getBBox();
  } catch {
    return null;
  }
}

function readScreenBox(element: SVGGraphicsElement | null) {
  if (!element) {
    return null;
  }

  const svg = element.ownerSVGElement;

  if (!svg) {
    return readBox(element);
  }

  const elementRect = element.getBoundingClientRect();
  const svgRect = svg.getBoundingClientRect();

  if (elementRect.width === 0 && elementRect.height === 0) {
    return readBox(element);
  }

  return {
    x: elementRect.left - svgRect.left,
    y: elementRect.top - svgRect.top,
    width: elementRect.width,
    height: elementRect.height,
  };
}

function readPathEndpoints(path: SVGPathElement) {
  try {
    const length = path.getTotalLength();

    if (!Number.isFinite(length) || length <= 0) {
      return null;
    }

    return {
      start: path.getPointAtLength(0),
      end: path.getPointAtLength(length),
    };
  } catch {
    return null;
  }
}

function compareOutgoingEdges(first: DiagramEdge, second: DiagramEdge) {
  const firstTargetX = first.toNodeId ? readScreenBox(first.path.ownerSVGElement?.querySelector<SVGGElement>(`#${CSS.escape(first.toNodeId)}`) ?? null)?.x : null;
  const secondTargetX = second.toNodeId ? readScreenBox(second.path.ownerSVGElement?.querySelector<SVGGElement>(`#${CSS.escape(second.toNodeId)}`) ?? null)?.x : null;
  const firstX = firstTargetX ?? first.x;
  const secondX = secondTargetX ?? second.x;

  return firstX - secondX;
}

function findNearestNode(nodes: DiagramNode[], point: DOMPoint) {
  return nodes.reduce<DiagramNode | null>((nearest, node) => {
    const distance = Math.hypot(node.x - point.x, node.y - point.y);

    if (!nearest) {
      return node;
    }

    const nearestDistance = Math.hypot(nearest.x - point.x, nearest.y - point.y);
    return distance < nearestDistance ? node : nearest;
  }, null);
}

function findNodeByKey(nodes: DiagramNode[], key: string) {
  return nodes.find((node) => node.key === key) ?? null;
}

function getNodeKey(group: SVGGElement) {
  const match = group.id.match(/-flowchart-(.+)-\d+$/);
  return match?.[1] ?? group.dataset.id ?? null;
}

function getEdgeKeys(edgeId: string) {
  const match = edgeId.match(/-L_(.+)_(.+)_\d+$/);

  if (!match) {
    return null;
  }

  return {
    from: match[1],
    to: match[2],
  };
}

function findEdgeLabel(edgeGroup: SVGElement, edgeId: string) {
  const graph = edgeGroup.ownerSVGElement;
  const labelClass = Array.from(edgeGroup.classList).find((className) => className.startsWith("LS-"));

  if (!graph || !labelClass) {
    return null;
  }

  return graph.querySelector<SVGGElement>(`g.edgeLabel.${CSS.escape(labelClass)}`) ?? graph.querySelector<SVGGElement>(`g[id="${CSS.escape(edgeId)}-label"]`);
}
