interface SectionHeadingProps { number: string; title: string; introduction?: string; }

export function SectionHeading({ number, title, introduction }: SectionHeadingProps) {
  return <header className="section-heading"><p>{number}</p><h2>{title}</h2>{introduction ? <p className="section-introduction">{introduction}</p> : null}</header>;
}
