import { getDictionary } from '@/i18n/request';
import { createT } from '@/i18n/t';
import PageHeader from '@/components/PageHeader';
import FilterableTours from '@/components/FilterableTours';
import { tours } from '@/data/tours';
import { regionsOrder } from '@/data/site';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = createT(getDictionary(locale));
  return { title: t('pageDestinos.title'), description: t('pageDestinos.intro') };
}

export default async function DestinosPage({ params }) {
  const { locale } = await params;
  const t = createT(getDictionary(locale));

  const ordered = regionsOrder.flatMap((r) =>
    tours.filter((tour) => tour.region === r)
  );
  const filters = regionsOrder.map((r) => ({
    key: r,
    label: t(`regions.${r}.name`)
  }));

  return (
    <>
      <PageHeader
        eyebrow={t('pageDestinos.eyebrow')}
        title={t('pageDestinos.title')}
        intro={t('pageDestinos.intro')}
        image="/images/tours/grand-city-tour.jpg"
      />
      <section className="edge py-16 lg:py-20">
        <FilterableTours
          tours={ordered}
          filters={filters}
          filterField="region"
          allLabel={t('pageDestinos.filterAll')}
        />
      </section>
    </>
  );
}
