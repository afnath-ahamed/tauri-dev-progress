import Link from "next/link";
import { sections } from "@/config/docs";
export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main id="main" className="docs-shell">
      <nav aria-label="Documentation" className="sidebar">
        <Link href="/docs/">Overview</Link>
        {sections.map((s) => (
          <Link key={s.slug} href={`/docs/${s.slug}/`}>
            {s.title}
          </Link>
        ))}
      </nav>
      <article className="prose prose-invert">{children}</article>
    </main>
  );
}
