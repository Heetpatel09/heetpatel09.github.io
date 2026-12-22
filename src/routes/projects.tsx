import { useMemo, useState } from "react";
import { Link } from "react-router";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { TagList } from "@/components/shared/TagList";
import { projects } from "@/data/projects";

export function meta() {
  return [{ title: "Projects | The Open Workshop" }];
}

export default function Projects() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const categories = ["All", ...new Set(projects.map((project) => project.category))];
  const statuses = ["All", ...new Set(projects.map((project) => project.status))];
  const visibleProjects = useMemo(() => projects.filter((project) => (category === "All" || project.category === category) && (status === "All" || project.status === status) && `${project.title} ${project.summary}`.toLowerCase().includes(query.toLowerCase())), [category, query, status]);

  return (
    <main>
      <Container className="reading-width py-12">
        <Breadcrumbs items={[{ label: "Projects" }]} />
        <h1 className="type-hero font-bold text-foreground">From Ideas to Working Systems</h1>
        <p className="module-copy">A directory of confirmed project work, prototypes and planning-stage concepts.</p>
        <form className="directory-filters" onSubmit={(event) => event.preventDefault()}><label>Search projects<input value={query} onChange={(event) => setQuery(event.target.value)} type="search" placeholder="Search projects" /></label><label>Category<select value={category} onChange={(event) => setCategory(event.target.value)}>{categories.map((item) => <option key={item}>{item}</option>)}</select></label><label>Status<select value={status} onChange={(event) => setStatus(event.target.value)}>{statuses.map((item) => <option key={item}>{item}</option>)}</select></label></form>
        <p className="filter-result" aria-live="polite">{visibleProjects.length} project{visibleProjects.length === 1 ? "" : "s"} shown</p>
        <div className="content-grid">{visibleProjects.map((project) => <article className="content-card" key={project.id}><p className="card-kicker">{project.status} · {project.category}</p><h2>{project.title}</h2><p>{project.summary}</p><TagList items={project.technologies} /><Link className="module-link" to={`/projects/${project.slug}`}>Read case study <span aria-hidden="true">→</span></Link></article>)}</div>
        <nav className="mt-6" aria-label="Projects navigation">
          <Link className="text-accent underline" to="/#projects">
            Back to Featured Projects on homepage
          </Link>
        </nav>
      </Container>
    </main>
  );
}
