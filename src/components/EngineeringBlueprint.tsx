import Link from "next/link";

const layers = [
  { title: "Front end", tech: "React · React Native", detail: "Interfaces and interaction" },
  { title: "Application layer", tech: "Node.js · Express · PHP", detail: "Application logic and integration" },
  { title: "Data layer", tech: "MongoDB · MySQL · Firebase", detail: "Persistent application data" },
];

export function EngineeringBlueprint() {
  return (
    <figure className="engineering-blueprint" aria-labelledby="blueprint-title">
      <figcaption className="blueprint-heading">
        <span className="blueprint-cross" aria-hidden="true">+</span>
        <div><span className="blueprint-label">FULL-STACK ENGINEERING</span><h2 id="blueprint-title">Connected by design.</h2></div>
      </figcaption>
      <div className="blueprint-flow">
        <div className="blueprint-origin"><span>Problem</span><small>Requirements &amp; experience</small></div>
        <span className="blueprint-connector" aria-hidden="true" />
        <div className="blueprint-stack">
          {layers.map((layer, index) => <div className="blueprint-node" key={layer.title}><span className="blueprint-node-index" aria-hidden="true">0{index + 1}</span><div><h3>{layer.title}</h3><p>{layer.tech}</p><small>{layer.detail}</small></div></div>)}
        </div>
        <span className="blueprint-connector" aria-hidden="true" />
        <div className="blueprint-quality"><span>Quality &amp; delivery</span><small>Manual testing · Documentation</small></div>
      </div>
      <Link className="blueprint-link" href="/work/solariq">See how it comes together in SolarIQ <span aria-hidden="true">↗</span></Link>
    </figure>
  );
}
