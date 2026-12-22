import { Link } from "react-router";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { JOURNEY } from "@/data/portfolio";

export function meta() {
  return [{ title: "Professional Journey | The Open Workshop" }];
}

export default function Journey() {
  return (
    <main>
      <Container className="reading-width py-12">
        <Breadcrumbs items={[{ label: "Journey" }]} />
        <h1 className="type-hero font-bold text-foreground">Learning Through Experience</h1>
        <p className="module-copy">Confirmed dated education is shown first. Project and development milestones without a confirmed date remain separate.</p>
        <SectionHeading number="01 / Education" title="Confirmed chronology" />
        <ol className="timeline">{JOURNEY.filter((item) => item.period).map((item) => <li key={item.title}><p>{item.period}</p><h2>{item.title}</h2><strong>{item.organization}</strong><span>{item.description}</span></li>)}</ol>
        <SectionHeading number="02 / Milestones" title="Experience in progress" />
        <ol className="timeline">{JOURNEY.filter((item) => !item.period).map((item) => <li key={item.title}><p>{item.organization}</p><h2>{item.title}</h2><span>{item.description}</span></li>)}</ol>
        <nav className="mt-6" aria-label="Journey navigation">
          <Link className="text-accent underline" to="/#journey">
            Back to Professional Journey on homepage
          </Link>
        </nav>
      </Container>
    </main>
  );
}
