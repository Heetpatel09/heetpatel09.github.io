import { Link } from "react-router";

export function meta() {
  return [{ title: "Credentials and Achievements | The Open Workshop" }];
}

export default function Credentials() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="type-hero font-bold text-foreground">Credentials and Achievements</h1>
      <p className="mt-4 text-secondary-foreground">Credentials module placeholder.</p>
      <nav className="mt-6" aria-label="Credentials navigation">
        <Link className="text-accent underline" to="/#credentials">
          Back to Credentials on homepage
        </Link>
      </nav>
    </main>
  );
}
