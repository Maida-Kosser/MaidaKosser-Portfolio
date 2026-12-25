import type { ReactNode } from "react";

export type ArchitectureLayer = { name: string; technology: string; detail: string };

export function CaseArchitecture({ layers, children }: { layers: ArchitectureLayer[]; children?: ReactNode }) {
  return (
    <figure className="case-architecture" aria-label="Logical architecture overview">
      <figcaption>Logical architecture</figcaption>
      <ol>
        {layers.map((layer) => <li key={layer.name}>
          <span>{layer.name}</span>
          <strong>{layer.technology}</strong>
          <p>{layer.detail}</p>
        </li>)}
      </ol>
      {children}
    </figure>
  );
}
