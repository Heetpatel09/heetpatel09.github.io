import { Link } from "react-router";
import { projects } from "@/data/projects";

export function meta() {
  return [{ title: "Projects | The Open Workshop" }];
}

export default function Projects() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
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
    </main>
  );
}
