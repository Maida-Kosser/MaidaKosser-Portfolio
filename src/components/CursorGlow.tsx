"use client";

import { useEffect, useRef } from "react";

export function CursorGlow() {
  const glow = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const pointer = window.matchMedia("(pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const move = (event: PointerEvent) => {
      if (!glow.current || !pointer.matches || reduced.matches || event.pointerType === "touch") return;
      glow.current.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      glow.current.style.opacity = "1";
    };
    const hide = () => { if (glow.current) glow.current.style.opacity = "0"; };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    return () => { window.removeEventListener("pointermove", move); document.removeEventListener("pointerleave", hide); window.removeEventListener("blur", hide); };
  }, []);
  return <div ref={glow} className="cursor-glow" aria-hidden="true" />;
}
