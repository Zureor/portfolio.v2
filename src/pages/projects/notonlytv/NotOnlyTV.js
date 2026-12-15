import home from 'assets/notonlytv/home.webp';
import homeSmall from 'assets/notonlytv/home-sm.webp';
import homePlaceholder from 'assets/notonlytv/home-placeholder.jpg';
import settings from 'assets/notonlytv/settings.webp';
import settingsSmall from 'assets/notonlytv/settings-sm.webp';
import settingsPlaceholder from 'assets/notonlytv/settings-placeholder.jpg';
import owl from 'assets/notonlytv/owl.webp';
import owlSmall from 'assets/notonlytv/owl-sm.webp';
import owlPlaceholder from 'assets/notonlytv/owl-placeholder.webp';
import { Button } from 'components/Button';
import { Footer } from 'components/Footer';
import { Image } from 'components/Image';
import { Meta } from 'components/Meta';
import {
  ProjectContainer,
  ProjectHeader,
  ProjectImage,
  ProjectSection,
  ProjectSectionContent,
  ProjectSectionHeading,
  ProjectSectionText,
  ProjectTextRow,
} from 'layouts/Project';
import { Fragment } from 'react';
import { media } from 'utils/style';
import styles from './NotOnlyTV.module.css';

const title = 'NotOnlyTV';
const description =
  'NotOnlyTV is an IPTV player for Android TV, Google TV, macOS and Windows, built around a shared Rust core and native interfaces. It plays the viewer’s own IPTV subscription and provides no channels.';
const roles = ['Android TV', 'Rust', 'Supabase'];
const siteUrl = 'https://notonlytv.ev1shoaib.com';
const wideSizes = `(max-width: ${media.mobile}px) 100vw, (max-width: ${media.tablet}px) 90vw, 80vw`;

