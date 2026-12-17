import Link from "next/link";
import { sections } from "@/config/docs";
export const metadata = { title: "Documentation" };
export default function Docs() {
  return (
    <>
      <p>THE KNOWLEDGE BASE</p>
      <h1>Build. Understand. Document.</h1>
      <p>
        Welcome to the working journal for our Tauri 2 application. Start with
        the environment, then follow the architecture and implementation notes.
      </p>
      <ul>
        {sections.map((s) => (
          <li key={s.slug}>
            <Link href={`/docs/${s.slug}/`}>{s.title}</Link> — {s.description}
          </li>
        ))}
      </ul>
      <p>
        These pages are a starting point. Planned work is explicitly marked and
        will be updated as implementation progresses.
      </p>
    </>
  );
}
