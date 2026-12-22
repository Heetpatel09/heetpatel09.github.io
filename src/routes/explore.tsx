import { Link } from "react-router";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Container } from "@/components/layout/Container";

export function meta() {
  return [{ title: "Currently Exploring | The Open Workshop" }];
}

export default function Explore() {
  return (
    <main>
      <Container className="reading-width py-12">
        <Breadcrumbs items={[{ label: "Explore" }]} />
        <h1 className="type-hero font-bold text-foreground">Currently Exploring</h1>
        <p className="mt-4 text-secondary-foreground">Exploration module placeholder.</p>
        <nav className="mt-6" aria-label="Explore navigation">
          <Link className="text-accent underline" to="/#explore">
            Back to Currently Exploring on homepage
          </Link>
        </nav>
      </Container>
    </main>
  );
}
