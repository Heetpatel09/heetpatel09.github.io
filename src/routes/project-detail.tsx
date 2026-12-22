import { Link, useParams } from "react-router";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { findProjectBySlug } from "@/data/projects";

export function meta() {
  return [{ title: "Project | The Open Workshop" }];
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = findProjectBySlug(slug);

  if (project === undefined) {
    return (
      <main>
        <Container className="reading-width py-12">
          <h1 className="type-hero font-bold text-foreground">Project not found</h1>
          <p className="mt-4 text-secondary-foreground">
            This project slug is not in the local project registry.
          </p>
          <nav className="mt-6" aria-label="Unknown project navigation">
            <Link className="text-accent underline" to="/projects">
              Back to Projects
            </Link>
          </nav>
        </Container>
      </main>
    );
  }

  return (
    <main>
      <Container className="reading-width py-12">
        <Breadcrumbs items={[{ label: "Projects", to: "/projects" }, { label: project.title }]} />
        <h1 className="type-hero font-bold text-foreground">{project.title}</h1>
        <p className="mt-4 text-secondary-foreground">Project detail placeholder.</p>
        <nav className="mt-6" aria-label="Project detail navigation">
          <Link className="text-accent underline" to="/projects">
            Back to Projects
          </Link>
          <Link className="ml-4 text-accent underline" to="/#projects">
            Back to Featured Projects
          </Link>
        </nav>
      </Container>
    </main>
  );
}
