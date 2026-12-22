import { Link } from "react-router";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { projects } from "@/data/projects";

export function meta() {
  return [{ title: "Projects | The Open Workshop" }];
}

export default function Projects() {
  return (
    <main>
      <Container className="reading-width py-12">
        <Breadcrumbs items={[{ label: "Projects" }]} />
        <h1 className="type-hero font-bold text-foreground">Projects</h1>
        <p className="mt-4 text-secondary-foreground">Projects directory placeholder.</p>
        <ul className="mt-6 space-y-3">
          {projects.map((project) => (
            <li key={project.id}>
              <Link className="text-accent underline" to={`/projects/${project.slug}`}>
                {project.title}
              </Link>
            </li>
          ))}
        </ul>
        <nav className="mt-6" aria-label="Projects navigation">
          <Link className="text-accent underline" to="/#projects">
            Back to Featured Projects on homepage
          </Link>
        </nav>
      </Container>
    </main>
  );
}
