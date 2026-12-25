export function ProjectWalkthrough({ name, src, steps }: { name: string; src: string; steps: string[] }) {
  return <section className="project-walkthrough" aria-label={`${name} walkthrough`}>
    <div className="walkthrough-copy"><p className="kicker">PROJECT WALKTHROUGH</p><h2>{name} in motion.</h2><p>A short, silent overview of the actual application screens, arranged in sequence. These are project captures, not a live recording.</p><ol>{steps.map(step => <li key={step}>{step}</li>)}</ol></div>
    <div className="walkthrough-media"><video controls playsInline preload="metadata" poster={src.replace(/\.webm$/, ".webp")} aria-label={`${name} silent screenshot walkthrough`}><source src={src} type="video/webm" />Your browser does not support this video. <a href={src}>Download the walkthrough.</a></video><p>Actual project captures · Silent video</p></div>
  </section>;
}
