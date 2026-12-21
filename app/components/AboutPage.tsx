// components/AboutPage.tsx
import Image from "next/image";
import type { AboutDictionary } from "@/dictionaries/about";
import type { AgreementDictionary } from "@/dictionaries/agreement";
import type { HomeDictionary } from "@/dictionaries/home";
import type { Lang } from "@/dictionaries/header";

import ContactSection from "@/components/ContactSection";
import AboutDisclosure from "@/components/AboutDisclosure";
import AboutCompanyFacts from "@/components/AboutCompanyFacts";
import { getAboutDisclosure } from "@/dictionaries/aboutDisclosure";

type Props = {
  lang: Lang;
  t: AboutDictionary;
  contact: HomeDictionary["contact"];
  agreement: AgreementDictionary;
};

function FeatureCard({ title, text }: { title: string; text: string }) {
  return (
    <article className="about-featureCard">
      <h3 className="about-featureCard__title">{title}</h3>
      <p className="about-featureCard__text">{text}</p>
    </article>
  );
}

export default function AboutPage({ t, lang, contact, agreement }: Props) {
  return (
    <>
      <section className="about-page" aria-labelledby="about-page-title">
        <div className="gc-container">
          <div className="about-hero">
            <div className="about-hero__content">
              <p className="about-hero__eyebrow">{t.about.leadTitle}</p>
              <h1 id="about-page-title" className="about-hero__title">
                {t.pageTitle}
              </h1>
              <p className="about-hero__lead">{t.about.cta}</p>

              <div className="about-hero__actions" aria-label={t.about.leadTitle}>
                <a href="#about-contact" className="btn btn-primary about-hero__button" role="button">
                  {contact.sectionTitle}
                </a>
                <a href="#about-disclosure" className="btn btn-ghost about-hero__button">
                  {getAboutDisclosure(lang).title}
                </a>
              </div>
            </div>

            <aside className="about-hero__proof about-hero__proof--emblem">
              <div className="about-hero__logoWrap">
                <Image
                  src="/dionis-crkl_2_960x960.webp"
                  alt="Dionis Insurance emblem"
                  width={220}
                  height={220}
                  quality={70}
                  loading="lazy"
                  sizes="(max-width: 640px) 112px, 160px"
                  className="about-hero__logo"
                />
              </div>
            </aside>
          </div>

          <div className="about-featureGrid" aria-label={t.about.leadTitle}>
            {t.about.features.map((f, idx) => (
              <FeatureCard key={`${f.title}-${idx}`} title={f.title} text={f.text} />
            ))}
          </div>

          <AboutDisclosure lang={lang} companyTitle={t.legal.sectionTitle} />

          <AboutCompanyFacts legal={t.legal} />
        </div>
      </section>

      <div id="about-contact">
        <ContactSection
          contact={contact}
          agreement={agreement}
          imageSrc="/laiter(1).png"
          context={`about-${lang}`}
        />
      </div>
    </>
  );
}
