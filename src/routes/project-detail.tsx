import { Link, useParams } from "react-router";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { findProjectBySlug } from "@/data/projects";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { TagList } from "@/components/shared/TagList";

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
        <p className="card-kicker">{project.status} · {project.category}</p>
        <p className="module-copy">{project.summary}</p>
        <div className="technical-illustration" aria-hidden="true"><span>01</span><span>02</span><span>03</span><span>04</span></div>
        <SectionHeading number="01 / Overview" title="Problem and solution" />
        <div className="module-split"><div><h2>Problem</h2><p>{project.problem}</p></div><div><h2>{project.status === "Planning" ? "Proposed solution" : "Solution"}</h2><p>{project.solution}</p></div></div>
        <SectionHeading number="02 / Features" title="What the work covers" />
        <ul className="feature-list">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
        <SectionHeading number="03 / Architecture" title="Technologies" />
        <TagList items={project.technologies} />
        <SectionHeading number="04 / Contribution" title="Personal contribution and context" />
        <p className="module-copy">{project.teamContext}</p><ul className="feature-list">{project.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}</ul>
        {project.outcomes ? <><SectionHeading number="05 / Outcomes" title="Confirmed outcomes" /><ul className="feature-list">{project.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}</ul></> : null}
        {project.challenges ? <><SectionHeading number={project.outcomes ? "06 / Notes" : "05 / Notes"} title="Scope notes" /><ul className="feature-list">{project.challenges.map((challenge) => <li key={challenge}>{challenge}</li>)}</ul></> : null}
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
