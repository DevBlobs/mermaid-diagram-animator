import { DiagramViewport, PlaybackControls, useAnimatedMermaid } from "../../../features/diagram-animation";
import { CodeEditor } from "../../../shared/ui/CodeEditor";

type DiagramPlayerProps = {
  source: string;
  onSourceChange: (value: string) => void;
};

export function DiagramPlayer({ source, onSourceChange }: DiagramPlayerProps) {
  const player = useAnimatedMermaid(source);

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand-mark">M</div>
        <h1>Mermaid Animator</h1>
      </header>

      <PlaybackControls
        isPlaying={player.isPlaying}
        isLooping={player.isLooping}
        speed={player.speed}
        onPlay={player.play}
        onPause={player.pause}
        onLoopToggle={player.toggleLoop}
        onSpeedChange={player.setSpeed}
      />

      <section className="workspace" aria-label="Mermaid animation workspace">
        <CodeEditor value={source} onChange={onSourceChange} />
        <DiagramViewport error={player.error} svgRef={player.svgHostRef} />
      </section>
    </main>
  );
}
