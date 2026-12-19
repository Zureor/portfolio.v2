import menuDarkPlaceholder from 'assets/duskshift/menu-dark-placeholder.jpg';
import menuDark from 'assets/duskshift/menu-dark.webp';
import menuLightPlaceholder from 'assets/duskshift/menu-light-placeholder.jpg';
import menuLight from 'assets/duskshift/menu-light.webp';
import panelDarkPlaceholder from 'assets/duskshift/panel-dark-placeholder.jpg';
import panelDark from 'assets/duskshift/panel-dark.webp';
import panelLightPlaceholder from 'assets/duskshift/panel-light-placeholder.jpg';
import panelLight from 'assets/duskshift/panel-light.webp';
import { Footer } from 'components/Footer';
import { Image } from 'components/Image';
import { Link } from 'components/Link';
import { List, ListItem } from 'components/List';
import { Meta } from 'components/Meta';
import {
  ProjectContainer,
  ProjectHeader,
  ProjectSection,
  ProjectSectionContent,
  ProjectSectionHeading,
  ProjectSectionText,
  ProjectTextRow,
} from 'layouts/Project';
import { Fragment } from 'react';
import { classes } from 'utils/style';
import styles from './DuskShift.module.css';

const title = 'DuskShift';
const description =
  'Light by day, dark by night. A tiny Windows 11 tray app I built because I needed it: it switches the theme, wallpaper and Rainmeter skins together.';
const roles = ['Rust', 'Win32', 'Interface Design'];
const repoUrl = 'https://github.com/Zureor/Duskshift';

const C = ({ children }) => <code className={styles.code}>{children}</code>;

const Sub = ({ children }) => (
  <ProjectSectionHeading className={styles.subheading} level={4} as="h3">
    {children}
  </ProjectSectionHeading>
);

