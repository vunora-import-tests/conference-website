import type { Metadata } from 'next';
import Link from 'next/link';
import Button from '../../components/Buttons/button';
import Heading from '../../components/Typography/heading';
import Paragraph from '../../components/Typography/paragraph';
import { City } from '../../types/types';
import { isCfpDeadlinePassed } from '../../utils/cfp-deadline';
import { isExternalUrl, resolveCfpUrl } from '../../utils/pretalx';
import { cities } from '../../config/conference-data';
import { fetchPage, readFields, VunoraSections, type VunoraSectionMap } from '../../lib/vunora';
import { cookies } from 'next/headers';

type CfpCity = City & {
  cfpDeadlinePassed: boolean;
  cfpUrl: string;
};

export const metadata: Metadata = {
  title: 'Call for Proposals | AsyncAPI Conference',
  description: 'Open calls for proposals for AsyncAPI Conference events.',
};

export default async function CfpPage() {
  const { data: cmsPage } = await fetchPage('cfp', undefined, ((await cookies()).get('vunora_visitor_id') ?? (await cookies()).get('supercms_visitor_id'))?.value);
  const f = readFields(cmsPage);
  const openCfps: CfpCity[] = cities.reduce<CfpCity[]>((acc, city) => {
    const cfpUrl = resolveCfpUrl(city.cfp);

    if (cfpUrl) {
      acc.push({
        ...(city as City),
        cfpDeadlinePassed: isCfpDeadlinePassed(city.cfpDate),
        cfpUrl,
      });
    }

    return acc;
  }, []);

  const sections: VunoraSectionMap = {
    section: (f) => (
      /* vunora-anchor: main[0]/div[0] */
      <div className="text-center flex flex-col items-center">
        <Heading typeStyle="heading-lg" className="text-gradient">
          {f.text_1 ?? 'Call for Proposals (Walk three repo)'}
        </Heading>
        <div className="max-w-3xl mt-6">
          <Paragraph typeStyle="body-lg" textColor="text-gray-200">
            {f.text_2 ?? 'Choose the conference edition you want to submit to. Some CFPs are managed in Pretalx and some partner events may use their own CFP systems.'}
          </Paragraph>
        </div>
      </div>
    ),
    section_2: (f) => (
      /* vunora-anchor: main[0]/div[1] */
      <div className="mt-16 grid grid-cols-3 lg:grid-cols-2 sm:grid-cols-1 gap-6">
        {openCfps.map((city) => (
          <div
            key={city.name}
            className="card rounded-md p-6 flex flex-col justify-between min-h-64"
            data-test={`cfp-card-${city.name}`}
          >
            <div>
              <Heading
                level="h2"
                typeStyle="heading-md-semibold"
                className="text-white text-2xl"
              >
                {city.name === 'Online'
                  ? `${city.name}${city.country}`
                  : `${city.name}, ${city.country}`}
              </Heading>
              <Paragraph className="mt-4" textColor="text-gray-200">
                {city.date}
              </Paragraph>
              <Paragraph className="mt-3" textColor="text-gray-400">
                {f.text_3 ?? 'CFP deadline:'} {city.cfpDate}
              </Paragraph>
            </div>
            {city.cfpDeadlinePassed ? (
              <Button
                type="button"
                disabled
                className="w-full mt-8 opacity-60 text-sm"
                text={f.button_text_1 ?? 'CFP deadline has passed'}
              />
            ) : (
              <Link
                className="mt-8"
                href={city.cfpUrl}
                target={isExternalUrl(city.cfpUrl) ? '_blank' : undefined}
                rel={isExternalUrl(city.cfpUrl) ? 'noreferrer' : undefined}
              >
                <Button
                  type="button"
                  className="w-full"
                  text={f.button_text_2 ?? 'Submit a Proposal'}
                />
              </Link>
            )}
          </div>
        ))}
      </div>
    ),
  }
  return (
    <main className="container mt-32 mb-24">
      <VunoraSections page={cmsPage} fields={f} sections={sections} fallback={['section', 'section_2']} />

      {openCfps.length === 0 && (
        <div className="mt-16 text-center">
          <Heading typeStyle="heading-md-semibold" className="text-white">
            {f.text_4 ?? 'No CFPs are open right now.'}
          </Heading>
        </div>
      )}
    </main>
  );
}
