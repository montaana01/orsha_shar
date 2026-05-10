import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import { publicBusinessProfile, publicPhones, publicSocialLinks } from '@/content/business';
import { site, telHref } from '@/content/site';
import { categorySeo } from '@/content/seo';
import { getCategoryImagesBySlug } from '@/lib/data';
import { getPublicCategoryBySlug } from '@/lib/public-data';
import { Button } from '@/components/Button';
import { Gallery } from '@/components/Gallery';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

type Params = { slug: string };
type Props = { params: Promise<Params> };

function getCategorySeoContent(category: { slug: string; title: string; description: string }) {
  return (
    categorySeo[category.slug as keyof typeof categorySeo] ?? {
      metaTitle: category.title,
      metaDescription: category.description,
      pageTitle: `${category.title} в ${site.city}`,
      lead: category.description,
      highlights: [
        `Оформление в категории «${category.title}» под ваш формат праздника`,
        'Подбор цветов, размеров и состава под бюджет и площадку',
        'Можно оформить заказ по фото, примеру из галереи или своему референсу',
      ],
    }
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = await getPublicCategoryBySlug(slug);
  if (!category) return {};

  const url = `${site.url}/${category.slug}`;
  const seo = getCategorySeoContent(category);

  return {
    title: seo.metaTitle,
    description: seo.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: seo.metaTitle,
      description: seo.metaDescription,
      url,
      images: [{ url: category.heroImage }],
    },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = await getPublicCategoryBySlug(slug);
  if (!category || !category.visible) notFound();

  const images = await getCategoryImagesBySlug(category.slug).catch(() => []);
  const imageUrls = images.map((img) => img.url);
  const seo = getCategorySeoContent(category);
  const pageUrl = `${site.url}/${category.slug}`;
  const heroImageUrl = new URL(category.heroImage, site.url).toString();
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
        name: seo.pageTitle,
        item: pageUrl,
      },
    ],
  };
  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: seo.pageTitle,
    name: seo.pageTitle,
    description: seo.metaDescription,
    url: pageUrl,
    areaServed: {
      '@type': 'City',
      name: site.city,
    },
    provider: {
      '@type': 'LocalBusiness',
      name: publicBusinessProfile.displayName,
      url: site.url,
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
      sameAs: publicSocialLinks.map((link) => link.href),
    },
    image: heroImageUrl,
  };

  return (
    <>
      <section className="pageHead">
        <div className="pageHead__inner">
          <div>
            <h1 className="pageHead__title">{seo.pageTitle}</h1>
            <p className="pageHead__subtitle">{seo.lead}</p>
            <div className="pageHead__actions">
              {site.contacts.phones[0] ? (
                <a className="btn btn--secondary" href={telHref(site.contacts.phones[0])}>
                  Позвонить
                </a>
              ) : null}
              <Button href={site.socials.instagramDm} external variant="primary">
                Заказать в Instagram
              </Button>
              {site.socials.telegram ? (
                <Button href={site.socials.telegram} external variant="secondary">
                  Заказать в Telegram
                </Button>
              ) : null}
              <Button href="/configurator" variant="ghost">
                Конфигуратор
              </Button>
            </div>
          </div>

          <div className="pageHead__media">
            <Image
              src={category.heroImage}
              alt={category.title}
              width={1200}
              height={900}
              className="pageHead__img"
              sizes="(max-width: 980px) 100vw, 520px"
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="grid">
          <div className="panel">
            <h2 className="panel__title">Что можно заказать</h2>
            <ul className="featureList">
              {seo.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="panel">
            <h2 className="panel__title">Как оформить заказ</h2>
            <ol className="stepsList">
              <li>Напишите дату, повод, район и пожелания по цветам</li>
              <li>Пришлите референс или выберите фото из галереи на этой странице</li>
              <li>Согласуем состав, стоимость, время и формат доставки</li>
            </ol>
          </div>
        </div>
      </section>

      {imageUrls.length ? (
        <section className="section">
          <div className="section__head">
            <h2 className="section__title">Фото</h2>
            <p className="section__subtitle">
              Примеры работ по этой категории. Можно использовать как референсы при заказе.
            </p>
          </div>
          <Gallery images={imageUrls} altPrefix={category.title} />
        </section>
      ) : null}

      <section className="section">
        <div className="panel panel--service">
          <div>
            <h3 className="panel__title">Сформировать заявку</h3>
            <p className="muted">
              Конфигуратор поможет быстро собрать детали по этой категории и сформирует текст,
              который вы отправите в мессенджер.
            </p>
          </div>
          <Button href={`/configurator?type=${category.slug}`} variant="primary">
            Перейти в конфигуратор
          </Button>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
    </>
  );
}
