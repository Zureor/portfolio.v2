import UseAnimations from 'react-useanimations';
import facebook from 'react-useanimations/lib/facebook';
import github from 'react-useanimations/lib/github';
import instagram from 'react-useanimations/lib/instagram';
import linkedin from 'react-useanimations/lib/linkedin';
import twitterX from 'react-useanimations/lib/twitterX';

const animations = { facebook, github, instagram, linkedin, x: twitterX };

// A social link whose icon animates while the link is hovered or focused.
// The library keeps it still when reduced motion is preferred.
export const SocialLink = ({ label, url, icon, size = 24, ...props }) => (
  <UseAnimations
    animation={animations[icon]}
    size={size}
    render={(eventProps, animationProps) => (
      <a
        aria-label={label}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        {...props}
        {...eventProps}
      >
        <span {...animationProps} />
      </a>
    )}
  />
);
