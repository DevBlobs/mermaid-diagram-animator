import type { PlaybackPlan } from "./types";

const SHAPE_SELECTOR = "rect, circle, ellipse, polygon, path:not(.nodeLabel), use";
const TEXT_SELECTOR = "text, foreignObject, .label, .nodeLabel";

export function prepareSvgForAnimation(svg: SVGSVGElement, plan: PlaybackPlan) {
  svg.classList.add("animated-mermaid");
  svg.removeAttribute("width");
  svg.removeAttribute("height");
  svg.setAttribute("preserveAspectRatio", "xMidYMid meet");

  for (const node of plan.nodes) {
    node.group.classList.add("diagram-node");
    node.group.style.opacity = "0";

    node.group.querySelectorAll<SVGGraphicsElement>(SHAPE_SELECTOR).forEach((shape) => {
      shape.classList.add("diagram-node-shape");
      shape.style.filter = "none";
    });

    node.group.querySelectorAll<SVGElement>(TEXT_SELECTOR).forEach((text) => {
      text.classList.add("diagram-node-text");
      text.style.opacity = "0";
    });
  }

  for (const edge of plan.edges) {
    edge.group.classList.add("diagram-edge");
    edge.group.style.opacity = "0";
    edge.path.classList.add("diagram-edge-path");
    edge.path.style.filter = "none";

    if (edge.label) {
      edge.label.classList.add("diagram-edge-label");
      edge.label.style.opacity = "0";
    }
  }
}

export function resetSvgVisibility(plan: PlaybackPlan) {
  for (const node of plan.nodes) {
    node.group.style.opacity = "0";
    node.group.querySelectorAll<SVGGraphicsElement>(".diagram-node-shape").forEach((shape) => {
      shape.style.strokeDasharray = "";
      shape.style.strokeDashoffset = "";
      shape.style.filter = "none";
    });
    node.group.querySelectorAll<SVGElement>(".diagram-node-text").forEach((text) => {
      text.style.opacity = "0";
    });
  }

  for (const edge of plan.edges) {
    edge.group.style.opacity = "0";
    edge.path.style.strokeDasharray = "";
    edge.path.style.strokeDashoffset = "";
    edge.path.style.filter = "none";
    edge.path.parentElement?.querySelectorAll(".energy-trace").forEach((trace) => trace.remove());

    if (edge.label) {
      edge.label.style.opacity = "0";
    }
  }
}