export const NotOnlyTV = () => {
  return (
    <Fragment>
      <Meta
        title="NotOnlyTV: an IPTV Player for TV, Mac and PC"
        description="NotOnlyTV is an IPTV player for Android TV, Google TV, macOS and Windows, with a shared Rust core, TV sign-in by short code and encrypted account storage."
        schema={{
          '@type': 'SoftwareApplication',
          name: title,
          description,
          applicationCategory: 'MultimediaApplication',
          operatingSystem: 'Android TV, Google TV, macOS, Windows',
          url: siteUrl,
          author: { '@id': `${process.env.NEXT_PUBLIC_WEBSITE_URL}/#person` },
        }}
      />
      <ProjectContainer className={styles.notonlytv}>
        <ProjectHeader
          title={title}
          description={description}
          url={siteUrl}
          linkLabel="Visit site"
          roles={roles}
        />
        <ProjectSection className={styles.section} padding="top">
          <ProjectSectionContent>
            <ProjectImage
              className={styles.screenshot}
              srcSet={[homeSmall, home]}
              placeholder={homePlaceholder}
              alt="The NotOnlyTV live TV screen: a list of example channels on the left, the selected channel playing on the right with its current programme."
              sizes={wideSizes}
            />
          </ProjectSectionContent>
        </ProjectSection>
        <ProjectSection className={styles.section}>
          <ProjectSectionContent>
            <ProjectTextRow width="l" stretch>
              <ProjectSectionHeading>Only a player</ProjectSectionHeading>
              <ProjectSectionText className={styles.prose}>
                NotOnlyTV does not provide, host or link to any channels. Viewers bring
                their own Xtream Codes subscription, and the app plays its live TV, movies
                and series with a proper TV guide. The channels shown here are examples.
              </ProjectSectionText>
              <ProjectSectionText className={styles.prose}>
                I designed and built it alone: the TV, Mac and Windows apps, the shared
                core, the website, the accounts backend and payments.
              </ProjectSectionText>
            </ProjectTextRow>
          </ProjectSectionContent>
        </ProjectSection>
        <ProjectSection className={styles.section} light>
          <ProjectSectionContent>
            <ProjectTextRow width="l" stretch>
              <ProjectSectionHeading>
                Signing in a TV without a keyboard
              </ProjectSectionHeading>
              <ProjectSectionText className={styles.prose}>
                Typing a username and password with a TV remote is the worst part of every
                IPTV app. NotOnlyTV keeps the IPTV login on the viewer&#8217;s account
                instead, and the TV never asks for it.
              </ProjectSectionText>
              <dl className={styles.ledger}>
                <div className={styles.ledgerRow}>
                  <dt>1</dt>
                  <dd>
                    The TV asks the backend for an 8-character code and shows it with the
                    address notonlytv.ev1shoaib.com/tv.
                  </dd>
                </div>
                <div className={styles.ledgerRow}>
                  <dt>2</dt>
                  <dd>
                    The viewer types the code on a signed-in phone or computer. Case,
                    spaces and dashes are ignored.
                  </dd>
                </div>
                <div className={styles.ledgerRow}>
                  <dt>3</dt>
                  <dd>
                    The TV checks every 5 seconds, and is signed in once the code is
                    approved. An unused code expires after 10 minutes.
                  </dd>
                </div>
              </dl>
              <ProjectSectionText className={styles.prose}>
                Because the IPTV login lives on the account, a renewed or changed
                subscription is updated once on the website and every TV keeps working.
                The password is checked against the provider, encrypted with AES-256-GCM
                in a Supabase Edge Function, and never sent back to any client.
              </ProjectSectionText>
            </ProjectTextRow>
          </ProjectSectionContent>
        </ProjectSection>
        <ProjectSection className={styles.section}>
          <ProjectSectionContent>
            <ProjectTextRow width="l" stretch>
              <ProjectSectionHeading>Catalogues of 300,000 items</ProjectSectionHeading>
              <div className={styles.stat}>
                <p className={styles.statFigure}>55,000 / 200,000 / 47,000</p>
                <p className={styles.statCopy}>
                  Live channels, movies and series on the reference account the app is
                  tested against.
                </p>
              </div>
              <ProjectSectionText className={styles.prose}>
                Lists that size break the usual approach of loading the whole response
                into memory and parsing it in one go. The core parses the provider&#8217;s
                JSON as a stream with serde visitors, keeping only the fields it needs,
                and caches the result in SQLite so lists open from disk after the first
                load.
              </ProjectSectionText>
              <ProjectSectionText className={styles.prose}>
                Provider data is uneven, so the parser treats HTML error pages, empty
                bodies and cut-off responses as failures rather than as empty lists, and
                the client fails over to the provider&#8217;s next server.
              </ProjectSectionText>
            </ProjectTextRow>
          </ProjectSectionContent>
        </ProjectSection>
        <ProjectSection className={styles.section} light>
          <ProjectSectionContent>
            <ProjectTextRow width="l" stretch>
              <ProjectSectionHeading>
                One Rust core, native interfaces
              </ProjectSectionHeading>
              <ProjectSectionText className={styles.prose}>
                I considered writing everything in Rust and decided against it. Each
                platform&#8217;s own video player gives hardware decoding and 4K and HDR
                support that Rust cannot match without bundling a media engine. Rust UI
                toolkits barely support moving focus with a TV remote, which is the
                hardest and most visible part of a TV app. And the slow part was never the
                interface: it was catalogue size and the network.
              </ProjectSectionText>
              <ProjectSectionText className={styles.prose}>
                So the logic that every platform needs lives once in a Rust crate,
                notonlytv-core: the provider client with failover, catalogue parsing and
                cache, the TV guide, accounts and Premium rules. Each platform keeps a
                native interface on top.
              </ProjectSectionText>
              <div className={styles.statusGroup}>
                <div>
                  <h3 className={styles.statusHeading}>Working now</h3>
                  <ul className={styles.statusList}>
                    <li>Windows app on the Rust core, with Tauri and libmpv</li>
                    <li>Android TV and Google TV app in Kotlin with Media3 ExoPlayer</li>
                    <li>macOS app in SwiftUI with signed Sparkle updates</li>
                    <li>Accounts, TV sign-in and payments on Supabase</li>
                  </ul>
                </div>
                <div>
                  <h3 className={styles.statusHeading}>Still ahead</h3>
                  <ul className={styles.statusList}>
                    <li>Android on the Rust core through UniFFI</li>
                    <li>macOS on the core, then an iOS app</li>
                  </ul>
                </div>
              </div>
            </ProjectTextRow>
          </ProjectSectionContent>
        </ProjectSection>
        <ProjectSection className={styles.section}>
          <ProjectSectionContent>
            <ProjectTextRow width="l" stretch>
              <ProjectSectionHeading>Built for the remote</ProjectSectionHeading>
              <ProjectSectionText className={styles.prose}>
                On a TV the remote is the whole interface. Every screen is reachable with
                the arrow keys, OK and Back, and focus is always visible and where the
                viewer expects it. Text is sized for sofa distance and a mixed audience,
                including older and less technical viewers.
              </ProjectSectionText>
              <ProjectSectionText className={styles.prose}>
                Loading, empty, off-air, no-guide and failed states each get plain words
                instead of a blank or black screen. The app adds no analytics or tracking
                of its own.
              </ProjectSectionText>
              <figure className={styles.mascot}>
                <Image
                  className={styles.mascotImage}
                  srcSet={[owlSmall, owl]}
                  placeholder={owlPlaceholder}
                  alt="The NotOnlyTV owl mascot giving a thumbs up and holding a TV remote."
                  sizes="(max-width: 696px) 60vw, 320px"
                />
                <figcaption className={styles.mascotCaption}>
                  The NotOnlyTV owl, who appears across the apps and the website.
                </figcaption>
              </figure>
            </ProjectTextRow>
          </ProjectSectionContent>
        </ProjectSection>
        <ProjectSection className={styles.section} light>
          <ProjectSectionContent>
            <ProjectImage
              className={styles.screenshot}
              srcSet={[settingsSmall, settings]}
              placeholder={settingsPlaceholder}
              alt="NotOnlyTV settings on Windows: a parental lock with a PIN, and playback options for the live stream format and channel logos."
              sizes={wideSizes}
            />
          </ProjectSectionContent>
        </ProjectSection>
        <ProjectSection className={styles.section}>
          <ProjectSectionContent>
            <ProjectTextRow width="l" stretch>
              <ProjectSectionHeading>Running it solo</ProjectSectionHeading>
              <ProjectSectionText className={styles.prose}>
                The backend is Supabase: accounts and row-level security in Postgres, and
                Edge Functions for the IPTV login, TV codes, account data, invoices and
                payment webhooks. Premium is paid through NOWPayments; the webhook is
                verified with an HMAC signature and is safe to receive twice. A scheduled
                function emails a reminder 5 days before Premium runs out.
              </ProjectSectionText>
              <ProjectSectionText className={styles.prose}>
                An owner-only admin page shows users, weekly revenue and the plan mix, and
                lets me record manual changes. Every app updates itself from the website.
              </ProjectSectionText>
            </ProjectTextRow>
          </ProjectSectionContent>
        </ProjectSection>
        <ProjectSection className={styles.section} light>
          <ProjectSectionContent>
            <ProjectTextRow width="l" stretch>
              <ProjectSectionHeading>Try it</ProjectSectionHeading>
              <ProjectSectionText className={styles.prose}>
                Free with ads on Android TV, Google TV, macOS and Windows. You need your
                own IPTV subscription.
              </ProjectSectionText>
              <ProjectSectionText>
                <Button secondary iconHoverShift icon="chevronRight" href={siteUrl}>
                  Visit NotOnlyTV
                </Button>
              </ProjectSectionText>
            </ProjectTextRow>
          </ProjectSectionContent>
        </ProjectSection>
      </ProjectContainer>
      <Footer />
    </Fragment>
  );
};
