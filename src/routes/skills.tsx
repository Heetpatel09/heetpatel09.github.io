import { Link } from "react-router";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Container } from "@/components/layout/Container";

export function meta() {
  return [{ title: "Technical Skills | The Open Workshop" }];
}

export default function Skills() {
  return (
    <main>
      <Container className="reading-width py-12">
        <Breadcrumbs items={[{ label: "Skills" }]} />
        <h1 className="type-hero font-bold text-foreground">Technical Skills</h1>
        <p className="mt-4 text-secondary-foreground">Technical skills module placeholder.</p>
        <nav className="mt-6" aria-label="Skills navigation">
          <Link className="text-accent underline" to="/#skills">
            Back to Technical Skills on homepage
          </Link>
        </nav>
      </Container>
    </main>
  );
}
