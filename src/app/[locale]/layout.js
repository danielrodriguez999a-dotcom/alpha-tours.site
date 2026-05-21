import { notFound } from 'next/navigation';
import { locales, isValidLocale } from '@/i18n/routing';
import { getDictionary } from '@/i18n/request';
import { site } from '@/data/site';
import I18nProvider from '@/components/I18nProvider';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppFab from '@/components/WhatsAppFab';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const meta = dict.meta;

  return {
    metadataBase: new URL(site.url),
    title: {
      default: meta.title,
      template: '%s · Alpha Tours'
    },
    description: meta.description,
    applicationName: 'Alpha Tours',
    keywords: [
      'Alpha Tours',
      'tours privados Colombia',
      'luxury travel Colombia',
      'Bogotá private tours',
      'turismo receptivo Colombia',
      'Cartagena',
      'Eje Cafetero'
    ],
    authors: [{ name: 'Alpha Tours Bogotá S.A.S.' }],
    alternates: {
      canonical: `/${locale}`,
      languages: { es: '/es', en: '/en', pt: '/pt' }
    },
    openGraph: {
      type: 'website',
      siteName: 'Alpha Tours',
      title: meta.title,
      description: meta.description,
      url: `${site.url}/${locale}`,
      locale,
      images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: meta.ogAlt }]
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
      images: ['/og-image.jpg']
    },
    icons: { icon: '/icon.png', apple: '/apple-icon.png' },
    robots: { index: true, follow: true }
  };
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    name: site.legalName,
    alternateName: 'Alpha Tours',
    url: site.url,
    image: `${site.url}/og-image.jpg`,
    logo: `${site.url}/logo.png`,
    telephone: site.phoneDisplay,
    email: site.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bogotá',
      addressCountry: 'CO'
    },
    areaServed: 'Colombia',
    sameAs: [site.instagram]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <I18nProvider locale={locale} dictionary={dict}>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFab />
      </I18nProvider>
    </>
  );
}
