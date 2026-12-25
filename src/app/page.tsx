import { ArchitectureNotes } from "@/components/architecture/architecture-notes";
import { PhaseInitialization } from "@/components/architecture/phase-initialization";
import { PhaseLaunchVerification } from "@/components/architecture/phase-launch-verification";
import { PhaseProjectArchitecture } from "@/components/architecture/phase-project-architecture";
import { PhaseRepository } from "@/components/architecture/phase-repository";
import { PhaseTauriSetup } from "@/components/architecture/phase-tauri-setup";
import { ProjectSessionProvider } from "@/components/architecture/project-session";
import { TauriHeroStage } from "@/components/architecture/tauri-hero-stage";

export default function Home() {
  return (
    <main id="main" className="blank-home">
      <TauriHeroStage />
      <ArchitectureNotes />
      <ProjectSessionProvider>
        <PhaseInitialization />
        <PhaseRepository />
        <PhaseTauriSetup />
        <PhaseLaunchVerification />
        <PhaseProjectArchitecture />
      </ProjectSessionProvider>
    </main>
  );
}
