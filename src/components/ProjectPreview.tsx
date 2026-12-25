import Image from "next/image";
import type { Shot } from "@/content/portfolio";

export function ProjectPreview({ shots }: { shots: Shot[] }) {
  return <div className={`project-preview ${shots.length > 1 ? "project-preview-multi" : ""}`}>
    {shots.map((shot, i) => <Image key={shot.alt} src={shot.src} alt={i === 0 ? shot.alt : ""} sizes={shots.length > 1 ? "(max-width: 44rem) 28vw, 15vw" : "(max-width: 44rem) 90vw, 45vw"} style={{objectPosition:shot.focus}} />)}
  </div>;
}
