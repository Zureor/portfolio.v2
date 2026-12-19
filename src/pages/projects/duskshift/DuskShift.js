import panelDarkPlaceholder from 'assets/duskshift/panel-dark-placeholder.jpg';
import panelDark from 'assets/duskshift/panel-dark.webp';
import panelLightPlaceholder from 'assets/duskshift/panel-light-placeholder.jpg';
import panelLight from 'assets/duskshift/panel-light.webp';
import backgroundPlaceholder from 'assets/duskshift/background-placeholder.jpg';
import background from 'assets/duskshift/background.webp';
import { Footer } from 'components/Footer';
import { Image } from 'components/Image';
import { Link } from 'components/Link';
import { List, ListItem } from 'components/List';
import { Meta } from 'components/Meta';
import {
  ProjectBackground,
  ProjectContainer,
  ProjectHeader,
  ProjectSection,
  ProjectSectionColumns,
  ProjectSectionContent,
  ProjectSectionHeading,
  ProjectSectionText,
  ProjectTextRow,
} from 'layouts/Project';
import { Fragment } from 'react';
import { media } from 'utils/style';
import styles from './DuskShift.module.css';

const title = 'DuskShift';
const description =
  'Light by day, dark by night. A tiny Windows 11 tray app I built because I needed it: it switches the theme, wallpaper and Rainmeter skins together.';
const roles = ['Rust', 'Win32', 'Interface Design'];
const repoUrl = 'https://github.com/Zureor/Duskshift';

export const DuskShift = () => {
  return (
    <Fragment>
      <Meta
        title="DuskShift: Windows 11 Theme Switcher"
        description="DuskShift, a Rust tray app I built for Windows 11: it switches the theme, wallpaper and Rainmeter skins at sunset, on a schedule or with one click, and idles at about 0.6 MB of RAM."
        schema={{
          '@type': 'CreativeWork',
          name: title,
          description,
          sameAs: repoUrl,
          creator: { '@id': `${process.env.NEXT_PUBLIC_WEBSITE_URL}/#person` },
        }}
      />
      <ProjectContainer>
        <ProjectBackground
          src={background}
          srcSet={`${background.src} 1024w`}
          placeholder={backgroundPlaceholder}
          opacity={0.8}
        />
        <ProjectHeader
          title={title}
          description={description}
          roles={roles}
          url={repoUrl}
          linkLabel="View on GitHub"
        />
        <ProjectSection padding="top">
          <ProjectSectionContent>
            <ProjectTextRow>
              <ProjectSectionHeading>The problem</ProjectSectionHeading>
              <ProjectSectionText>
                I work on a laptop, and my day runs on heavy tools: Docker, IDEs, browsers
                full of tabs. Every megabyte of RAM those tools don&#8217;t get, I notice.
              </ProjectSectionText>
              <ProjectSectionText>
                I also like my desktop to follow the light outside: bright during the day,
                dark at night. On Windows that turned out to be surprisingly hard to do
                well.
              </ProjectSectionText>
              <List className={styles.list}>
                <ListItem>
                  <strong>The theme</strong> (light or dark) needs one tool, or a trip
                  into Settings twice a day.
                </ListItem>
                <ListItem>
                  <strong>The wallpaper</strong> needs another tool. A bright wallpaper
                  behind a dark taskbar looks wrong.
                </ListItem>
                <ListItem>
                  <strong>Rainmeter skins</strong>, which I use for a clock and widgets on
                  the desktop, had to be changed by hand.
                </ListItem>
              </List>
              <ProjectSectionText>
                That meant three programs sitting in the tray all day, each using its own
                share of memory, for what is really one job:{' '}
                <em>it&#8217;s evening now, make everything dark.</em>
              </ProjectSectionText>
              <ProjectSectionText>
                The tools I tried either did only part of this, or felt like utilities
                from the Windows 7 era, or used far more memory than a background helper
                has any business using.
              </ProjectSectionText>
            </ProjectTextRow>
          </ProjectSectionContent>
        </ProjectSection>
        <ProjectSection light>
          <ProjectSectionContent>
            <ProjectTextRow>
              <ProjectSectionHeading>What DuskShift does</ProjectSectionHeading>
              <ProjectSectionText>
                DuskShift is one small tray app that does the whole job at once. When
                it&#8217;s time to switch, it changes the Windows theme, the wallpaper and
                the Rainmeter layout together.
              </ProjectSectionText>
              <ProjectSectionText>You choose when that happens:</ProjectSectionText>
              <List className={styles.list}>
                <ListItem>
                  <strong>Sun:</strong> at sunrise and sunset for where you are, with an
                  optional offset.
                </ListItem>
                <ListItem>
                  <strong>Schedule:</strong> at the times you set.
                </ListItem>
                <ListItem>
                  <strong>Manual:</strong> only when you click the tray icon or press the
                  hotkey.
                </ListItem>
              </List>
              <ProjectSectionText>
                It is built around one rule:{' '}
                <strong>a background app should cost close to nothing.</strong>
              </ProjectSectionText>
              <List className={styles.list}>
                <ListItem>Memory while idle: about 0.6 MB</ListItem>
                <ListItem>CPU between switches: 0%</ListItem>
                <ListItem>Network: none</ListItem>
                <ListItem>Admin rights: never</ListItem>
              </List>
            </ProjectTextRow>
          </ProjectSectionContent>
        </ProjectSection>
        <ProjectSection>
          <ProjectSectionColumns centered className={styles.columns}>
            <div className={styles.columnText}>
              <ProjectSectionHeading>A native look</ProjectSectionHeading>
              <ProjectSectionText>
                The tray menu is drawn by DuskShift itself rather than using the default
                Windows menu, so it matches Windows 11: rounded corners, Fluent icons,
                proper light and dark versions. The settings panel opens next to the tray
                like the Windows 11 quick-settings panels, and closes when you click away.
              </ProjectSectionText>
            </div>
            <div className={styles.sidebarImages}>
              <Image
                className={styles.sidebarImage}
                srcSet={[panelLight, panelLight]}
                placeholder={panelLightPlaceholder}
                alt="DuskShift settings panel in light mode, styled like a Windows 11 quick-settings panel."
                sizes={`(max-width: ${media.mobile}px) 200px, 343px`}
              />
              <Image
                className={styles.sidebarImage}
                srcSet={[panelDark, panelDark]}
                placeholder={panelDarkPlaceholder}
                alt="The same DuskShift settings panel in dark mode."
                sizes={`(max-width: ${media.mobile}px) 200px, 343px`}
              />
            </div>
          </ProjectSectionColumns>
        </ProjectSection>
        <ProjectSection light>
          <ProjectSectionContent>
            <ProjectTextRow>
              <ProjectSectionHeading>Built with</ProjectSectionHeading>
              <ProjectSectionText>
                <Link href="https://www.rust-lang.org/">Rust</Link>,{' '}
                <Link href="https://github.com/microsoft/windows-rs">windows-rs</Link> for
                everything Windows, <Link href="https://slint.dev/">Slint</Link> for the
                settings panel,{' '}
                <Link href="https://crates.io/crates/sunrise">sunrise</Link> for the sun
                calculations, and{' '}
                <Link href="https://jrsoftware.org/isinfo.php">Inno Setup</Link> for the
                installer.
              </ProjectSectionText>
            </ProjectTextRow>
          </ProjectSectionContent>
        </ProjectSection>
      </ProjectContainer>
      <Footer />
    </Fragment>
  );
};
