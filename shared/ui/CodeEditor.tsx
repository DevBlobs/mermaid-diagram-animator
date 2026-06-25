type CodeEditorProps = {
  value: string;
  onChange: (value: string) => void;
};

export function CodeEditor({ value, onChange }: CodeEditorProps) {
  const lineCount = Math.max(value.split("\n").length, 10);

  return (
    <section className="panel editor-panel" aria-label="Mermaid source">
      <h2>Mermaid код</h2>
      <div className="editor-grid">
        <div className="line-numbers" aria-hidden="true">
          {Array.from({ length: lineCount }, (_, index) => (
            <span key={index}>{index + 1}</span>
          ))}
        </div>
        <textarea
          spellCheck={false}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-label="Mermaid code"
        />
      </div>
      <p className="hint">Вставьте Mermaid код диаграммы выше</p>
    </section>
  );
}
