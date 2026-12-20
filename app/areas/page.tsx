import PageHeader from '@/components/PageHeader';
import Link from 'next/link';
import type { Metadata } from 'next';
import Cta from '@/components/Cta';
import JsonLd from '@/components/JsonLd';
import { AREAS, ZONES, areasByZone } from '@/lib/site';
import { graph, breadcrumbSchema, pageSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: { absolute: 'Local SEO in Every Newport Neighbourhood | NP10 to NP20' },
  description:
    'Local SEO for every part of Newport, Wales: city centre, Stow Hill, Pill, Maindee, Rogerstone, Bassaleg, Caerleon, Lliswerry, Malpas, Bettws and more.',
  alternates: { canonical: '/areas' },
};

const zoneText: Record<string, string> = {
  Central: 'City centre, Stow Hill, St Woolos, Pill, Maesglas and Victoria',
  North: 'Allt-yr-yn, Gaer, Bettws and Malpas',
  West: 'Rogerstone, Bassaleg and Duffryn',
  East: 'Maindee, Beechwood, St Julians, Shaftesbury, Ringland, Lliswerry, Llanwern, Langstone and Caerleon',
};

export default function AreasPage() {
  return (
    <>
      <JsonLd data={graph(pageSchema('CollectionPage', '/areas', 'Local SEO across Newport neighbourhoods', 'Local SEO for every part of Newport.'), breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Areas', path: '/areas' }]))} />
      <PageHeader title={<>Local SEO across every part of Newport</>} intro={<>
          Newport customers search by neighbourhood, such as &quot;electrician Rogerstone&quot; or &quot;cafe Caerleon&quot;. Here are {AREAS.length} areas
          I cover, grouped by where they sit in the city. Each page covers how people search there and how a local business can show up.
        </>} />
      <section className="wrap pt-12">
        {ZONES.map((z) => (
          <div key={z} className="mt-12">
            <h2 className="font-display text-2xl font-bold">{z} Newport</h2>
            <p className="mt-1 text-sm text-ink/70">{zoneText[z]}</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {areasByZone(z).map((a) => (
                <Link key={a.slug} href={`/areas/${a.slug}`} className="card card-hover p-6">
                  <h3 className="font-display text-xl font-bold">{a.name}</h3>
                  <p className="mt-1 text-sm text-ink/70">{a.postcodes}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink/75">{a.intro}</p>
                </Link>
              ))}
            </div>
          </div>
        ))}
        <p className="mt-12 max-w-[62ch] text-ink/75">
          Not listed? I also work with businesses in nearby places such as Cwmbran, Pontypool, Cardiff, Chepstow and Caldicot.
        </p>
      </section>
      <Cta title="Which part of Newport do you serve?" text="Tell me your streets and your customers. I will show you the searches people use there." />
    </>
  );
}