const Pair = ({ images, className, wide }) => (
  <div className={classes(styles.pair, wide && styles.widePair)}>
    {images.map(({ src, placeholder, alt, width }) => (
      <Image
        key={alt}
        className={classes(styles.shot, className)}
        srcSet={[src, src]}
        placeholder={placeholder}
        alt={alt}
        sizes={`${width}px`}
      />
    ))}
  </div>
);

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
          <ProjectSectionContent>
            <ProjectTextRow>
              <ProjectSectionHeading>How it works</ProjectSectionHeading>

              <Sub>Two processes, one exe</Sub>
              <ProjectSectionText>
                The part that runs all day and the part you look at are kept apart.
              </ProjectSectionText>
              <List className={styles.list}>
                <ListItem>
                  <strong>The tray</strong> is a plain Win32 program: a hidden window, a
                  tray icon and a few timers. It has no UI framework loaded, which is why
                  it can idle at well under 1 MB.
                </ListItem>
                <ListItem>
                  <strong>The settings panel</strong> is the same <C>duskshift.exe</C>,
                  started again with <C>--settings</C>. It uses{' '}
                  <Link href="https://slint.dev/">Slint</Link> to draw a Windows 11 style
                  panel. It runs only while it&#8217;s open (around 5 MB), and closing it
                  gives all of that memory back.
                </ListItem>
              </List>
              <ProjectSectionText>
                The two talk through a handful of Windows messages: the panel saves{' '}
                <C>settings.toml</C> and tells the tray to reload it.
              </ProjectSectionText>
              <Pair
                className={styles.menuShot}
                images={[
                  {
                    src: menuLight,
                    placeholder: menuLightPlaceholder,
                    width: 396,
                    alt: 'DuskShift tray menu in light mode: mode, switch times, wallpaper, Rainmeter and settings.',
                  },
                  {
                    src: menuDark,
                    placeholder: menuDarkPlaceholder,
                    width: 396,
                    alt: 'The same DuskShift tray menu in dark mode.',
                  },
                ]}
              />

              <Sub>Waiting without polling</Sub>
              <ProjectSectionText>
                The tray never checks the time in a loop. It works out when the next
                switch is due, sets a single Windows timer for that moment, and sleeps.
              </ProjectSectionText>
              <ProjectSectionText>
                Laptops make that harder: they sleep, wake up hours later, change time
                zone, or have their clock adjusted. So the tray also wakes up when Windows
                reports that the machine resumed, the display came back on, or the clock
                changed. Each time, it asks &#8220;which theme should be on right
                now?&#8221; and fixes things if needed. If you closed the lid at 6 PM and
                opened it at 9 PM, you get dark mode straight away.
              </ProjectSectionText>
              <ProjectSectionText>
                Sunrise and sunset times are calculated on your machine from your latitude
                and longitude. There is no weather service and no network call. Detect
                location uses Windows&#8217; own location service once, and you can type
                the coordinates instead.
              </ProjectSectionText>

              <Sub>Switching the theme</Sub>
              <ProjectSectionText>
                Windows keeps two values in the registry: one for apps (including File
                Explorer) and one for the system (taskbar and Start). DuskShift sets both,
                then broadcasts the same &#8220;colour settings changed&#8221; message
                Windows sends itself, so open apps and the taskbar repaint at once. If you
                change the theme somewhere else, for example in Windows Settings, the tray
                notices and its icon follows.
              </ProjectSectionText>

              <Sub>Changing the wallpaper, with a fade</Sub>
              <ProjectSectionText>
                The usual way to set a wallpaper swaps it instantly. DuskShift uses an
                older Windows interface (<C>IActiveDesktop</C>) and first sends the
                desktop a little-known message that turns on the same cross-fade the
                Windows slideshow uses. The new wallpaper fades in instead of snapping. If
                a future Windows update drops that message, the wallpaper simply snaps
                again; nothing breaks.
              </ProjectSectionText>

              <Sub>Rainmeter</Sub>
              <ProjectSectionText>
                Rainmeter can save a whole arrangement of skins as a <em>layout</em>. You
                save one called <C>DuskLight</C> and one called <C>DuskDark</C> (or pick
                your own names), and DuskShift tells Rainmeter to load the matching layout
                on each switch. For skins that should slide or change colour smoothly
                instead of jumping, the{' '}
                <Link href="https://github.com/Zureor/Duskshift#tip-slide-and-recolour-a-rainmeter-skin-with-the-theme">
                  README
                </Link>{' '}
                has a skin snippet that follows the theme by itself.
              </ProjectSectionText>

              <Sub>A native look</Sub>
              <ProjectSectionText>
                The tray menu is drawn by DuskShift itself rather than using the default
                Windows menu, so it matches Windows 11: rounded corners, Fluent icons,
                proper light and dark versions. The settings panel opens next to the tray
                like the Windows 11 quick-settings panels, and closes when you click away.
              </ProjectSectionText>
              <Pair
                className={styles.panelShot}
                wide
                images={[
                  {
                    src: panelLight,
                    placeholder: panelLightPlaceholder,
                    width: 544,
                    alt: 'DuskShift settings panel in light mode, styled like a Windows 11 quick-settings panel.',
                  },
                  {
                    src: panelDark,
                    placeholder: panelDarkPlaceholder,
                    width: 544,
                    alt: 'The same DuskShift settings panel in dark mode.',
                  },
                ]}
              />

              <Sub>Keeping your settings safe</Sub>
              <ProjectSectionText>
                Settings live in one plain-text file,{' '}
                <C>%APPDATA%\DuskShift\settings.toml</C>. DuskShift is careful with it:
              </ProjectSectionText>
              <List className={styles.list}>
                <ListItem>
                  Saves are atomic: it writes a new file and swaps it in, so a crash
                  can&#8217;t leave half a file.
                </ListItem>
                <ListItem>
                  A file it can&#8217;t parse is kept as <C>settings.toml.bak</C> instead
                  of being thrown away.
                </ListItem>
                <ListItem>
                  A file that&#8217;s locked by another program is never overwritten.
                </ListItem>
                <ListItem>
                  A change from the tray menu re-reads the file and changes only that one
                  setting, so it can&#8217;t undo something you just saved in the settings
                  panel.
                </ListItem>
              </List>
            </ProjectTextRow>
          </ProjectSectionContent>
        </ProjectSection>
        <ProjectSection light>
          <ProjectSectionContent>
            <ProjectTextRow>
              <ProjectSectionHeading>
                What it deliberately doesn&#8217;t do
              </ProjectSectionHeading>
              <ProjectSectionText>
                Keeping the app small meant saying no to some things:
              </ProjectSectionText>
              <List className={styles.list}>
                <ListItem>
                  <strong>A transparent taskbar.</strong> On Windows 11 the only way is to
                  load code inside Explorer, as TranslucentTB and Windhawk do. That breaks
                  with Windows updates and can crash Explorer, so it doesn&#8217;t belong
                  in a tool meant to be invisible.
                </ListItem>
                <ListItem>
                  <strong>Animating other apps&#8217; windows.</strong> Skins can animate
                  themselves; DuskShift just tells Rainmeter which layout to load.
                </ListItem>
                <ListItem>
                  <strong>
                    Accent colours, per-monitor wallpapers, slideshows, auto-update,
                    telemetry.
                  </strong>{' '}
                  All possible, none needed for the core job.
                </ListItem>
              </List>
            </ProjectTextRow>
          </ProjectSectionContent>
        </ProjectSection>
        <ProjectSection>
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
