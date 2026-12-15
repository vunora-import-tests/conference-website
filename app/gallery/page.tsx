import type { Metadata } from 'next';
import Gallery from '../../components/Gallery/gallery';
import Heading from '../../components/Typography/heading';
import { fetchGallery } from '../../lib/gallery/cloudinary';
import { fetchPage, readFields, VunoraSections, type VunoraSectionMap } from '../../lib/vunora';
import { cookies } from 'next/headers';

export const metadata: Metadata = {
  title: 'Gallery | AsyncAPI Conference',
  description: 'Photos from past AsyncAPI Conference events around the world.',
};

export const revalidate = 3600;

export default async function GalleryPage() {
  const { data: cmsPage } = await fetchPage('gallery', undefined, ((await cookies()).get('vunora_visitor_id') ?? (await cookies()).get('supercms_visitor_id'))?.value);
  const f = readFields(cmsPage);
  const { cloudName, albums } = await fetchGallery();

  const sections: VunoraSectionMap = {
    section: (f) => (
      /* vunora-anchor: div[0]/div[0] */
      <div className="my-20 px-4">
        <Heading level="h1" textColor="text-white" className="text-center">
          {f.text_1 ?? 'Moments from AsyncAPI Conf'}
        </Heading>
      </div>
    ),
    section_2: (f) => (
      /* vunora-anchor: div[0]/div[1] */
      <div className="w-3/4 max-w-6xl sm:w-10/12 my-10 mx-auto">
        <Gallery cloudName={cloudName} albums={albums} />
      </div>
    ),
  }
  return (
    <div>
      <VunoraSections page={cmsPage} fields={f} sections={sections} fallback={['section', 'section_2']} />
    </div>
  );
}
