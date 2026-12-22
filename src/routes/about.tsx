import { Link } from "react-router";

export function meta() {
  return [{ title: "About | The Open Workshop" }];
}

export default function About() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="type-hero font-bold text-foreground">About</h1>
      <p className="mt-4 text-secondary-foreground">About module placeholder.</p>
      <nav className="mt-6" aria-label="About navigation">
        <Link className="text-accent underline" to="/#about">
          Back to About on homepage
        </Link>
      </nav>
    </main>
  );
}
