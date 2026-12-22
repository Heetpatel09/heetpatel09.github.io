import { Link } from "react-router";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { TagList } from "@/components/shared/TagList";
import { SKILL_CATEGORIES } from "@/data/portfolio";

export function meta() {
  return [{ title: "Technical Skills | The Open Workshop" }];
}

export default function Skills() {
  return (
    <main>
      <Container className="reading-width py-12">
        <Breadcrumbs items={[{ label: "Skills" }]} />
        <h1 className="type-hero font-bold text-foreground">My Engineering Toolbox</h1>
        <p className="module-copy">This is an inventory of demonstrated project usage, foundational knowledge and ongoing learning—not a set of proficiency ratings.</p>
        <div className="content-grid">{SKILL_CATEGORIES.map((category, index) => <article className="content-card" key={category.name}><SectionHeading number={`${String(index + 1).padStart(2, "0")} / ${category.name}`} title={category.name} /><p>{category.context}</p><TagList items={category.skills} /></article>)}</div>
        <nav className="mt-6" aria-label="Skills navigation">
          <Link className="text-accent underline" to="/#skills">
            Back to Technical Skills on homepage
          </Link>
        </nav>
      </Container>
    </main>
  );
}
