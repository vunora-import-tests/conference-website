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
    href: 'https://www.linkedin.com/company/asyncapi',
    icon: LinkedIn,
    iconHoverClass: (f.text_2 ?? 'hover:bg-social-linkedin hover:text-white'),
    tooltipHoverClass: (f.text_3 ?? 'group-hover:bg-social-linkedin'),
    itemTest: (f.text_4 ?? 'footer-icon-linkedin'),
    linkTest: (f.text_5 ?? 'footer-Linkedin'),
    tooltipTest: (f.text_6 ?? 'footer-tooltip-linkedin'),
  },
  {
    name: (f.text_7 ?? 'GitHub'),
    href: 'https://github.com/asyncapi',
    icon: Github,
    iconHoverClass: 'hover:bg-charcoal hover:text-white',
    tooltipHoverClass: 'group-hover:bg-charcoal',
    itemTest: (f.text_10 ?? 'footer-icon-github'),
    linkTest: (f.text_11 ?? 'footer-Github'),
    tooltipTest: (f.text_12 ?? 'footer-tooltip-github'),
  },
  {
    name: (f.text_13 ?? 'Twitter'),
    href: 'https://x.com/asyncapispec',
    icon: X,
    iconHoverClass: 'hover:bg-charcoal hover:text-white',
    tooltipHoverClass: 'group-hover:bg-charcoal',
    itemTest: (f.text_16 ?? 'footer-icon-twitter'),
    linkTest: (f.text_17 ?? 'footer-Twitter(X)'),
    tooltipTest: (f.text_18 ?? 'footer-tooltip-twitter'),
  },
  {
    name: (f.text_19 ?? 'YouTube'),
    href: 'https://www.youtube.com/asyncapi',
    icon: Youtube,
    iconHoverClass: (f.text_20 ?? 'hover:bg-social-youtube hover:text-white'),
    tooltipHoverClass: (f.text_21 ?? 'group-hover:bg-social-youtube'),
    itemTest: (f.text_22 ?? 'footer-icon-youtube'),
    linkTest: (f.text_23 ?? 'footer-youtube'),
    tooltipTest: (f.text_24 ?? 'footer-tooltip-youtube'),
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