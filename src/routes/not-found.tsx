import { Link } from "react-router";

export function meta() {
  return [{ title: "Page Not Found | The Open Workshop" }];
}

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="type-hero font-bold text-foreground">Page not found</h1>
      <p className="mt-4 text-secondary-foreground">The requested route could not be found.</p>
      <nav className="mt-6" aria-label="Not-found navigation">
        <Link className="text-accent underline" to="/">
          Return to The Open Workshop
        </Link>
      </nav>
    </main>
  );
}
