import { Link } from "react-router";

export function meta() {
  return [{ title: "The Open Workshop" }];
}

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12 text-foreground">
      <h1 className="text-4xl font-bold text-foreground">The Open Workshop</h1>
      <p className="mt-4 text-secondary-foreground">Foundation initialized.</p>
      <p className="mt-2 font-mono text-sm text-secondary-foreground">React · TypeScript · Vite</p>

      <nav className="mt-8 flex flex-wrap gap-4" aria-label="Homepage and modules">
        <Link className="text-accent underline" to="/#home">
          Home
        </Link>
        <Link className="text-accent underline" to="/#about">
          About
        </Link>
        <Link className="text-accent underline" to="/journey">
          Journey
        </Link>
        <Link className="text-accent underline" to="/projects">
          Projects
        </Link>
        <Link className="text-accent underline" to="/skills">
          Skills
        </Link>
        <Link className="text-accent underline" to="/credentials">
          Credentials
        </Link>
        <Link className="text-accent underline" to="/explore">
          Explore
        </Link>
        <Link className="text-accent underline" to="/#contact">
          Contact
        </Link>
      </nav>

      <section id="home" className="mt-12 border-t border-border pt-8">
        <h2 className="text-2xl font-bold">Home / Hero</h2>
        <p className="mt-2 text-secondary-foreground">Homepage hero placeholder.</p>
      </section>
      <section id="about" className="mt-12 border-t border-border pt-8">
        <h2 className="text-2xl font-bold">About</h2>
        <p className="mt-2 text-secondary-foreground">About placeholder.</p>
      </section>
      <section id="journey" className="mt-12 border-t border-border pt-8">
        <h2 className="text-2xl font-bold">Professional Journey</h2>
        <p className="mt-2 text-secondary-foreground">Journey placeholder.</p>
      </section>
      <section id="projects" className="mt-12 border-t border-border pt-8">
        <h2 className="text-2xl font-bold">Featured Projects</h2>
        <p className="mt-2 text-secondary-foreground">Projects placeholder.</p>
      </section>
      <section id="skills" className="mt-12 border-t border-border pt-8">
        <h2 className="text-2xl font-bold">Technical Skills</h2>
        <p className="mt-2 text-secondary-foreground">Skills placeholder.</p>
      </section>
      <section id="credentials" className="mt-12 border-t border-border pt-8">
        <h2 className="text-2xl font-bold">Credentials and Achievements</h2>
        <p className="mt-2 text-secondary-foreground">Credentials placeholder.</p>
      </section>
      <section id="explore" className="mt-12 border-t border-border pt-8">
        <h2 className="text-2xl font-bold">Currently Exploring</h2>
        <p className="mt-2 text-secondary-foreground">Exploration placeholder.</p>
      </section>
      <section id="contact" className="mt-12 border-t border-border pt-8">
        <h2 className="text-2xl font-bold">Collaboration and Contact</h2>
        <p className="mt-2 text-secondary-foreground">Contact placeholder.</p>
      </section>
    </main>
  );
}
