import type { Lang } from "@/dictionaries/header";
import { getAboutDisclosure } from "@/dictionaries/aboutDisclosure";

const documentsPath = "/documents";
const years = [2025, 2024, 2023] as const;

function DocumentLink({ title, href, label, metadata }: { title: string; href: string; label: string; metadata?: string[] }) {
  return (
    <a className="about-document" href={href} target="_blank" rel="noopener noreferrer">
      <span className="about-document__format" aria-hidden="true">PDF</span>
      <span className="about-document__title">{title}</span>
      {metadata && <span className="about-document__metadata">{metadata.map(item => <span key={item}>{item}</span>)}</span>}
      <span className="about-document__action">{label}</span>
    </a>
  );
}

export default function AboutDisclosure({ lang, companyTitle }: { lang: Lang; companyTitle: string }) {
  const t = getAboutDisclosure(lang);
  return (
    <section className="about-legal about-disclosure" id="about-disclosure" aria-labelledby="about-disclosure-title">
      <h2 className="about-legal__title" id="about-disclosure-title">{t.title}</h2>
      <nav className="about-disclosure__nav" aria-label={t.title}>
        {[
          ["#about-legal", companyTitle],
          ["#about-documents", t.documents],
          ["#about-commission", t.commission],
          ["#about-consulting", t.consultingTitle],
          ["#about-relationships", t.relationships],
          ["#about-other", t.other],
        ].map(([href, label]) => <a key={href} href={href}>{label}</a>)}
      </nav>
      <section id="about-documents" className="about-disclosure__section" aria-labelledby="about-documents-title">
        <h3 id="about-documents-title">{t.documents}</h3>
        <DocumentLink title={t.license} href={`${documentsPath}/broker-license.pdf`} label={t.view} />
        <h4>{t.financialTitle}</h4>
        <div className="about-document-grid">
          {years.map(year => <DocumentLink key={year} title={t.financial.replace("{year}", String(year))} href={`${documentsPath}/audited-financial-statements-${year}.pdf`} label={t.view} metadata={[t.financialYear.replace("{year}", String(year)), t.auditReport]} />)}
        </div>
        <div className="about-disclosure__card">
          <h4>{t.consolidatedTitle}</h4>
          <p>{t.consolidated}</p>
        </div>
      </section>
      <section id="about-commission" className="about-disclosure__section" aria-labelledby="about-commission-title">
        <h3 id="about-commission-title">{t.commission}</h3>
        <p>{t.commissionIntro}</p>
        <div className="about-commission-table-wrap" tabIndex={0} role="region" aria-label={t.commission}>
          <table className="about-commission-table">
            <thead><tr>{t.columns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
            <tbody>{t.feeTypes.map((label, index) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                {index === 0 || index === 2 ? <><td>0%</td><td>{index === 0 ? "0%" : "30%"}</td></> : <td colSpan={2}>{t.agreement}</td>}
              </tr>
            ))}</tbody>
          </table>
        </div>
        {t.feeNotes.map(note => <p key={note}>{note}</p>)}
        <h4>{t.principlesTitle}</h4>
        <ul>{t.principles.map(item => <li key={item}>{item}</li>)}</ul>
        <h4>{t.factorsTitle}</h4>
        <ul>{t.factors.map(item => <li key={item}>{item}</li>)}</ul>
      </section>
      <section id="about-consulting" className="about-disclosure__section" aria-labelledby="about-consulting-title">
        <h3 id="about-consulting-title">{t.consultingTitle}</h3>
        <ul>{t.consulting.map(item => <li key={item}>{item}</li>)}</ul>
        <p><strong>{t.free}</strong></p>
        <p>{t.consultingContracts}</p>
      </section>
      <section id="about-relationships" className="about-disclosure__section" aria-labelledby="about-relationships-title">
        <h3 id="about-relationships-title">{t.relationships}</h3>
        <div className="about-document-grid">
          <div className="about-disclosure__card"><h4>{t.affiliation}</h4><p>{t.affiliationText}</p></div>
          <div className="about-disclosure__card"><h4>{t.insurers}</h4><p>{t.insurersText}</p></div>
        </div>
      </section>
      <section id="about-other" className="about-disclosure__section" aria-labelledby="about-other-title">
        <h3 id="about-other-title">{t.other}</h3>
        <div className="about-document-grid">
          <div className="about-disclosure__card"><h4>{t.pools}</h4><p>{t.poolsText}</p></div>
          <div className="about-disclosure__card"><h4>{t.changes}</h4><p>{t.changesText}</p></div>
        </div>
      </section>
    </section>
  );
}
