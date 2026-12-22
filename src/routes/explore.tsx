import { Link } from "react-router";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { EXPLORATIONS } from "@/data/portfolio";

export function meta() {
  return [{ title: "Currently Exploring | The Open Workshop" }];
}

export default function Explore() {
  return (
    <main>
      <Container className="reading-width py-12">
        <Breadcrumbs items={[{ label: "Explore" }]} />
        <h1 className="type-hero font-bold text-foreground">Inside the Laboratory</h1>
        <p className="module-copy">Ideas, experiments and things I'm still figuring out.</p>
        <div className="exploration-list">{EXPLORATIONS.map((item, index) => <details key={item.title} className="content-card" open={index === 0}><summary><span>{item.title}</span><span className="card-kicker">{item.status}</span></summary><p>{item.description}</p>{item.projectSlug ? <Link className="module-link" to={`/projects/${item.projectSlug}`}>View project context <span aria-hidden="true">→</span></Link> : null}</details>)}</div>
        <nav className="mt-6" aria-label="Explore navigation">
          <Link className="text-accent underline" to="/#explore">
            Back to Currently Exploring on homepage
          </Link>
        </nav>
      </Container>
    </main>
  );
}
