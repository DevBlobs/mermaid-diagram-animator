import type { RefObject } from "react";

type DiagramViewportProps = {
  svgRef: RefObject<HTMLDivElement | null>;
  error: string | null;
};

export function DiagramViewport({ svgRef, error }: DiagramViewportProps) {
  return (
    <section className="panel viewport-panel" aria-label="Diagram preview">
      <h2>Результат</h2>
      <div className="diagram-stage">
        <div ref={svgRef} className="diagram-svg-host" aria-live="polite" />
        {error ? <div className="diagram-error">{error}</div> : null}
      </div>
    </section>
  );
}
