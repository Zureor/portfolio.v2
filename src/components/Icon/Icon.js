import {
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaXTwitter,
} from 'react-icons/fa6';
import { classes } from 'utils/style';
import styles from './Icon.module.css';
import ArrowLeft from './svg/arrow-left.svg';
import ArrowRight from './svg/arrow-right.svg';
import Check from './svg/check.svg';
import ChevronRight from './svg/chevron-right.svg';
import Close from './svg/close.svg';
import Copy from './svg/copy.svg';
import Error from './svg/error.svg';
import Figma from './svg/figma.svg';
import Link from './svg/link.svg';
import Menu from './svg/menu.svg';
import Pause from './svg/pause.svg';
import Play from './svg/play.svg';
import Send from './svg/send.svg';

// Brand glyphs come from one set so they match; 24px to line up with the SVGs.
const brand = Glyph => {
  const BrandIcon = props => <Glyph size={24} {...props} />;
  return BrandIcon;
};

// Points down for downloads.
const ArrowDown = ({ style, ...props }) => (
  <ArrowRight style={{ transform: 'rotate(90deg)', ...style }} {...props} />
);

export const icons = {
  arrowDown: ArrowDown,
  arrowLeft: ArrowLeft,
  arrowRight: ArrowRight,
  check: Check,
  chevronRight: ChevronRight,
  close: Close,
  copy: Copy,
  error: Error,
  figma: Figma,
  github: brand(FaGithub),
  link: Link,
  menu: Menu,
  pause: Pause,
  play: Play,
  send: Send,
  x: brand(FaXTwitter),
  facebook: brand(FaFacebook),
  instagram: brand(FaInstagram),
  linkedin: brand(FaLinkedin),
};

export const Icon = ({ icon, className, ...rest }) => {
  const IconComponent = icons[icon];

  return (
    <IconComponent aria-hidden className={classes(styles.icon, className)} {...rest} />
  );
};
