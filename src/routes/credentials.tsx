import { useState } from "react";
import { Link } from "react-router";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Container } from "@/components/layout/Container";
import { CREDENTIALS, type CredentialCategory } from "@/data/portfolio";

export function meta() {
  return [{ title: "Credentials and Achievements | The Open Workshop" }];
}

export default function Credentials() {
  const [category, setCategory] = useState<CredentialCategory | "All">("All");
  const categories: (CredentialCategory | "All")[] = [
    "All",
    ...new Set(CREDENTIALS.map((credential) => credential.category)),
  ];
  const visibleCredentials = CREDENTIALS.filter((credential) => category === "All" || credential.category === category);

  return (
    <main>
      <Container className="reading-width py-12">
        <Breadcrumbs items={[{ label: "Credentials" }]} />
        <h1 className="type-hero font-bold text-foreground">Milestones Worth Sharing</h1>
        <p className="module-copy">Course completions, learning credentials, certifications, awards and achievements. Dates and verification links are omitted where they are not available.</p>
        <label className="credential-filter">Credential type<select value={category} onChange={(event) => setCategory(event.target.value as CredentialCategory | "All")}>{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
        <p className="filter-result" aria-live="polite">{visibleCredentials.length} credentials shown</p>
        <div className="content-grid">{visibleCredentials.map((credential) => <article className="content-card content-card--compact" key={credential.title}><p className="card-kicker">{credential.category}</p><h2>{credential.title}</h2><p>{credential.issuer}</p></article>)}</div>
        <nav className="mt-6" aria-label="Credentials navigation">
          <Link className="text-accent underline" to="/#credentials">
            Back to Credentials on homepage
          </Link>
        </nav>
      </Container>
    </main>
  );
}
