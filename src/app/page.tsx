import Image from "next/image";
import { ArchitectureNotes } from "@/components/architecture/architecture-notes";

export default function Home() {
  return (
    <main id="main" className="blank-home">
      <section className="home-top" aria-label="Tauri">
        <Image
          className="home-logo"
          src={`${process.env.PAGES_BASE_PATH || ""}/logos/tauri.svg`}
          alt="Tauri"
          width="432"
          height="137"
        />
      </section>
      <ArchitectureNotes />
    </main>
  );
}
