import { Link } from "react-router";

export function meta() {
  return [{ title: "Technical Skills | The Open Workshop" }];
}

export default function Skills() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="type-hero font-bold text-foreground">Technical Skills</h1>
      <p className="mt-4 text-secondary-foreground">Technical skills module placeholder.</p>
      <nav className="mt-6" aria-label="Skills navigation">
        <Link className="text-accent underline" to="/#skills">
          Back to Technical Skills on homepage
        </Link>
      </nav>
    </main>
  );
}
