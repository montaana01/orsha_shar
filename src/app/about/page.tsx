import type { Metadata } from 'next';
import {
  publicBusinessProfile,
  publicLinks,
  publicPhones,
  publicServiceList,
  publicSocialLinks,
  publicTrustFacts,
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
      <section className="section">
        <div className="section__head">
          <h1 className="section__title">О компании Орша Шар</h1>
          <p className="section__subtitle">
            Публичные данные о компании, контакты и основные направления оформления в Орше.
          </p>
        </div>

        <div className="grid">
          <div className="panel">
            <h2 className="panel__title">Чем занимается компания</h2>
            <p>
              {publicBusinessProfile.displayName} — локальный сервис по шарам, фотозонам и декору в
              Орше. В публичных профилях компания представлена как{' '}
              {publicBusinessProfile.businessType.toLowerCase()}, а на сайте и в социальных профилях
              показывает работы по оформлению праздников, фотозон и подарочных композиций.
            </p>
            <p className="muted">
              Основной фокус — оформление праздников под заказ: от небольшого сюрприза до
              полноценной фотозоны или тематического декора.
            </p>
          </div>

          <div className="panel">
            <h2 className="panel__title">Публичные данные</h2>
            <ul className="featureList">
              <li>
                <strong>Адрес:</strong> {publicBusinessProfile.address.full}
              </li>
              <li>
                <strong>Часы работы:</strong> {publicBusinessProfile.openingHours.text}
              </li>
              <li>
                <strong>Сайт:</strong> {site.url}
              </li>
              <li>
                <strong>Email:</strong> {site.contacts.email}
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="grid">
          <div className="panel">
            <h2 className="panel__title">Как связаться</h2>
            <ul className="featureList">
              {publicPhones.map((phone) => (
                <li key={phone.number}>
                  <a href={telHref(phone.number)}>
                    <strong>{phone.label}:</strong> {phone.number}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${site.contacts.email}`}>
                  <strong>Почта:</strong> {site.contacts.email}
                </a>
              </li>
            </ul>
          </div>

          <div className="panel">
            <h2 className="panel__title">Где нас можно найти</h2>
            <ul className="featureList">
              {publicLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer">
                    <strong>{link.label}:</strong> {link.note ?? link.href}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="grid">
          <div className="panel">
            <h2 className="panel__title">Что можно заказать</h2>
            <ul className="featureList">
              {publicServiceList.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="panel">
            <h2 className="panel__title">Почему это повышает доверие</h2>
            <ul className="featureList">
              {publicTrustFacts.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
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
