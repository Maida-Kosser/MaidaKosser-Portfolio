"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Shot } from "@/content/portfolio";

/** Full-resolution evidence viewer, with native dialog focus and Escape handling. */
export function ScreenshotViewer({ shots, index = 0, label = "View full screenshot" }: { shots: Shot[]; index?: number; label?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(index);
  const shot = shots[active] ?? shots[index];
  const move = (direction: number) => setActive(i => (i + direction + shots.length) % shots.length);
  return <>
    <button className="capture-expand" type="button" onClick={() => { setActive(index); dialog.current?.showModal(); }}>{label} <span aria-hidden="true">↗</span></button>
    <dialog ref={dialog} className="capture-dialog" aria-label="Application screenshot viewer" onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }} onKeyDown={event => { if (event.key === "ArrowLeft") move(-1); if (event.key === "ArrowRight") move(1); }}>
      <div className="capture-dialog-header"><div><strong>{shot.caption ?? shot.alt}</strong><span>{active + 1} of {shots.length}</span></div><button autoFocus type="button" onClick={() => dialog.current?.close()} aria-label="Close screenshot viewer">×</button></div>
      <div className="capture-dialog-image"><Image key={shot.alt} src={shot.src} alt={shot.alt} sizes="95vw" quality={90} /></div>
      {shots.length > 1 && <div className="capture-dialog-controls"><button type="button" onClick={() => move(-1)}>← Previous</button><button type="button" onClick={() => move(1)}>Next →</button></div>}
    </dialog>
  </>;
}
