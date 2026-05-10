import type { Metadata } from 'next';
import { Button } from '@/components/Button';
import {
  aboutFaqs,
  publicBusinessProfile,
  publicOrderSteps,
  publicPhones,
} from '@/content/business';
import { site, telHref } from '@/content/site';

export const metadata: Metadata = {
  title: 'Доставка и заказ шаров в Орше',
  description:
    'Как оформить заказ в Орша Шар: часы связи, зоны обслуживания по Орше и району, порядок согласования деталей и доставки.',
  alternates: { canonical: '/delivery' },
};

const deliveryRequestItems = [
  'Дату и примерное время',
  'Район или адрес доставки',
  'Что именно нужно: фотозона, фонтан, цифры, коробка-сюрприз и так далее',
  'Желаемые цвета, надписи и примерный бюджет',
  'Референс из галереи, Instagram или любое фото-пример',
];

export default function DeliveryPage() {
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
        name: 'Доставка и заказ',
        item: `${site.url}/delivery`,
      },
    ],
  };
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: aboutFaqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <section className="section deliveryHero">
        <div className="deliveryHero__panel">
          <div className="deliveryHero__content">
            <p className="deliveryHero__eyebrow">Орша • заказ и доставка</p>
            <h1 className="deliveryHero__title">Доставка и заказ</h1>
            <p className="deliveryHero__subtitle">
              Как связаться, какие данные прислать и по какой зоне компания принимает заказы.
            </p>

            <div className="hero__actions">
              <a className="btn btn--primary" href={telHref(publicPhones[0].number)}>
                Позвонить
              </a>
              <Button href={site.socials.telegram} variant="secondary" external>
                Telegram
              </Button>
              <Button href={site.socials.instagramDm} variant="ghost" external>
                Instagram
              </Button>
            </div>
          </div>

          <div className="deliveryHero__facts" role="list" aria-label="Ключевые данные по заказу">
            <article className="deliveryHero__fact" role="listitem">
              <span className="deliveryHero__factLabel">Часы работы</span>
              <strong className="deliveryHero__factValue">
                {publicBusinessProfile.openingHours.text}
              </strong>
            </article>
            <article className="deliveryHero__fact" role="listitem">
              <span className="deliveryHero__factLabel">Зона доставки</span>
              <strong className="deliveryHero__factValue">Орша и Оршанский район</strong>
            </article>
            <article className="deliveryHero__fact" role="listitem">
              <span className="deliveryHero__factLabel">Оформление заказа</span>
              <strong className="deliveryHero__factValue">{publicOrderSteps.length} шага</strong>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="deliveryLayout">
          <div className="deliveryMain">
            <article className="panel deliveryFlow">
              <div className="section__head">
                <h2 className="section__title">Как оформить заказ</h2>
              </div>
              <ol className="deliverySteps">
                {publicOrderSteps.map((step, index) => (
                  <li key={step} className="deliveryStep">
                    <span className="deliveryStep__index">{index + 1}</span>
                    <p className="deliveryStep__text">{step}</p>
                  </li>
                ))}
              </ol>
            </article>

            <article className="panel deliveryChecklistPanel">
              <div className="section__head">
                <h2 className="section__title">Что прислать для расчета</h2>
              </div>
              <ul className="deliveryChecklist">
                {deliveryRequestItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>

          <aside className="deliveryAside">
            <article className="panel deliveryAreaCard">
              <div className="section__head">
                <h2 className="section__title">Зона обслуживания</h2>
              </div>
              <div className="deliveryAreaTags">
                {publicBusinessProfile.serviceAreas.map((area) => (
                  <span key={area} className="deliveryAreaTag">
                    {area}
                  </span>
                ))}
              </div>
              <p className="deliveryCard__note">
                Точный адрес доставки, время и формат передачи заказа подтверждаются при оформлении.
              </p>
            </article>

            <article className="panel deliveryChannelsCard">
              <div className="section__head">
                <h2 className="section__title">Каналы связи</h2>
              </div>
              <div className="deliveryChannels">
                {publicPhones.map((phone) => (
                  <a key={phone.number} className="deliveryChannel" href={telHref(phone.number)}>
                    <span className="deliveryChannel__label">{phone.label}</span>
                    <strong className="deliveryChannel__value">{phone.number}</strong>
                  </a>
                ))}
                <a
                  className="deliveryChannel"
                  href={site.socials.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="deliveryChannel__label">Telegram</span>
                  <strong className="deliveryChannel__value">@orshashar</strong>
                </a>
                <a
                  className="deliveryChannel"
                  href={site.socials.instagramDm}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="deliveryChannel__label">Instagram</span>
                  <strong className="deliveryChannel__value">Написать в Direct</strong>
                </a>
              </div>
            </article>
          </aside>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </>
  );
}
