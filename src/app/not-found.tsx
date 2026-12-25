import Link from "next/link";
import { TopBar } from "@/components/TopBar";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="lost">
      <TopBar />
      <div>
        <h1>Where did that page go?</h1>
        <p className="say">
          It isn’t at this address. <Link href="/#projects">See the work</Link> or <Link href="/">start from the top</Link>.
        </p>
      </div>
    </main>
  );
}
