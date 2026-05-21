import Image from 'next/image';
import { getDictionary } from '@/i18n/request';
import { createT } from '@/i18n/t';
import { Link } from '@/i18n/navigation';
import Hero from '@/components/Hero';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import TourCard from '@/components/TourCard';
import { featuredTours, toursByRegion } from '@/data/tours';
import { waLink } from '@/data/site';

const REGION_IMG = {
  bogota: '/images/tours/grand-city-tour.jpg',
  sabana: '/images/tours/salt-cathedral-guatavita.jpg',
  boyaca: '/images/tours/villa-de-leyva.jpg',
  medellin: '/images/tours/guatape.jpg',
  eje: '/images/tours/salento-cocora.jpg',
  cartagena: '/images/tours/rosario-islands.jpg'
};
const HOME_REGIONS = ['bogota', 'sabana', 'boyaca', 'medellin', 'eje', 'cartagena'];

export default async function Home({ params }) {
  const { locale } = await params;
  const t = createT(getDictionary(locale));
  const featured = featuredTours.slice(0, 6);
  const whyItems = t('why.items');
  const includedItems = t('included.items');
  const testimonials = t('testimonials.items');

  return (
    <>
      <Hero />

      {/* Featured experiences */}
      <section className="edge py-24 lg:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow={t('featured.eyebrow')}
            title={t('featured.title')}
            desc={t('featured.desc')}
          />
          <Reveal delay={0.1}>
            <Link href="/experiencias" className="btn-ghost">
              {t('featured.cta')}
            </Link>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((tour, i) => (
            <Reveal key={tour.slug} delay={Math.min(i * 0.07, 0.3)}>
              <TourCard tour={tour} priority={i < 3} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Destinations */}
      <section className="border-y border-white/8 bg-night-soft py-24 lg:py-32">
        <div className="edge">
          <SectionHeading
            eyebrow={t('destinosHome.eyebrow')}
            title={t('destinosHome.title')}
            desc={t('destinosHome.desc')}
            align="center"
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {HOME_REGIONS.map((region, i) => {
              const count = toursByRegion(region).length;
              return (
                <Reveal key={region} delay={Math.min(i * 0.06, 0.3)}>
                  <Link
                    href="/destinos"
                    className="group relative block aspect-[5/6] overflow-hidden rounded-[3px]"
                  >
                    <Image
                      src={REGION_IMG[region]}
                      alt={t(`regions.${region}.name`)}
                      fill
                      sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-[1200ms] ease-lux group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-night via-night/30 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6">
                      <p className="eyebrow text-[10px]">
                        {count} {t('common.experiences')}
                      </p>
                      <h3 className="display mt-2 text-3xl text-cream">
                        {t(`regions.${region}.name`)}
                      </h3>
                      <p className="mt-1 text-[13px] text-cream/70">
                        {t(`regions.${region}.tagline`)}
                      </p>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
          <Reveal className="mt-12 text-center" delay={0.1}>
            <Link href="/destinos" className="btn-gold">
              {t('destinosHome.cta')}
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Luxury experiences */}
      <section className="edge py-24 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[3px]">
              <Image
                src="/images/tours/private-yacht.jpg"
                alt={t('luxury.title')}
                fill
                sizes="(max-width:1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-night/40 to-transparent" />
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold/50" />
              <p className="eyebrow">{t('luxury.eyebrow')}</p>
            </div>
            <h2 className="display mt-5 text-4xl text-cream sm:text-5xl">
              {t('luxury.title')}
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-sand">
              {t('luxury.desc')}
            </p>
            <Link href="/experiencias" className="btn-gold mt-8">
              {t('luxury.cta')}
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Why Alpha Tours */}
      <section className="border-t border-white/8 bg-night-soft py-24 lg:py-32">
        <div className="edge">
          <SectionHeading
            eyebrow={t('why.eyebrow')}
            title={t('why.title')}
            desc={t('why.desc')}
            align="center"
          />
          <div className="mt-14 grid gap-px overflow-hidden rounded-[3px] border border-white/8 bg-white/8 sm:grid-cols-2 lg:grid-cols-4">
            {whyItems.map((item, i) => (
              <Reveal
                key={item.title}
                delay={Math.min(i * 0.08, 0.3)}
                className="bg-night-soft"
              >
                <div className="flex h-full flex-col p-7">
                  <span className="font-display text-3xl text-gold/45">
                    0{i + 1}
                  </span>
                  <h3 className="display mt-4 text-2xl text-cream">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[13px] leading-relaxed text-sand">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Included in every experience */}
      <section className="edge py-24 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[3px] lg:sticky lg:top-28">
              <Image
                src="/images/tours/coffee-tasting.jpg"
                alt={t('included.title')}
                fill
                sizes="(max-width:1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-night/55 to-transparent" />
            </div>
          </Reveal>
          <div>
            <SectionHeading
              eyebrow={t('included.eyebrow')}
              title={t('included.title')}
            />
            <ul className="mt-10 space-y-px overflow-hidden rounded-[3px] border border-white/8">
              {includedItems.map((item, i) => (
                <Reveal
                  as="li"
                  key={item}
                  delay={Math.min(i * 0.06, 0.3)}
                  className="flex items-center gap-4 border-b border-white/6 bg-night-soft px-6 py-5 last:border-0"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-gold/40">
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 14 14"
                      fill="none"
                      aria-hidden
                    >
                      <path
                        d="M2 7.5L5.5 11L12 3"
                        stroke="#c8a24a"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="text-[14px] text-cream/85">{item}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-y border-white/8 bg-night-soft py-24 lg:py-32">
        <div className="edge">
          <SectionHeading
            eyebrow={t('testimonials.eyebrow')}
            title={t('testimonials.title')}
            align="center"
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {testimonials.map((item, i) => (
              <Reveal key={item.author} delay={Math.min(i * 0.1, 0.3)}>
                <figure className="flex h-full flex-col rounded-[3px] border border-white/8 bg-night p-7">
                  <span className="font-display text-5xl leading-none text-gold/40">
                    “
                  </span>
                  <blockquote className="mt-3 flex-1 text-[15px] leading-relaxed text-cream/85">
                    {item.quote}
                  </blockquote>
                  <figcaption className="mt-6 border-t border-white/8 pt-4">
                    <p className="font-display text-lg text-cream">
                      {item.author}
                    </p>
                    <p className="text-[12px] uppercase tracking-wide2 text-gold">
                      {item.origin}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Catalogs */}
      <section className="edge py-24 lg:py-32">
        <Reveal className="overflow-hidden rounded-[3px] border border-gold/20 bg-gradient-to-br from-panel to-night-soft">
          <div className="flex flex-col items-center gap-7 p-10 text-center sm:p-14">
            <p className="eyebrow">{t('catalogsHome.eyebrow')}</p>
            <h2 className="display max-w-2xl text-3xl text-cream sm:text-5xl">
              {t('catalogsHome.title')}
            </h2>
            <p className="max-w-lg text-[15px] leading-relaxed text-sand">
              {t('catalogsHome.desc')}
            </p>
            <Link href="/catalogos" className="btn-gold">
              {t('catalogsHome.cta')}
            </Link>
          </div>
        </Reveal>
      </section>

      {/* Final contact CTA */}
      <section className="relative overflow-hidden">
        <Image
          src="/images/tours/chingaza.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-night/82" />
        <div className="edge relative z-10 flex flex-col items-center py-28 text-center lg:py-36">
          <Reveal>
            <p className="eyebrow">{t('ctaContact.eyebrow')}</p>
            <h2 className="display mx-auto mt-5 max-w-3xl text-balance text-4xl text-cream sm:text-6xl">
              {t('ctaContact.title')}
            </h2>
            <p className="mx-auto mt-6 max-w-lg text-[15px] leading-relaxed text-cream/75">
              {t('ctaContact.desc')}
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3.5">
              <Link href="/contacto" className="btn-gold">
                {t('ctaContact.button')}
              </Link>
              <a
                href={waLink(t('pageContacto.placeholderMessage'))}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa"
              >
                {t('common.whatsapp')}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
