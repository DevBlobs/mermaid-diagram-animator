import mermaid from "mermaid";
import { useCallback, useEffect, useRef, useState } from "react";
import { clamp } from "../../../shared/lib/clamp";
import { playPlan } from "./animateSvg";
import { createPlaybackPlan } from "./svgQuery";
import { prepareSvgForAnimation, resetSvgVisibility } from "./svgStyles";
import type { PlaybackPlan } from "./types";

mermaid.initialize({
  startOnLoad: false,
  securityLevel: "loose",
  theme: "base",
  flowchart: {
    htmlLabels: false,
    curve: "basis",
  },
  themeVariables: {
    background: "#111114",
    primaryColor: "#151518",
    primaryBorderColor: "#ff4b4b",
    primaryTextColor: "#f7f7f8",
    lineColor: "#8b1e24",
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif",
  },
});

export function useAnimatedMermaid(source: string) {
  const svgHostRef = useRef<HTMLDivElement | null>(null);
  const planRef = useRef<PlaybackPlan | null>(null);
  const controllerRef = useRef<AbortController | null>(null);
  const activeAnimationsRef = useRef(new Set<Animation>());
  const pauseResolversRef = useRef<Array<() => void>>([]);
  const isPausedRef = useRef(false);
  const isRunningRef = useRef(false);
  const [speed, setSpeedState] = useState(1);
  const speedRef = useRef(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLooping, setIsLooping] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const stop = useCallback(() => {
    controllerRef.current?.abort();
    controllerRef.current = null;
    activeAnimationsRef.current.forEach((animation) => animation.cancel());
    activeAnimationsRef.current.clear();
    pauseResolversRef.current.splice(0).forEach((resolve) => resolve());
    isPausedRef.current = false;
    isRunningRef.current = false;
    setIsPlaying(false);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const host = svgHostRef.current;

    stop();

    if (!host || !source.trim()) {
      planRef.current = null;
      if (host) {
        host.innerHTML = "";
      }
      return;
    }

    const render = async () => {
      try {
        const id = `mermaid-${Date.now()}-${Math.round(Math.random() * 100_000)}`;
        const { svg } = await mermaid.render(id, source);

        if (cancelled) {
          return;
        }

        host.innerHTML = svg;
        const svgElement = host.querySelector<SVGSVGElement>("svg");

        if (!svgElement) {
          throw new Error("Mermaid did not return an SVG diagram.");
        }

        injectGlowFilter(svgElement);
        const plan = createPlaybackPlan(svgElement);
        prepareSvgForAnimation(svgElement, plan);
        resetSvgVisibility(plan);
        planRef.current = plan;
        setError(null);
      } catch (renderError) {
        if (!cancelled) {
          planRef.current = null;
          host.innerHTML = "";
          setError(renderError instanceof Error ? renderError.message : "Не удалось отрендерить Mermaid диаграмму.");
        }
      }
    };

    void render();

    return () => {
      cancelled = true;
    };
  }, [source, stop]);

  const play = useCallback(() => {
    const plan = planRef.current;

    if (!plan) {
      return;
    }

    if (isRunningRef.current && isPausedRef.current) {
      isPausedRef.current = false;
      activeAnimationsRef.current.forEach((animation) => animation.play());
      pauseResolversRef.current.splice(0).forEach((resolve) => resolve());
      setIsPlaying(true);
      return;
    }

    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;
    isRunningRef.current = true;
    isPausedRef.current = false;
    setIsPlaying(true);

    const run = async () => {
      do {
        await playPlan(plan, {
          speed: speedRef.current,
          signal: controller.signal,
          registerAnimation: (animation) => {
            activeAnimationsRef.current.add(animation);
          },
          unregisterAnimation: (animation) => {
            activeAnimationsRef.current.delete(animation);
          },
          waitIfPaused: () => {
            if (!isPausedRef.current) {
              return Promise.resolve();
            }

            return new Promise<void>((resolve) => {
              pauseResolversRef.current.push(resolve);
            });
          },
        });
      } while (isLooping && !controller.signal.aborted);
    };

    void run()
      .catch((playError) => {
        if (playError instanceof DOMException && playError.name === "AbortError") {
          return;
        }

        setError(playError instanceof Error ? playError.message : "Ошибка анимации диаграммы.");
      })
      .finally(() => {
        if (controllerRef.current === controller) {
          controllerRef.current = null;
          isRunningRef.current = false;
          isPausedRef.current = false;
          setIsPlaying(false);
        }
      });
  }, [isLooping]);

  const pause = useCallback(() => {
    if (!isRunningRef.current) {
      return;
    }

    isPausedRef.current = true;
    activeAnimationsRef.current.forEach((animation) => animation.pause());
    setIsPlaying(false);
  }, []);

  const setSpeed = useCallback((value: number) => {
    const nextSpeed = clamp(value, 0.25, 2);
    speedRef.current = nextSpeed;
    setSpeedState(nextSpeed);
  }, []);

  const toggleLoop = useCallback(() => {
    setIsLooping((value) => !value);
  }, []);

  return {
    svgHostRef,
    isPlaying,
    isLooping,
    speed,
    error,
    play,
    pause,
    toggleLoop,
    setSpeed,
  };
}

function injectGlowFilter(svg: SVGSVGElement) {
  const defs = svg.querySelector("defs") ?? svg.insertBefore(document.createElementNS("http://www.w3.org/2000/svg", "defs"), svg.firstChild);
  const filter = document.createElementNS("http://www.w3.org/2000/svg", "filter");
  const blur = document.createElementNS("http://www.w3.org/2000/svg", "feGaussianBlur");
  const merge = document.createElementNS("http://www.w3.org/2000/svg", "feMerge");
  const glow = document.createElementNS("http://www.w3.org/2000/svg", "feMergeNode");
  const source = document.createElementNS("http://www.w3.org/2000/svg", "feMergeNode");

  filter.id = "diagramRedGlow";
  filter.setAttribute("filterUnits", "userSpaceOnUse");
  filter.setAttribute("x", "-4000");
  filter.setAttribute("y", "-4000");
  filter.setAttribute("width", "8000");
  filter.setAttribute("height", "8000");
  blur.setAttribute("stdDeviation", "4");
  blur.setAttribute("result", "redBlur");
  merge.append(glow, source);
  glow.setAttribute("in", "redBlur");
  source.setAttribute("in", "SourceGraphic");
  filter.append(blur, merge);
  defs.append(filter);
}
