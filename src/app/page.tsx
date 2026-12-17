import { ArchitectureNotes } from "@/components/architecture/architecture-notes";
import { TauriHeroStage } from "@/components/architecture/tauri-hero-stage";

export default function Home() {
  return (
    <main id="main" className="blank-home">
      <TauriHeroStage />
      <ArchitectureNotes />
    </main>
  );
}
