import { getDictionary } from '@/i18n/request';
import { createT } from '@/i18n/t';
import PageHeader from '@/components/PageHeader';
import FilterableTours from '@/components/FilterableTours';
import { tours } from '@/data/tours';
import { categoriesOrder } from '@/data/site';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = createT(getDictionary(locale));
  return {
    title: t('pageExperiencias.title'),
    description: t('pageExperiencias.intro')
  };
}

export default async function ExperienciasPage({ params }) {
  const { locale } = await params;
  const t = createT(getDictionary(locale));

  const filters = categoriesOrder.map((c) => ({
    key: c,
    label: t(`categories.${c}.name`)
  }));

  return (
    <>
      <PageHeader
        eyebrow={t('pageExperiencias.eyebrow')}
        title={t('pageExperiencias.title')}
        intro={t('pageExperiencias.intro')}
        image="/images/tours/salento-cocora.jpg"
      />
      <section className="edge py-16 lg:py-20">
        <FilterableTours
          tours={tours}
          filters={filters}
          filterField="categories"
          allLabel={t('common.all')}
        />
      </section>
    </>
  );
}
