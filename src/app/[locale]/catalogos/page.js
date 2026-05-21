import { getDictionary } from '@/i18n/request';
import { createT } from '@/i18n/t';
import PageHeader from '@/components/PageHeader';
import Catalogs from '@/components/Catalogs';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = createT(getDictionary(locale));
  return {
    title: t('pageCatalogos.title'),
    description: t('pageCatalogos.intro')
  };
}

const ITEMS = [
  {
    id: 'es',
    label: 'Español',
    title: 'Catálogo Operacional 2026',
    file: '/catalogs/alpha-tours-catalogo-2026-es.pdf',
    size: '8 MB',
    cover: '/catalogs/cover-es.jpg'
  },
  {
    id: 'en',
    label: 'English',
    title: 'Operational Catalogue 2026',
    file: '/catalogs/alpha-tours-catalog-2026-en.pdf',
    size: '12 MB',
    cover: '/catalogs/cover-en.jpg'
  }
];

export default async function CatalogosPage({ params }) {
  const { locale } = await params;
  const t = createT(getDictionary(locale));

  return (
    <>
      <PageHeader
        eyebrow={t('pageCatalogos.eyebrow')}
        title={t('pageCatalogos.title')}
        intro={t('pageCatalogos.intro')}
        image="/images/tours/biodiversity.jpg"
      />
      <section className="edge py-16 lg:py-20">
        <Catalogs items={ITEMS} />
      </section>
    </>
  );
}
