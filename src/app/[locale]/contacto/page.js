import { getDictionary } from '@/i18n/request';
import { createT } from '@/i18n/t';
import PageHeader from '@/components/PageHeader';
import Reveal from '@/components/Reveal';
import ContactForm from '@/components/ContactForm';
import { tours } from '@/data/tours';
import { site, waLink } from '@/data/site';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = createT(getDictionary(locale));
  return { title: t('pageContacto.title'), description: t('pageContacto.intro') };
}

export default async function ContactoPage({ params }) {
  const { locale } = await params;
  const t = createT(getDictionary(locale));

  const tourOptions = tours.map((tour) => {
    const title = (tour[locale] || tour.es).title;
    return { value: title, label: title };
  });

  const channels = [
    {
      label: t('pageContacto.whatsappLabel'),
      value: site.phoneDisplay,
      href: waLink(t('pageContacto.placeholderMessage'))
    },
    {
      label: t('pageContacto.emailLabel'),
      value: site.email,
      href: `mailto:${site.email}`
    },
    {
      label: t('pageContacto.instagramLabel'),
      value: '@alphatoursbogota',
      href: site.instagram
    }
  ];

  return (
    <>
      <PageHeader
        eyebrow={t('pageContacto.eyebrow')}
        title={t('pageContacto.title')}
        intro={t('pageContacto.intro')}
        image="/images/tours/rosario-islands.jpg"
      />

      <section className="edge grid gap-14 py-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:py-24">
        <Reveal>
          <p className="eyebrow">{t('pageContacto.directTitle')}</p>
          <div className="mt-8 space-y-px overflow-hidden rounded-[3px] border border-white/8">
            {channels.map((ch) => (
              <a
                key={ch.label}
                href={ch.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 border-b border-white/6 bg-night-soft px-6 py-5 transition-colors duration-400 last:border-0 hover:bg-gold/5"
              >
                <span>
                  <span className="block text-[11px] uppercase tracking-wide2 text-gold">
                    {ch.label}
                  </span>
                  <span className="mt-1 block text-[14px] text-cream">
                    {ch.value}
                  </span>
                </span>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  aria-hidden
                  className="shrink-0 text-gold"
                >
                  <path
                    d="M4 14L14 4M14 4H6M14 4V12"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            ))}
          </div>

          <div className="mt-8 rounded-[3px] border border-white/8 bg-night-soft p-6">
            <p className="text-[13px] leading-relaxed text-sand">
              {site.legalName}
            </p>
            <p className="mt-2 text-[12px] text-sand/70">
              NIT {site.nit} · RNT {site.rnt}
            </p>
            <p className="mt-2 text-[12px] text-sand/70">{site.domain}</p>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="rounded-[3px] border border-white/8 bg-night-soft p-7 sm:p-9">
            <h2 className="display text-3xl text-cream">
              {t('pageContacto.formTitle')}
            </h2>
            <div className="hairline my-6" />
            <ContactForm tourOptions={tourOptions} />
          </div>
        </Reveal>
      </section>
    </>
  );
}
