import type { AboutLegal, LegalFact } from "@/dictionaries/about";

function FactList({ facts, className = "" }: { facts: LegalFact[]; className?: string }) {
  return (
    <dl className={`about-facts__list ${className}`}>
      {facts.map(({ label, value, href }) => (
        <div className="about-facts__item" key={label}>
          <dt>{label}</dt>
          <dd>{href ? <a href={href}>{value}</a> : value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function AboutCompanyFacts({ legal }: { legal: AboutLegal }) {
  const { liability } = legal;
  return (
    <section id="about-legal" className="about-legal about-facts" aria-labelledby="about-legal-title">
      <header className="about-facts__header">
        <h2 className="about-legal__title" id="about-legal-title">{legal.sectionTitle}</h2>
        <p className="about-facts__name">{legal.orgTitle}</p>
        <p className="about-facts__basis">{legal.basis}</p>
      </header>

      <div className="about-facts__grid">
        {legal.groups.map(group => (
          <section className="about-facts__card" key={group.title}>
            <h3>{group.title}</h3>
            <FactList facts={group.facts} />
          </section>
        ))}
      </div>

      <details className="about-facts__activities">
        <summary>
          <h3>{legal.activities.title}</h3>
          <span className="about-facts__expand" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20"><path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
        </summary>
        <ul className="about-facts__activity-list">
          {legal.activities.items.map(item => <li key={item}>{item}</li>)}
        </ul>
      </details>

      <section className="about-facts__liability">
        <h3>{liability.title}</h3>
        <FactList facts={liability.facts.slice(0, 3)} className="about-facts__policy" />
        <FactList facts={liability.facts.slice(3)} className="about-facts__limits" />
        <div className="about-facts__policy-detail">
          <div>
            <h4>{liability.object.label}</h4>
            <p>{liability.object.value}</p>
          </div>
          <div>
            <h4>{liability.risksTitle}</h4>
            <ul>{liability.risks.map(risk => <li key={risk}>{risk}</li>)}</ul>
          </div>
        </div>
      </section>
    </section>
  );
}
