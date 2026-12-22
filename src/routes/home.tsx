import { Link } from "react-router";
import { Container } from "@/components/layout/Container";
import { useTheme } from "@/contexts/ThemeContext";
import { isThemePreference } from "@/utils/theme";

export function meta() {
  return [{ title: "The Open Workshop" }];
}

export default function Home() {
  const { preference, resolvedTheme, setPreference } = useTheme();

  return (
    <main className="text-foreground">
      <Container className="py-12">
        <h1 className="type-hero font-bold text-foreground">The Open Workshop</h1>
        <p className="mt-4 type-body text-secondary-foreground">Foundation initialized.</p>
        <p className="mt-2 type-metadata font-mono text-secondary-foreground">
          React · TypeScript · Vite
        </p>

        <fieldset className="theme-verification mt-8">
          <legend>Temporary theme foundation verification</legend>
          <div className="flex flex-wrap items-center gap-3">
            <label className="type-metadata font-medium" htmlFor="theme-preference">
              Appearance
            </label>
            <select
              id="theme-preference"
              name="theme-preference"
              value={preference}
              onChange={(event) => {
                const nextPreference = event.currentTarget.value;
                if (isThemePreference(nextPreference)) {
                  setPreference(nextPreference);
                }
              }}
            >
              <option value="system">System</option>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
            <p className="type-metadata font-mono" aria-live="polite">
              Resolved appearance: {resolvedTheme}
            </p>
          </div>
          <div className="theme-utility-preview bg-surface text-foreground dark:bg-accent dark:text-accent-foreground">
            Semantic surface with Tailwind <code>dark:</code> utility styling.
          </div>
        </fieldset>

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
          <h2 className="type-section font-bold">Home / Hero</h2>
          <p className="mt-2 text-secondary-foreground">Homepage hero placeholder.</p>
        </section>
        <section id="about" className="mt-12 border-t border-border pt-8">
          <h2 className="type-section font-bold">About</h2>
          <p className="mt-2 text-secondary-foreground">About placeholder.</p>
        </section>
        <section id="journey" className="mt-12 border-t border-border pt-8">
          <h2 className="type-section font-bold">Professional Journey</h2>
          <p className="mt-2 text-secondary-foreground">Journey placeholder.</p>
        </section>
        <section id="projects" className="mt-12 border-t border-border pt-8">
          <h2 className="type-section font-bold">Featured Projects</h2>
          <p className="mt-2 text-secondary-foreground">Projects placeholder.</p>
        </section>
        <section id="skills" className="mt-12 border-t border-border pt-8">
          <h2 className="type-section font-bold">Technical Skills</h2>
          <p className="mt-2 text-secondary-foreground">Skills placeholder.</p>
        </section>
        <section id="credentials" className="mt-12 border-t border-border pt-8">
          <h2 className="type-section font-bold">Credentials and Achievements</h2>
          <p className="mt-2 text-secondary-foreground">Credentials placeholder.</p>
        </section>
        <section id="explore" className="mt-12 border-t border-border pt-8">
          <h2 className="type-section font-bold">Currently Exploring</h2>
          <p className="mt-2 text-secondary-foreground">Exploration placeholder.</p>
        </section>
        <section id="contact" className="mt-12 border-t border-border pt-8">
          <h2 className="type-section font-bold">Collaboration and Contact</h2>
          <p className="mt-2 text-secondary-foreground">Contact placeholder.</p>
        </section>
      </Container>
    </main>
  );
}
