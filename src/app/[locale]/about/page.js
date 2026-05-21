import Image from 'next/image';
import { getDictionary } from '@/i18n/request';
import { createT } from '@/i18n/t';
import { Link } from '@/i18n/navigation';
import PageHeader from '@/components/PageHeader';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = createT(getDictionary(locale));
  return { title: t('pageAbout.title'), description: t('pageAbout.lead') };
}

export default async function AboutPage({ params }) {
  const { locale } = await params;
  const t = createT(getDictionary(locale));
  const story = t('pageAbout.story');
  const values = t('pageAbout.values');
  const stats = t('pageAbout.stats');

  return (
    <>
      <PageHeader
        eyebrow={t('pageAbout.eyebrow')}
        title={t('pageAbout.title')}
        image="/images/tours/villa-de-leyva.jpg"
      />

      {/* Story */}
      <section className="edge py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[3px] lg:sticky lg:top-28">
              <Image
                src="/images/tours/chicaque.jpg"
                alt="Alpha Tours"
                fill
                sizes="(max-width:1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-night/55 to-transparent" />
            </div>
          </Reveal>
          <div>
            <Reveal>
              <p className="display text-2xl leading-relaxed text-cream sm:text-[1.75rem]">
                {t('pageAbout.lead')}
              </p>
            </Reveal>
            <div className="mt-8 space-y-5">
              {story.map((p, i) => (
                <Reveal key={i} delay={Math.min(i * 0.08, 0.3)}>
                  <p className="text-[15px] leading-relaxed text-sand">{p}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-y border-white/8 bg-night-soft py-20 lg:py-28">
        <div className="edge">
          <SectionHeading
            eyebrow={t('pageAbout.eyebrow')}
            title={t('pageAbout.valuesTitle')}
            align="center"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={Math.min(i * 0.08, 0.3)}>
                <div className="flex h-full flex-col rounded-[3px] border border-white/8 bg-night p-7">
                  <span className="font-display text-3xl text-gold/45">
                    0{i + 1}
                  </span>
                  <h3 className="display mt-4 text-2xl text-cream">{v.title}</h3>
                  <p className="mt-3 text-[13px] leading-relaxed text-sand">
                    {v.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="edge py-20 lg:py-28">
        <SectionHeading
          eyebrow={t('pageAbout.eyebrow')}
          title={t('pageAbout.statsTitle')}
          align="center"
        />
        <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-[3px] border border-white/8 bg-white/8 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={Math.min(i * 0.08, 0.3)}
              className="bg-night"
            >
              <div className="flex flex-col items-center px-4 py-12 text-center">
                <span className="display text-6xl text-gold sm:text-7xl">
                  {s.value}
                </span>
                <span className="mt-3 text-[11px] uppercase tracking-wide2 text-sand">
                  {s.label}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <Image
          src="/images/tours/guatavita.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-night/82" />
        <div className="edge relative z-10 flex flex-col items-center py-24 text-center lg:py-32">
          <Reveal>
            <p className="eyebrow">{t('ctaContact.eyebrow')}</p>
            <h2 className="display mx-auto mt-5 max-w-2xl text-balance text-4xl text-cream sm:text-5xl">
              {t('ctaContact.title')}
            </h2>
            <Link href="/contacto" className="btn-gold mt-8">
              {t('ctaContact.button')}
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
