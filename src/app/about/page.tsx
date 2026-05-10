import type { Metadata } from 'next';
import Image from 'next/image';
import { Button } from '@/components/Button';
import {
  publicBusinessProfile,
  publicLinks,
  publicPhones,
  publicServiceList,
  publicSocialLinks,
} from '@/content/business';
import { site, telHref } from '@/content/site';

export const metadata: Metadata = {
  title: 'О компании Орша Шар',
  description:
    'Публичные данные о компании Орша Шар: адрес в Орше, часы работы, телефоны, сайт, соцсети и основные направления оформления.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Главная',
        item: site.url,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'О компании',
        item: `${site.url}/about`,
      },
    ],
  };
  const localBusinessJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: publicBusinessProfile.displayName,
    alternateName: site.name,
    description: publicBusinessProfile.shortDescription,
    url: site.url,
    image: `${site.url}/assets/hero-desk.webp`,
    telephone: publicPhones[0]?.number,
    email: site.contacts.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: publicBusinessProfile.address.streetAddress,
      addressLocality: publicBusinessProfile.address.addressLocality,
      addressRegion: publicBusinessProfile.address.addressRegion,
      addressCountry: publicBusinessProfile.address.addressCountry,
    },
    openingHoursSpecification: publicBusinessProfile.openingHours.daysOfWeek.map((day) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${day}`,
      opens: publicBusinessProfile.openingHours.opens,
      closes: publicBusinessProfile.openingHours.closes,
    })),
    areaServed: publicBusinessProfile.serviceAreas.map((name) => ({
      '@type': 'City',
      name,
    })),
    contactPoint: publicPhones.map((phone) => ({
      '@type': 'ContactPoint',
      telephone: phone.number,
      contactType: phone.label,
      availableLanguage: ['ru'],
    })),
    sameAs: publicSocialLinks.map((link) => link.href),
  };

  return (
    <>
      <section className="section aboutIntro">
        <div className="aboutIntro__main">
          <p className="aboutIntro__eyebrow">Орша • оформление шарами и фотозоны</p>
          <h1 className="aboutIntro__title">О компании</h1>
          <p className="aboutIntro__subtitle">{publicBusinessProfile.shortDescription}</p>

          <div className="hero__actions">
            <Button href="/delivery" variant="primary">
              Доставка и заказ
            </Button>
            <a className="btn btn--ghost" href={telHref(publicPhones[0].number)}>
              Позвонить
            </a>
          </div>
        </div>

        <aside className="aboutProfileCard">
          <div className="aboutProfileCard__brand">
            <Image
              src="/assets/orsha-shar-horizontal.webp"
              alt="Орша Шар"
              width={520}
              height={180}
              className="aboutProfileCard__logo"
              sizes="(max-width: 980px) 240px, 280px"
            />
          </div>

          <dl className="aboutProfileCard__list">
            <div className="aboutProfileCard__item">
              <dt>Адрес</dt>
              <dd>{publicBusinessProfile.address.streetAddress}</dd>
            </div>
            <div className="aboutProfileCard__item">
              <dt>Часы работы</dt>
              <dd>{publicBusinessProfile.openingHours.text}</dd>
            </div>
          </dl>
        </aside>
      </section>

      <section className="section aboutOverview">
        <article className="panel aboutOverview__contacts">
          <div className="section__head">
            <h2 className="section__title">Как связаться</h2>
          </div>
          <div className="aboutContacts">
            <div className="aboutContacts__group">
              <h3 className="aboutContacts__title">Телефоны и почта</h3>
              <div className="aboutContactStack">
                {publicPhones.map((phone) => (
                  <a key={phone.number} className="aboutContactCard" href={telHref(phone.number)}>
                    <span className="aboutContactCard__label">{phone.label}</span>
                    <strong className="aboutContactCard__value">{phone.number}</strong>
                  </a>
                ))}
                <a className="aboutContactCard" href={`mailto:${site.contacts.email}`}>
                  <span className="aboutContactCard__label">Почта</span>
                  <strong className="aboutContactCard__value">{site.contacts.email}</strong>
                </a>
              </div>
            </div>

            <div className="aboutContacts__group">
              <h3 className="aboutContacts__title">Сайт и соцсети</h3>
              <div className="aboutLinkStack">
                {publicLinks.map((link) => (
                  <a
                    key={link.href}
                    className="aboutLinkRow"
                    href={link.href}
                    target={link.href.startsWith(site.url) ? undefined : '_blank'}
                    rel={link.href.startsWith(site.url) ? undefined : 'noopener noreferrer'}
                  >
                    <span>{link.label}</span>
                    <strong>{link.note ?? link.href}</strong>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </article>

        <div className="aboutOverview__aside">
          <article className="aboutMetaCard aboutMetaCard--accent">
            <span className="aboutMetaCard__label">Профиль компании</span>
            <strong className="aboutMetaCard__value">{publicBusinessProfile.businessType}</strong>
            <p className="aboutMetaCard__text">
              {publicBusinessProfile.address.addressLocality} и Оршанский район
            </p>
          </article>

          <article className="aboutMetaCard">
            <span className="aboutMetaCard__label">Где работаем</span>
            <div className="aboutAreaTags">
              {publicBusinessProfile.serviceAreas.map((area) => (
                <span key={area} className="aboutAreaTag">
                  {area}
                </span>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="section__head">
          <h2 className="section__title">Что можно заказать</h2>
        </div>
        <div className="aboutServices">
          {publicServiceList.map((item, index) => (
            <article
              key={item}
              className={`aboutService${index === 0 ? ' aboutService--featured' : ''}`}
            >
              <span className="aboutService__index">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="aboutService__title">{item}</h3>
              <p className="aboutService__meta">
                Можно использовать фото с сайта или социальных профилей как ориентир при заказе.
              </p>
            </article>
          ))}
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />
    </>
  );
}
