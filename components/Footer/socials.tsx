import { JSX } from 'react';
import LinkedIn from '../illustration/Socials/LinkedIn';
import Github from '../illustration/Socials/Github';
import X from '../illustration/Socials/X';
import Youtube from '../illustration/Socials/Youtube';
import { fetchSharedBlock, useSharedFields } from '../../lib/vunora';


function Socials(): JSX.Element {
  const sb = fetchSharedBlock('538beec1c5075bd3');
  const f = useSharedFields(sb.data);
  const socials = [
  {
    name: (f.text_1 ?? 'LinkedIn'),
    href: (f.href_1 ?? 'https://www.linkedin.com/company/asyncapi'),
    icon: LinkedIn,
    iconHoverClass: 'hover:bg-social-linkedin hover:text-white',
    tooltipHoverClass: 'group-hover:bg-social-linkedin',
    itemTest: 'footer-icon-linkedin',
    linkTest: 'footer-Linkedin',
    tooltipTest: 'footer-tooltip-linkedin',
  },
  {
    name: (f.text_2 ?? 'GitHub'),
    href: (f.href_2 ?? 'https://github.com/asyncapi'),
    icon: Github,
    iconHoverClass: 'hover:bg-charcoal hover:text-white',
    tooltipHoverClass: 'group-hover:bg-charcoal',
    itemTest: 'footer-icon-github',
    linkTest: 'footer-Github',
    tooltipTest: 'footer-tooltip-github',
  },
  {
    name: (f.text_3 ?? 'Twitter'),
    href: (f.href_3 ?? 'https://x.com/asyncapispec'),
    icon: X,
    iconHoverClass: 'hover:bg-charcoal hover:text-white',
    tooltipHoverClass: 'group-hover:bg-charcoal',
    itemTest: 'footer-icon-twitter',
    linkTest: 'footer-Twitter(X)',
    tooltipTest: 'footer-tooltip-twitter',
  },
  {
    name: (f.text_4 ?? 'YouTube'),
    href: (f.href_4 ?? 'https://www.youtube.com/asyncapi'),
    icon: Youtube,
    iconHoverClass: 'hover:bg-social-youtube hover:text-white',
    tooltipHoverClass: 'group-hover:bg-social-youtube',
    itemTest: 'footer-icon-youtube',
    linkTest: 'footer-youtube',
    tooltipTest: 'footer-tooltip-youtube',
  },
];
  return (
    <ul className="inline-flex list-none justify-center space-x-2" data-test="social-wrapper">
      {socials.map(
        ({ name, href, icon: Icon, iconHoverClass, tooltipHoverClass, itemTest, linkTest, tooltipTest }) => (
          <li
            key={name}
            className={`group relative bg-white rounded-full size-9 flex justify-center items-center cursor-pointer transition-all duration-200 ${iconHoverClass}`}
            data-test={itemTest}
          >
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="w-full h-full flex justify-center items-center"
              data-test={linkTest}
              aria-label={name}
            >
              <span
                className={`absolute -top-11 left-1/2 -translate-x-1/2 text-sm p-2 rounded-md  opacity-0 pointer-events-none transition-all duration-300 whitespace-nowrap group-hover:opacity-100 group-hover:pointer-events-auto ${tooltipHoverClass}`}
                data-test={tooltipTest}
              >
                {name}
              </span>
              <Icon className="h-4" fill="currentColor" aria-hidden="true" aria-label={name}
              />
            </a>
          </li>
        )
      )}
    </ul>
  );
}

export default Socials;