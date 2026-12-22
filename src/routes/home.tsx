import { Link } from "react-router";
import { EngineeringNexus } from "@/components/home/EngineeringNexus";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { TagList } from "@/components/shared/TagList";
import { ABOUT, CREDENTIALS, EXPLORATIONS, JOURNEY, SKILL_CATEGORIES } from "@/data/portfolio";
import { projects } from "@/data/projects";
import { SITE_METADATA } from "@/data/site";

export function meta() {
  return [{ title: "The Open Workshop" }];
}

export default function Home() {
  return (
    <main className="text-foreground">
      <section id="home" tabIndex={-1} className="hero-section">
        <Container className="hero-layout">
          <div className="hero-copy">
            <p className="hero-greeting">{SITE_METADATA.hero.greeting}</p>
            <h1 className="hero-name">{SITE_METADATA.hero.name}</h1>
            <p className="hero-headline">{SITE_METADATA.hero.headline}</p>
            <p className="hero-introduction">{SITE_METADATA.hero.introduction}</p>
            <div className="hero-actions" aria-label="Hero actions">
              {SITE_METADATA.hero.actions.map((action) => (
                <a key={action.href} className={`hero-action hero-action--${action.variant}`} href={action.href}>
                  {action.label}
                  <span aria-hidden="true">{action.variant === "text" ? "↓" : "→"}</span>
                </a>
              ))}
            </div>
            <ul className="hero-metadata" aria-label="Current status">
              {SITE_METADATA.hero.metadata.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <EngineeringNexus nodes={SITE_METADATA.hero.nexus} />
        </Container>
      </section>

      <Container className="py-12">
        <section id="about" tabIndex={-1} className="mt-12 border-t border-border pt-8">
          <SectionHeading number="01 / About" title="The Engineer Behind the Workshop" />
          <div className="module-split"><div>{ABOUT.introduction.map((paragraph) => <p key={paragraph} className="module-copy">{paragraph}</p>)}<Link className="module-link" to="/about">More about Heet Patel <span aria-hidden="true">→</span></Link></div><ul className="principle-list">{ABOUT.principles.map((principle) => <li key={principle}>{principle}</li>)}</ul></div>
        </section>
        <section id="journey" tabIndex={-1} className="mt-12 border-t border-border pt-8">
          <SectionHeading number="02 / Journey" title="Learning Through Experience" />
          <ol className="timeline timeline--compact">{JOURNEY.map((item) => <li key={item.title}><p>{item.period ?? item.organization}</p><h3>{item.title}</h3><span>{item.description}</span></li>)}</ol><Link className="module-link" to="/journey">View the journey <span aria-hidden="true">→</span></Link>
        </section>
        <section id="projects" tabIndex={-1} className="mt-12 border-t border-border pt-8">
          <SectionHeading number="03 / Projects" title="From Ideas to Working Systems" />
          <div className="content-grid content-grid--three">{projects.map((project) => <article className="content-card" key={project.id}><p className="card-kicker">{project.status}</p><h3>{project.title}</h3><p>{project.summary}</p><TagList items={project.technologies} /><Link className="module-link" to={`/projects/${project.slug}`}>Case study <span aria-hidden="true">→</span></Link></article>)}</div><Link className="module-link" to="/projects">Browse all projects <span aria-hidden="true">→</span></Link>
        </section>
        <section id="skills" tabIndex={-1} className="mt-12 border-t border-border pt-8">
          <SectionHeading number="04 / Skills" title="My Engineering Toolbox" />
          <div className="content-grid content-grid--three">{SKILL_CATEGORIES.map((category) => <article className="content-card content-card--compact" key={category.name}><h3>{category.name}</h3><TagList items={category.skills} /></article>)}</div><Link className="module-link" to="/skills">Explore the toolbox <span aria-hidden="true">→</span></Link>
        </section>
        <section id="credentials" tabIndex={-1} className="mt-12 border-t border-border pt-8">
          <SectionHeading number="05 / Credentials" title="Milestones Worth Sharing" />
          <div className="content-grid content-grid--three">{CREDENTIALS.filter((credential) => ["Data Science 101", "Cloud Foundations", "HTML & CSS", "Honorary Mention Award — TimeWise"].includes(credential.title)).map((credential) => <article className="content-card content-card--compact" key={credential.title}><p className="card-kicker">{credential.issuer}</p><h3>{credential.title}</h3><p>{credential.category}</p></article>)}</div><Link className="module-link" to="/credentials">View credentials <span aria-hidden="true">→</span></Link>
        </section>
        <section id="explore" tabIndex={-1} className="mt-12 border-t border-border pt-8">
          <SectionHeading number="06 / Explore" title="Inside the Laboratory" introduction="Ideas, experiments and things I'm still figuring out." />
          <div className="content-grid content-grid--three">{EXPLORATIONS.map((item) => <article className="content-card content-card--compact" key={item.title}><p className="card-kicker">{item.status}</p><h3>{item.title}</h3><p>{item.description}</p>{item.projectSlug ? <Link className="module-link" to={`/projects/${item.projectSlug}`}>Project context <span aria-hidden="true">→</span></Link> : null}</article>)}</div><Link className="module-link" to="/explore">Open the laboratory <span aria-hidden="true">→</span></Link>
        </section>
        <section id="contact" tabIndex={-1} className="mt-12 border-t border-border pt-8">
          <SectionHeading number="07 / Contact" title="Let's Build Something Together." />
          <p className="module-copy">Whether it's an internship opportunity, a collaborative project or an interesting technical discussion, I'd love to hear from you.</p><div className="hero-actions"><a className="hero-action hero-action--primary" href={SITE_METADATA.contact.email}>Send an email <span aria-hidden="true">→</span></a><a className="hero-action hero-action--secondary" href={SITE_METADATA.contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a><a className="hero-action hero-action--text" href={SITE_METADATA.contact.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a></div><p className="availability-note">Open to internships and collaborative opportunities.</p>
        </section>
      </Container>
    </main>
  );
}
