import type { CSSProperties } from "react";

type PlaybackControlsProps = {
  isPlaying: boolean;
  isLooping: boolean;
  speed: number;
  onPlay: () => void;
  onPause: () => void;
  onLoopToggle: () => void;
  onSpeedChange: (value: number) => void;
};

export function PlaybackControls({ isPlaying, isLooping, speed, onPlay, onPause, onLoopToggle, onSpeedChange }: PlaybackControlsProps) {
  return (
    <section className="controls-panel" aria-label="Playback controls">
      <div className="button-row">
        <button className={isPlaying ? "control-button is-active" : "control-button"} type="button" onClick={onPlay}>
          <span className="control-icon" aria-hidden="true">▶</span>
          Play
        </button>
        <button className={!isPlaying ? "control-button" : "control-button"} type="button" onClick={onPause}>
          <span className="control-icon" aria-hidden="true">Ⅱ</span>
          Pause
        </button>
        <button className={isLooping ? "control-button is-active" : "control-button"} type="button" onClick={onLoopToggle} aria-pressed={isLooping}>
          <span className="control-icon" aria-hidden="true">↻</span>
          Loop
        </button>
      </div>

      <div className="speed-control">
        <label htmlFor="speed-range">Скорость</label>
        <input
          id="speed-range"
          type="range"
          min="0.25"
          max="2"
          step="0.05"
          value={speed}
          style={{ "--range-progress": `${((speed - 0.25) / 1.75) * 100}%` } as CSSProperties}
          onChange={(event) => onSpeedChange(Number(event.target.value))}
        />
        <div className="speed-scale" aria-hidden="true">
          <span>0.25x</span>
          <span>0.5x</span>
          <span>1x</span>
          <span>1.5x</span>
          <span>2x</span>
        </div>
      </div>
    </section>
  );
}
