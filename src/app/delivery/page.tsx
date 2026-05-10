import type { Metadata } from 'next';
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
      <section className="section">
        <div className="section__head">
          <h1 className="section__title">Доставка и заказ</h1>
          <p className="section__subtitle">
            Как связаться, какие данные прислать и по какой зоне компания принимает заказы.
          </p>
        </div>

        <div className="grid">
          <div className="panel">
            <h2 className="panel__title">Часы связи</h2>
            <p>
              По публичным данным компании рабочее время указано как{' '}
              <strong>{publicBusinessProfile.openingHours.text}</strong>.
            </p>
            <p className="muted">
              Если заказ срочный или нужен точный слот доставки, это лучше согласовать заранее в
              переписке или по телефону.
            </p>
          </div>

          <div className="panel">
            <h2 className="panel__title">Зона обслуживания</h2>
            <ul className="featureList">
              {publicBusinessProfile.serviceAreas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
            <p className="muted">
              Точный адрес доставки, время и формат передачи заказа подтверждаются при оформлении.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="panel">
          <h2 className="panel__title">Как оформить заказ</h2>
          <ol className="stepsList">
            {publicOrderSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="grid">
          <div className="panel">
            <h2 className="panel__title">Что прислать для расчета</h2>
            <ul className="featureList">
              <li>Дату и примерное время</li>
              <li>Район или адрес доставки</li>
              <li>Что именно нужно: фотозона, фонтан, цифры, коробка-сюрприз и так далее</li>
              <li>Желаемые цвета, надписи и примерный бюджет</li>
              <li>Референс из галереи, Instagram или любое фото-пример</li>
            </ul>
          </div>

          <div className="panel">
            <h2 className="panel__title">Каналы связи</h2>
            <ul className="featureList">
              {publicPhones.map((phone) => (
                <li key={phone.number}>
                  <a href={telHref(phone.number)}>
                    <strong>{phone.label}:</strong> {phone.number}
                  </a>
                </li>
              ))}
              <li>
                <a href={site.socials.telegram} target="_blank" rel="noopener noreferrer">
                  <strong>Telegram:</strong> @orshashar
                </a>
              </li>
              <li>
                <a href={site.socials.instagramDm} target="_blank" rel="noopener noreferrer">
                  <strong>Instagram:</strong> написать в Direct
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section__head">
          <h2 className="section__title">Частые вопросы</h2>
          <p className="section__subtitle">Короткие ответы на вопросы по заказу и доставке.</p>
        </div>
        <div className="grid">
          {aboutFaqs.map((item) => (
            <div key={item.question} className="panel">
              <h3 className="panel__title">{item.question}</h3>
              <p className="muted">{item.answer}</p>
            </div>
          ))}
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
