/* eslint-disable react/no-unescaped-entities */
import React, { JSX } from 'react';
import Heading from '../Typography/heading';
import Paragraph from '../Typography/paragraph';
import Button from '../Buttons/button';
import Download from '../illustration/download';
import { fetchPageClient, useFields, readVunoraVisitorId } from '../../lib/vunora';

function About(): JSX.Element {
  const { data: cmsPage } = fetchPageClient('home', { visitorId: readVunoraVisitorId() });
  const f = useFields(cmsPage);
  return (
    <div
      className="p-24 lg:pt-8 container flex items-center justify-center w-full"
      data-test="about-section"
    >
      <div className="w-content-lg lg:w-full flex lg:flex-col-reverse items-center justify-between">
        <div className="lg:mt-16 bg-about  bg-center bg-cover w-112 h-138 sm:w-full sm:h-125 rounded-3xl"></div>
        <div className="w-content-xs ml-10 lg:ml-0 lg:w-full lg:text-center">
          <div className="flex items-center lg:justify-center">
            <div className="text-lg sm:text-sm text-white font-semi-bold border-b-2 border-blue-400 mb-1">
              {f.about_text_1 ?? 'About The Event'}
            </div>
          </div>
          <Heading typeStyle="heading-md" className="text-gradient lg:mt-10">
            {f.about_text_2 ?? 'AsyncAPI Conference'}
          </Heading>
          <Paragraph
            typeStyle="body-lg"
            className="mt-6"
            textColor="text-gray-200"
          >
            {f.about_text_3 ?? 'The AsyncAPI Conference is an official event created by the AsyncAPI Initiative. This conference is aimed primarily at the community to share and exchange experiences between existing users and new members. We plan to integrate new members into the community and expand their knowledge about the project.'}
          </Paragraph>
          <Paragraph
            typeStyle="body-lg"
            className="mt-6"
            textColor="text-gray-200"
          >
            {f.about_text_4 ?? 'We are currently looking for sponsors, for more details please read our Sponsorship Prospectus.'}
          </Paragraph>
          <div
            className="mt-10 flex gap-4 sm:flex-col lg:justify-center"
            data-test="prospectus-download"
          >
            <a
              className="flex justify-center"
              href={f.about_link_href_1 ?? 'https://opencollective.com/asyncapi/events/asyncapi-conference-e9fd5b06'}
              target="_blank"
              rel="noreferrer"
            >
              <Button
                type="button"
                className="w-50"
                text={f.about_button_text_1 ?? 'Become a sponsor now'}
              />
            </a>
            <a
              className="flex justify-center "
              href={f.about_link_href_2 ?? '/pdf/conf-2026.pdf'}
              download={`conf ${new Date().getFullYear()}.pdf`}
            >
              <Button
                type="button"
                outline={true}
                className="w-60 border"
                text={f.about_button_text_2 ?? 'Sponsorship prospectus'}
                icon={<Download />}
                iconPosition="left"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
