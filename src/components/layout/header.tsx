import Link from "next/link";
import { ArrowUpRight, Orbit } from "lucide-react";
import { site } from "@/config/site";
export function Header() {
  return (
    <header className="header">
      <Link className="brand" href="/">
        <Orbit size={25} />
        <span>
          Tauri <b>Dev Portal</b>
        </span>
      </Link>
      <nav aria-label="Main navigation">
        <Link href="/docs/">Documentation</Link>
        <Link href="/docs/development-progress/">Progress</Link>
        <a href={site.repository} aria-label="GitHub repository">
          GitHub <ArrowUpRight size={14} />
        </a>
      </nav>
    </header>
  );
}
