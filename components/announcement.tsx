import React, { JSX } from 'react';
import Link from 'next/link';
import { fetchPageClient, useFields, readVunoraVisitorId } from '../lib/vunora';

function Announcement(): JSX.Element {
  const { data: cmsPage } = fetchPageClient('home', { visitorId: readVunoraVisitorId() });
  const f = useFields(cmsPage);
  return (
    <Link href={f.announcement_link_href_1 ?? '/venue/London'}>
      <div className="cursor-pointer border text-white min-w-75 rounded-lg p-1 text-center text-lg transition duration-300 ease-in-out  hover:bg-white hover:text-black hover:scale-105 hover:shadow-lg">
        {f.announcement_text_1 ?? 'Submit a Proposal'}
      </div>
    </Link>
  );
}

export default Announcement;
