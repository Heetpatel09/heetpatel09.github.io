import { Link } from "react-router";

export function meta() {
  return [{ title: "Currently Exploring | The Open Workshop" }];
}

export default function Explore() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="type-hero font-bold text-foreground">Currently Exploring</h1>
      <p className="mt-4 text-secondary-foreground">Exploration module placeholder.</p>
      <nav className="mt-6" aria-label="Explore navigation">
        <Link className="text-accent underline" to="/#explore">
          Back to Currently Exploring on homepage
        </Link>
      </nav>
    </main>
  );
}
