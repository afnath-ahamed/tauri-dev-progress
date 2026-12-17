import { ArchitectureNotes } from "@/components/architecture/architecture-notes";
import { TauriHeroStage } from "@/components/architecture/tauri-hero-stage";

export default function Home() {
  const logoSrc = `${process.env.PAGES_BASE_PATH || ""}/logos/tauri.svg`;
  return (
    <main id="main" className="blank-home">
      <TauriHeroStage logoSrc={logoSrc} />
      <ArchitectureNotes />
    </main>
  );
}
