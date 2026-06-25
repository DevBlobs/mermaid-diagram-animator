import type { AnimationStep, DiagramEdge, DiagramNode, PlaybackPlan } from "./types";
import { resetSvgVisibility } from "./svgStyles";

const SHAPE_SELECTOR = ".diagram-node-shape";
const TEXT_SELECTOR = ".diagram-node-text";

type PlaybackOptions = {
  speed: number;
  signal: AbortSignal;
  registerAnimation: (animation: Animation) => void;
  unregisterAnimation: (animation: Animation) => void;
  waitIfPaused: () => Promise<void>;
};

export async function playPlan(plan: PlaybackPlan, options: PlaybackOptions) {
  resetSvgVisibility(plan);

  for (const step of plan.steps) {
    assertActive(options.signal);
    await options.waitIfPaused();

    if (step.type === "node") {
      await revealNode(step.node, options);
    } else {
      await revealEdge(step.edge, options);
    }
  }
}

async function revealNode(node: DiagramNode, options: PlaybackOptions) {
  node.group.style.opacity = "1";
  await options.waitIfPaused();

  const shapes = Array.from(node.group.querySelectorAll<SVGGraphicsElement>(SHAPE_SELECTOR));
  const texts = Array.from(node.group.querySelectorAll<SVGElement>(TEXT_SELECTOR));
  const duration = scaled(620, options.speed);

  await Promise.all(
    shapes.map(async (shape) => {
      const length = getElementLength(shape);
      shape.style.strokeDasharray = `${length}`;
      shape.style.strokeDashoffset = `${length}`;
      await runAnimation(
        shape,
        [
          { strokeDashoffset: length },
          { strokeDashoffset: 0 },
        ],
        { duration, easing: "cubic-bezier(.2,.7,.2,1)" },
        options,
      );
      shape.style.strokeDashoffset = "0";
    }),
  );

  assertActive(options.signal);
  await options.waitIfPaused();

  await Promise.all(
    texts.map((text) =>
      runAnimation(text, [{ opacity: 0 }, { opacity: 1 }], { duration: scaled(220, options.speed), easing: "ease-out" }, options),
    ),
  );

  texts.forEach((text) => {
    text.style.opacity = "1";
  });
  shapes.forEach((shape) => {
    shape.style.filter = "url(#diagramRedGlow)";
  });

  await delay(scaled(110, options.speed), options.signal);
}

async function revealEdge(edge: DiagramEdge, options: PlaybackOptions) {
  const length = edge.path.getTotalLength();
  const duration = scaled(Math.max(520, Math.min(length * 5, 1200)), options.speed);
  const trace = edge.path.cloneNode(false) as SVGPathElement;

  edge.group.style.opacity = "1";
  await options.waitIfPaused();
  edge.path.style.strokeDasharray = `${length}`;
  edge.path.style.strokeDashoffset = `${length}`;

  trace.removeAttribute("id");
  trace.classList.add("energy-trace");
  trace.style.strokeDasharray = `${Math.max(20, length * 0.12)} ${length}`;
  trace.style.strokeDashoffset = `${length}`;
  edge.path.after(trace);

  await Promise.all([
    runAnimation(
      edge.path,
      [
        { strokeDashoffset: length },
        { strokeDashoffset: 0 },
      ],
      { duration, easing: "linear" },
      options,
    ),
    runAnimation(
      trace,
      [
        { strokeDashoffset: length },
        { strokeDashoffset: 0 },
      ],
      { duration, easing: "linear" },
      options,
    ),
  ]);

  edge.path.style.strokeDasharray = "";
  edge.path.style.strokeDashoffset = "";
  edge.path.style.filter = "url(#diagramRedGlow)";
  trace.remove();

  if (edge.label) {
    await runAnimation(edge.label, [{ opacity: 0 }, { opacity: 1 }], { duration: scaled(180, options.speed), easing: "ease-out" }, options);
    edge.label.style.opacity = "1";
  }

  await delay(scaled(90, options.speed), options.signal);
}

function getElementLength(element: SVGGraphicsElement) {
  if ("getTotalLength" in element && typeof element.getTotalLength === "function") {
    try {
      const length = element.getTotalLength();

      if (Number.isFinite(length) && length > 0) {
        return length;
      }
    } catch {
      // BBox fallback keeps non-path shapes animatable across browsers.
    }
  }

  const box = element.getBBox();
  return Math.max(1, (box.width + box.height) * 2);
}

function scaled(duration: number, speed: number) {
  return duration / speed;
}

function runAnimation(element: Element, keyframes: Keyframe[], timing: KeyframeAnimationOptions, options: PlaybackOptions) {
  assertActive(options.signal);

  const animation = element.animate(keyframes, { ...timing, fill: "forwards" });
  const cancel = () => animation.cancel();

  element.getAnimations().forEach((existingAnimation) => {
    if (existingAnimation !== animation) {
      existingAnimation.cancel();
    }
  });
  options.signal.addEventListener("abort", cancel, { once: true });
  animation.addEventListener("finish", () => options.unregisterAnimation(animation), { once: true });
  animation.addEventListener("cancel", () => options.unregisterAnimation(animation), { once: true });
  options.registerAnimation(animation);

  return animation.finished.finally(() => {
    options.signal.removeEventListener("abort", cancel);
    options.unregisterAnimation(animation);
  });
}

function delay(duration: number, signal: AbortSignal) {
  assertActive(signal);

  return new Promise<void>((resolve, reject) => {
    const timer = window.setTimeout(resolve, duration);

    signal.addEventListener(
      "abort",
      () => {
        window.clearTimeout(timer);
        reject(new DOMException("Animation aborted", "AbortError"));
      },
      { once: true },
    );
  });
}

function assertActive(signal: AbortSignal) {
  if (signal.aborted) {
    throw new DOMException("Animation aborted", "AbortError");
  }
}
