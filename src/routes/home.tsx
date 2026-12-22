import { Container } from "@/components/layout/Container";

export function meta() {
  return [{ title: "The Open Workshop" }];
}

export default function Home() {
  return (
    <main className="text-foreground">
      <Container className="py-12">
        <h1 className="type-hero font-bold text-foreground">The Open Workshop</h1>
        <p className="mt-4 type-body text-secondary-foreground">Foundation initialized.</p>
        <p className="mt-2 type-metadata font-mono text-secondary-foreground">
          React · TypeScript · Vite
        </p>

        <section id="home" tabIndex={-1} className="mt-12 border-t border-border pt-8">
          <h2 className="type-section font-bold">Home / Hero</h2>
          <p className="mt-2 text-secondary-foreground">Homepage hero placeholder.</p>
        </section>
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
