import React, { JSX } from 'react';
import Heading from '../Typography/heading';
import Paragraph from '../Typography/paragraph';
import Button from '../Buttons/button';
import ReactSlider from '../Slider/slider';
import VenueCard from '../Cards/VenueCard/VenueCard';
import Announcement from '../announcement';
import Link from 'next/link';
import { cities } from '../../config/conference-data';
import SubmitTalkDropdown from './SubmitTalkDropdown';
import { fetchPageClient, useFields, readVunoraVisitorId } from '../../lib/vunora';

function Header(): JSX.Element {
  const { data: cmsPage } = fetchPageClient('home', { visitorId: readVunoraVisitorId() });
  const f = useFields(cmsPage);

  return (
    <div className="relative">
      <div className="container w-full flex items-center justify-center">
        <div className="">
          <div className="flex justify-center w-full mt-32">
            <div className="flex flex-col justify-center items-center w-full">
              {/* <div className="my-10">
                <Announcement />
              </div> */}
              <div
                className="sm:w-full text-center"
                data-test="landing-heading"
              >
                <Heading
                  className="leading-normal sm:leading-38px tracking-tighter sm:tracking-tight font-extrabold text-gradient px-2 pb-2"
                  level="h1"
                  typeStyle="heading-lg"
                >
                  {f.header_text_1 ?? 'AsyncAPI Conference QA28 A'} {new Date().getFullYear()}
                </Heading>
              </div>
              <div className="w-content-xs sm:w-full text-center">
                <Paragraph className="mt-4" textColor="text-gray-200">
                  {f.header_text_2 ?? 'Join us for the AsyncAPI Conference, bringing the latest in AsyncAPI technology to locations worldwide for QA28 A!'}
                </Paragraph>
              </div>
              <div className="mt-14 relative flex items-center justify-center gap-4 flex-wrap">
                <Link href="/register/2026">
                  <Button
                    type="button"
                    className="w-64"
                    text={f.header_button_text_1 ?? 'Register Now'}
                  />
                </Link>
                <SubmitTalkDropdown />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-24 overflow-hidden">
        <ReactSlider>
          {cities.map((city) => {
            return <VenueCard key={city.name} city={city} />;
          })}
        </ReactSlider>
      </div>
    </div>
  );
}

export default Header;
