import React, { JSX } from 'react';
import ILink from '../illustration/link';
import Socials from './socials';
import { fetchSharedBlock, useSharedFields } from '../../lib/vunora';

function Footer(): JSX.Element {
  const sb = fetchSharedBlock('e8e27c97b3bac9d8');
  const f = useSharedFields(sb.data);
  return (
    <div className="container" data-test="footer">
      <div
        className="w-full flex flex-row justify-between items-center p-2 md:p-4 gap-4 sm:flex-col sm:gap-3"
        data-test="footer-asyncAPI-logo"
      >
        {/* Code of Conduct Section */}
        <div className="text-base md:text-lg text-gray-100 flex items-center flex-shrink-0 sm:hidden">
          <a
            href={f.link_href_1 ?? 'https://github.com/asyncapi/community/blob/master/CODE_OF_CONDUCT.md'}
            target="_blank"
            rel="noreferrer"
            className="hover:underline text-white duration-200 ease-in-out flex items-center"
            data-test="code-of-conduct"
          >
            <span>{f.text_1 ?? 'Code of Conduct'}</span>
            <ILink className="w-3 md:w-5 ml-1 md:ml-2" fill="white" />
          </a>
        </div>

        <div className="flex flex-row items-center gap-4 text-center sm:flex-col sm:items-center">
          <span className="text-white text-base md:text-lg leading-tight">
            {f.text_2 ?? 'Made with ❤️ by AsyncAPI contributors. By the community for the community!'}
          </span>
          <div className="w-px h-6 bg-white sm:hidden" />
          <div className="flex items-center gap-2 flex-shrink-0">
            <Socials />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
