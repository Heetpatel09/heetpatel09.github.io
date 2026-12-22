import { Link } from "react-router";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Container } from "@/components/layout/Container";

export function meta() {
  return [{ title: "About | The Open Workshop" }];
}

export default function About() {
  return (
    <main>
      <Container className="reading-width py-12">
        <Breadcrumbs items={[{ label: "About" }]} />
        <h1 className="type-hero font-bold text-foreground">About</h1>
        <p className="mt-4 text-secondary-foreground">About module placeholder.</p>
        <nav className="mt-6" aria-label="About navigation">
          <Link className="text-accent underline" to="/#about">
            Back to About on homepage
          </Link>
        </nav>
      </Container>
    </main>
  );
}
