import { Link } from "react-router";

export function meta() {
  return [{ title: "Professional Journey | The Open Workshop" }];
}

export default function Journey() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="type-hero font-bold text-foreground">Professional Journey</h1>
      <p className="mt-4 text-secondary-foreground">Professional journey module placeholder.</p>
      <nav className="mt-6" aria-label="Journey navigation">
        <Link className="text-accent underline" to="/#journey">
          Back to Professional Journey on homepage
        </Link>
      </nav>
    </main>
  );
}
