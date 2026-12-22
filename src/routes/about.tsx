import { Link } from "react-router";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { TagList } from "@/components/shared/TagList";
import { ABOUT } from "@/data/portfolio";

export function meta() {
  return [{ title: "About | The Open Workshop" }];
}

export default function About() {
  return (
    <main>
      <Container className="reading-width py-12">
        <Breadcrumbs items={[{ label: "About" }]} />
        <h1 className="type-hero font-bold text-foreground">The Engineer Behind the Workshop</h1>
        <p className="module-copy">{ABOUT.biography}</p>
        <SectionHeading number="01 / Philosophy" title="How I approach problems" />
        <p className="module-copy">{ABOUT.philosophy}</p>
        <SectionHeading number="02 / Working style" title="Clear thinking, shared progress" />
        <p className="module-copy">{ABOUT.workingStyle}</p>
        <SectionHeading number="03 / Direction" title="Where I'm heading" />
        <p className="module-copy">{ABOUT.aspirations}</p>
        <SectionHeading number="04 / Interests" title="Outside the immediate problem" />
        <TagList items={ABOUT.interests} />
        <nav className="mt-6" aria-label="About navigation">
          <Link className="text-accent underline" to="/#about">
            Back to About on homepage
          </Link>
        </nav>
      </Container>
    </main>
  );
}
