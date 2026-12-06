import React, { JSX } from 'react';
import Button from '../Buttons/button';
import { fetchPageClient, useFields, readVunoraVisitorId } from '../../lib/vunora';

function Subscription(): JSX.Element {
  const { data: cmsPage } = fetchPageClient('home', { visitorId: readVunoraVisitorId() });
  const f = useFields(cmsPage);
  return (
    <div className="mt-0 md:mt-28 subscription container flex justify-center">
      <div className="mt-28 lg:mt-0 w-content-md min-h-64 lg:py-10 lg:w-full flex flex-col items-center">
        <h3 className="text-3xl text-white lg:text-center">
          {f.subscription_heading_1 ?? 'Subscribe for AsyncAPI Conference updates!'}
        </h3>
        <a
          href={f.subscription_link_href_1 ?? 'https://www.asyncapi.com/newsletter'}
          target="_blank"
          rel="noreferrer"
          className="sm:w-full"
          data-test="subscribe-button"
        >
          <Button
            type="submit"
            className="w-full md:w-50 mt-8 px-10"
            text={f.subscription_button_text_1 ?? 'Subscribe'}
          />
        </a>
      </div>
    </div>
  );
}
export default Subscription;
