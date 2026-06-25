export type PlaybackPlan = {
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  steps: AnimationStep[];
};

export type DiagramNode = {
  id: string;
  key: string | null;
  group: SVGGElement;
  x: number;
  y: number;
};

export type DiagramEdge = {
  id: string;
  group: SVGElement;
  path: SVGPathElement;
  label: SVGGElement | null;
  fromNodeId: string | null;
  toNodeId: string | null;
  x: number;
  y: number;
};

export type AnimationStep =
  | {
      type: "node";
      node: DiagramNode;
    }
  | {
      type: "edge";
      edge: DiagramEdge;
    };
