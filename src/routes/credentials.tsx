import { Link } from "react-router";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Container } from "@/components/layout/Container";

export function meta() {
  return [{ title: "Credentials and Achievements | The Open Workshop" }];
}

export default function Credentials() {
  return (
    <main>
      <Container className="reading-width py-12">
        <Breadcrumbs items={[{ label: "Credentials" }]} />
        <h1 className="type-hero font-bold text-foreground">Credentials and Achievements</h1>
        <p className="mt-4 text-secondary-foreground">Credentials module placeholder.</p>
        <nav className="mt-6" aria-label="Credentials navigation">
          <Link className="text-accent underline" to="/#credentials">
            Back to Credentials on homepage
          </Link>
        </nav>
      </Container>
    </main>
  );
}
