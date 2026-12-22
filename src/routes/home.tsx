import { EngineeringNexus } from "@/components/home/EngineeringNexus";
import { Container } from "@/components/layout/Container";
import { SITE_METADATA } from "@/data/site";

export function meta() {
  return [{ title: "The Open Workshop" }];
}

export default function Home() {
  return (
    <main className="text-foreground">
      <section id="home" tabIndex={-1} className="hero-section">
        <Container className="hero-layout">
          <div className="hero-copy">
            <p className="hero-greeting">{SITE_METADATA.hero.greeting}</p>
            <h1 className="hero-name">{SITE_METADATA.hero.name}</h1>
            <p className="hero-headline">{SITE_METADATA.hero.headline}</p>
            <p className="hero-introduction">{SITE_METADATA.hero.introduction}</p>
            <div className="hero-actions" aria-label="Hero actions">
              {SITE_METADATA.hero.actions.map((action) => (
                <a key={action.href} className={`hero-action hero-action--${action.variant}`} href={action.href}>
                  {action.label}
                  <span aria-hidden="true">{action.variant === "text" ? "↓" : "→"}</span>
                </a>
              ))}
            </div>
            <ul className="hero-metadata" aria-label="Current status">
              {SITE_METADATA.hero.metadata.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <EngineeringNexus nodes={SITE_METADATA.hero.nexus} />
        </Container>
      </section>

      <Container className="py-12">
        <section id="about" tabIndex={-1} className="mt-12 border-t border-border pt-8">
          <h2 className="type-section font-bold">About</h2>
          <p className="mt-2 text-secondary-foreground">About placeholder.</p>
        </section>
        <section id="journey" tabIndex={-1} className="mt-12 border-t border-border pt-8">
          <h2 className="type-section font-bold">Professional Journey</h2>
          <p className="mt-2 text-secondary-foreground">Journey placeholder.</p>
        </section>
        <section id="projects" tabIndex={-1} className="mt-12 border-t border-border pt-8">
          <h2 className="type-section font-bold">Featured Projects</h2>
          <p className="mt-2 text-secondary-foreground">Projects placeholder.</p>
        </section>
        <section id="skills" tabIndex={-1} className="mt-12 border-t border-border pt-8">
          <h2 className="type-section font-bold">Technical Skills</h2>
          <p className="mt-2 text-secondary-foreground">Skills placeholder.</p>
        </section>
        <section id="credentials" tabIndex={-1} className="mt-12 border-t border-border pt-8">
          <h2 className="type-section font-bold">Credentials and Achievements</h2>
          <p className="mt-2 text-secondary-foreground">Credentials placeholder.</p>
        </section>
        <section id="explore" tabIndex={-1} className="mt-12 border-t border-border pt-8">
          <h2 className="type-section font-bold">Currently Exploring</h2>
          <p className="mt-2 text-secondary-foreground">Exploration placeholder.</p>
        </section>
        <section id="contact" tabIndex={-1} className="mt-12 border-t border-border pt-8">
          <h2 className="type-section font-bold">Collaboration and Contact</h2>
          <p className="mt-2 text-secondary-foreground">Contact placeholder.</p>
        </section>
      </Container>
    </main>
  );
}
