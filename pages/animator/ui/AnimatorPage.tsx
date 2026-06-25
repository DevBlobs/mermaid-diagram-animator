import { useState } from "react";
import { DiagramPlayer } from "../../../widgets/diagram-player";
import { DEFAULT_MERMAID_SOURCE } from "../../../entities/diagram";

export function AnimatorPage() {
  const [source, setSource] = useState(DEFAULT_MERMAID_SOURCE);

  return <DiagramPlayer source={source} onSourceChange={setSource} />;
}
