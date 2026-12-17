import Link from "next/link";
import { ArrowRight, BookOpen, Code2, Layers3, Terminal } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { sections } from "@/config/docs";
export default function Home() {
  return (
    <main id="main">
      <section className="hero">
        <Reveal>
          <div className="eyebrow">
            <span className="dot" /> THE DEVELOPMENT JOURNAL / TAURI 2
          </div>
          <h1>
            Building with Tauri 2.
            <br />
            <em>Documenting every step.</em>
          </h1>
          <p className="intro">
            The decisions, experiments, and small wins behind a Tauri
            application. Documented as it happens.
          </p>
          <div className="actions">
            <Link className="button" href="/docs/">
              Explore the documentation <ArrowRight size={17} />
            </Link>
            <Link className="text-link" href="/docs/development-progress/">
              Follow the progress <ArrowRight size={16} />
            </Link>
          </div>
        </Reveal>
        <Reveal delay={0.12}>
          <div className="terminal">
            <div className="terminal-bar">
              <span>● ● ●</span>
              <span>workspace / development</span>
              <Terminal size={15} />
            </div>
            <div className="terminal-body">
              <p>
                <span className="muted">01</span>{" "}
                <span className="mint">const</span> journey = &#123;
              </p>
              <p>
                <span className="muted">02</span> &nbsp; framework:{" "}
                <span className="warm">&quot;Tauri 2&quot;</span>,
              </p>
              <p>
                <span className="muted">03</span> &nbsp; approach:{" "}
                <span className="warm">&quot;learn by building&quot;</span>,
              </p>
              <p>
                <span className="muted">04</span> &nbsp; progress:{" "}
                <span className="warm">&quot;one step at a time&quot;</span>
              </p>
              <p>
                <span className="muted">05</span> &#125;;
              </p>
              <div className="terminal-status">
                <span className="dot" /> Portal foundation · In development
              </div>
            </div>
          </div>
        </Reveal>
      </section>
      <section className="strip">
        <span>
          <Layers3 size={18} /> Architecture & decisions
        </span>
        <span>
          <Code2 size={18} /> Implementation notes
        </span>
        <span>
          <BookOpen size={18} /> A living knowledge base
        </span>
      </section>
      <section className="library">
        <Reveal>
          <div className="section-top">
            <div>
              <p className="eyebrow">THE KNOWLEDGE BASE</p>
              <h2>A place for every part of the build.</h2>
            </div>
            <span className="muted">01 — 07</span>
          </div>
        </Reveal>
        <div className="cards">
          {sections.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.025}>
              <Link className="card" href={`/docs/${s.slug}/`}>
                <div className="card-top">
                  <span>0{i + 1}</span>
                  <ArrowRight size={18} />
                </div>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
