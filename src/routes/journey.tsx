import { Link } from "react-router";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Container } from "@/components/layout/Container";

export function meta() {
  return [{ title: "Professional Journey | The Open Workshop" }];
}

export default function Journey() {
  return (
    <main>
      <Container className="reading-width py-12">
        <Breadcrumbs items={[{ label: "Journey" }]} />
        <h1 className="type-hero font-bold text-foreground">Professional Journey</h1>
        <p className="mt-4 text-secondary-foreground">Professional journey module placeholder.</p>
        <nav className="mt-6" aria-label="Journey navigation">
          <Link className="text-accent underline" to="/#journey">
            Back to Professional Journey on homepage
          </Link>
        </nav>
      </Container>
    </main>
  );
}
