/** A product workflow, not a screenshot of the application. */
export function ProjectWorkflow({ name, steps, color, on }: { name: string; steps: string[]; color: string; on: string }) {
  return <div className="workflow-preview" style={{ backgroundColor: color, color: on }}>
    <p className="workflow-name">{name}</p>
    <ol>{steps.map((step) => <li key={step}>{step}</li>)}</ol>
    <small>Illustrated user workflow</small>
  </div>;
}
