export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12 text-foreground">
      <section
        className="rounded-large border border-border bg-surface p-6 shadow-subtle"
        aria-labelledby="foundation-heading"
      >
        <p className="mb-2 font-mono text-sm text-secondary-foreground">
          React · TypeScript · Vite
        </p>
        <h1 id="foundation-heading" className="text-4xl font-bold text-foreground">
          The Open Workshop
        </h1>
        <p className="mt-4 text-base text-secondary-foreground">
          Foundation initialized.
        </p>
      </section>
    </main>
  );
}
