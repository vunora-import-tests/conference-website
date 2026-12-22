import type { Metadata } from 'next';
import PastEditonCard from '../../components/Cards/PastEditionCard/PastEditionCard';
import pastEditionsArchiveLinks from '../../config/editions.json';
import { fetchPage, readFields, VunoraSections, type VunoraSectionMap } from '../../lib/vunora';
import { cookies } from 'next/headers';

export const metadata: Metadata = {
  title: 'Past Editions | AACoT',
};

export default async function PastEditions() {
  const { data: cmsPage } = await fetchPage('editions', undefined, ((await cookies()).get('vunora_visitor_id') ?? (await cookies()).get('supercms_visitor_id'))?.value);
  const f = readFields(cmsPage);
  const sections: VunoraSectionMap = {
    section: (f) => (
      /* vunora-anchor: div[0]/div[0] */
      <div className="my-20">
        <h1 className="text-5xl sm:text-4xl sm:w-full text-white my-4 text-center w-1/2 mx-auto font-bold">
          {f.heading_1 ?? 'Past Editions of (Walk two repo)'}
        </h1>
        <h1 className="text-5xl sm:text-4xl px-10 py-4 rounded-full bg-violet-700 text-white my-4 text-center w-fit mx-auto font-bold">
          {f.heading_2 ?? 'AsyncAPI Conf'}
        </h1>
      </div>
    ),
    section_2: (f) => (
      /* vunora-anchor: div[0]/div[1] */
      <div className="w-3/4 sm:w-10/12 my-10 mx-auto grid grid-cols-2 lg:grid-cols-1 gap-16">
        {pastEditionsArchiveLinks.map((item: string, index) => {
          return <PastEditonCard key={index} url={item} />;
        })}
      </div>
    ),
  }
  return (
    <div>
      <VunoraSections page={cmsPage} fields={f} sections={sections} fallback={['section', 'section_2']} />
    </div>
  );
}
