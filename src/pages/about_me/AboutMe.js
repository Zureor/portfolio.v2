import { useGSAP } from '@gsap/react';
import { Button } from 'components/Button';
import { Footer } from 'components/Footer';
import { Icon } from 'components/Icon';
import { Link } from 'components/Link';
import { LogoLoop } from 'components/LogoLoop';
import { Meta } from 'components/Meta';
import { Text } from 'components/Text';
import {
  affiliation,
  certifications,
  education,
  experience,
  publication,
  skillGroups,
  summary,
} from 'data/career';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ProjectBackground,
  ProjectContainer,
  ProjectHeader,
  ProjectSection,
  ProjectSectionContent,
  ProjectSectionHeading,
} from 'layouts/Project';
import { Fragment, useRef } from 'react';
import { FaAws, FaRobot } from 'react-icons/fa';
import { PiMicrosoftExcelLogo } from 'react-icons/pi';
import {
  SiCinema4D,
  SiCisco,
  SiCplusplus,
  SiDocker,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiNextdotjs,
  SiNodedotjs,
  SiNumpy,
  SiPandas,
  SiPostgresql,
  SiPython,
  SiReact,
  SiScikitlearn,
  SiSharp,
  SiTypescript,
  SiUbuntu,
  SiUnrealengine,
  SiVitest,
} from 'react-icons/si';
import { TbBrandAdobePhotoshop, TbBrandOpenai, TbSql } from 'react-icons/tb';
import styles from './AboutMe.module.css';
import usesBackgroundPlaceholder from 'assets/uses-background-placeholder.jpg';
import usesBackground from 'assets/uses-background.mp4';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const title = 'About Me';
// Not the summary's first sentence: the homepage already uses that one.
const description =
  'About Md. Shoaib Rana: experience in systems, analytics and automation, published research in explainable machine learning, and qualifications.';
// Kept distinct from the profile copy below so the page does not open by saying
// the same sentence twice.
const headline =
  'My experience in systems, analytics and automation, published research, and qualifications.';

const profile = [
  summary,
  'Actively exploring generative AI and local model deployment through personal projects, applying automation to real-world coding and productivity workflows.',
];

const snapshot = [
  { label: 'Based in', value: 'Gulshan, Dhaka, Bangladesh' },
  { label: 'Focus', value: 'Internal systems, live dashboards, automation' },
  { label: 'Degree', value: 'BSc Computer Science & Engineering, CGPA 3.71' },
  { label: 'Research', value: 'Explainable ML for clinical screening' },
];

// Brand icons for the skill loops; skills without a logo show their name only.
const skillIcons = {
  'Next.js': SiNextdotjs,
  React: SiReact,
  TypeScript: SiTypescript,
  'Node.js': SiNodedotjs,
  PostgreSQL: SiPostgresql,
  AWS: FaAws,
  Docker: SiDocker,
  'Automated testing': SiVitest,
  Python: SiPython,
  pandas: SiPandas,
  NumPy: SiNumpy,
  SQL: TbSql,
  'C++': SiCplusplus,
  'C#': SiSharp,
  JavaScript: SiJavascript,
  'HTML/CSS': SiHtml5,
  'Excel (advanced)': PiMicrosoftExcelLogo,
  'LLM APIs (OpenAI, Claude, Gemini)': TbBrandOpenai,
  'AI agents & chatbots': FaRobot,
  'scikit-learn': SiScikitlearn,
  'Python scripting': SiPython,
  'WSL2 integration': SiUbuntu,
  Git: SiGit,
  'Cisco networking': SiCisco,
  'Photoshop & Lightroom': TbBrandAdobePhotoshop,
  'Cinema 4D': SiCinema4D,
  'Unreal Engine': SiUnrealengine,
};

const toLogos = items =>
  items.map(title => {
    const SkillIcon = skillIcons[title];
    return {
      // No logo: an empty 1em strut keeps the name level with the logo'd items.
      node: SkillIcon ? <SkillIcon /> : <span style={{ height: '1em' }} />,
      title,
      hoverColor: 'rgb(var(--rgbPrimary))',
    };
  });

// Built once so the loops don't re-measure on every render.
const skillLoops = skillGroups.map(group => ({ ...group, logos: toLogos(group.items) }));

// Served straight from public/ rather than Google Drive, so the button hands
// over the file instead of bouncing through a viewer page.
const cvUrl = '/md-shoaib-rana-cv.pdf';
const cvFileName = 'Md-Shoaib-Rana-CV.pdf';

const ExperienceEntry = ({ item }) => (
  <li className={styles.roleItem} data-reveal="role" data-hover="row">
    <div className={styles.roleMarker} data-hover-marker aria-hidden="true" />
    <p className={styles.rolePeriod}>{item.period}</p>
    <h3 className={styles.roleTitle}>{item.role}</h3>
    <p className={styles.roleOrg}>
      {item.url ? (
        <a
          className={styles.roleOrgLink}
          href={item.url}
          rel="noopener noreferrer"
          target="_blank"
        >
          {item.org}
          <Icon className={styles.roleOrgIcon} icon="link" />
        </a>
      ) : (
        item.org
      )}
      <span className={styles.roleLocation}>{item.location}</span>
    </p>
    <ul className={styles.rolePoints}>
      {item.points.map(point => (
        <li className={styles.rolePoint} key={point}>
          {point}
        </li>
      ))}
    </ul>
  </li>
);

export function AboutMe() {
  const root = useRef(null);
  const spineRef = useRef(null);
  const experienceRef = useRef(null);
  const paperRef = useRef(null);
  const glowRef = useRef(null);
  const magnetRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia(root);

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Draws the career spine as you scroll, so the reader can tell how far
        // through the chronology they are.
        if (spineRef.current && experienceRef.current) {
          gsap.fromTo(
            spineRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              transformOrigin: 'top center',
              scrollTrigger: {
                trigger: experienceRef.current,
                start: 'top 70%',
                end: 'bottom 80%',
                scrub: 0.5,
              },
            }
          );
        }

        // Reveals each entry as it enters, so the chronology arrives in order
        // instead of all at once.
        const revealBatch = selector =>
          ScrollTrigger.batch(selector, {
            start: 'top 88%',
            // A reveal only needs to fire once; without this every item leaves
            // a live ScrollTrigger recalculating on each scroll thereafter.
            once: true,
            onEnter: batch =>
              gsap.to(batch, {
                opacity: 1,
                y: 0,
                duration: 0.7,
                stagger: 0.08,
                ease: 'power2.out',
                // 'auto' rather than true so a reveal replay does not kill the
                // hover tweens below, which drive different properties.
                overwrite: 'auto',
              }),
          });

        gsap.set('[data-reveal="role"]', { opacity: 0, y: 32 });
        gsap.set('[data-reveal="stack"]', { opacity: 0, y: 24 });
        gsap.set('[data-reveal="row"]', { opacity: 0, y: 20 });

        revealBatch('[data-reveal="role"]');
        revealBatch('[data-reveal="stack"]');
        revealBatch('[data-reveal="row"]');

        // Lifts the accepted paper against the scroll, marking it as the single
        // strongest credential on the page.
        gsap.to('[data-parallax="paper"]', {
          yPercent: -12,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-parallax="paper"]',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      });

      // Hover work is pointer-only: on touch these events fire on tap and read
      // as the page twitching under your finger.
      mm.add('(prefers-reduced-motion: no-preference) and (pointer: fine)', () => {
        const scope = root.current;
        const teardown = [];

        const on = (element, type, handler) => {
          element.addEventListener(type, handler);
          teardown.push(() => element.removeEventListener(type, handler));
        };

        const query = selector => [...scope.querySelectorAll(selector)];

        // Rows: nudging the hovered entry aside makes a long, dense list
        // easier to keep your place in.
        const rows = query('[data-hover="row"]');

        rows.forEach(row => {
          const marker = row.querySelector('[data-hover-marker]');
          const grade = row.querySelector('[data-hover-grade]');

          const enter = () => {
            gsap.to(row, { x: 8, duration: 0.4, ease: 'power3.out' });
            if (marker) {
              gsap.to(marker, {
                // Cancels the row's shift so the marker stays on the spine.
                x: -8,
                scale: 1.5,
                rotate: 135,
                duration: 0.45,
                ease: 'back.out(2.2)',
              });
            }
            if (grade) {
              gsap.to(grade, { scale: 1.12, duration: 0.4, ease: 'power3.out' });
            }
          };

          const leave = () => {
            gsap.to(row, { x: 0, duration: 0.45, ease: 'power3.out' });
            if (marker) {
              gsap.to(marker, {
                x: 0,
                scale: 1,
                rotate: 45,
                duration: 0.45,
                ease: 'power3.out',
              });
            }
            if (grade) {
              gsap.to(grade, { scale: 1, duration: 0.4, ease: 'power3.out' });
            }
          };

          on(row, 'pointerenter', enter);
          on(row, 'pointerleave', leave);
        });

        // Publication: a light that tracks the cursor, so the page's strongest
        // credential is the one panel that reacts to you.
        const paper = paperRef.current;
        const glow = glowRef.current;

        if (paper && glow) {
          const setX = gsap.quickSetter(glow, '--glowX', 'px');
          const setY = gsap.quickSetter(glow, '--glowY', 'px');
          let bounds = null;

          on(paper, 'pointerenter', () => {
            bounds = paper.getBoundingClientRect();
            gsap.to(glow, { opacity: 1, duration: 0.4, ease: 'power2.out' });
          });

          on(paper, 'pointermove', event => {
            if (!bounds) bounds = paper.getBoundingClientRect();
            setX(event.clientX - bounds.left);
            setY(event.clientY - bounds.top);
          });

          on(paper, 'pointerleave', () => {
            bounds = null;
            gsap.to(glow, { opacity: 0, duration: 0.5, ease: 'power2.out' });
          });
        }

        // Download CV: the page's one real action leans toward the cursor.
        const magnet = magnetRef.current;

        if (magnet) {
          const pull = gsap.utils.clamp(-16, 16);
          const xTo = gsap.quickTo(magnet, 'x', { duration: 0.5, ease: 'power3' });
          const yTo = gsap.quickTo(magnet, 'y', { duration: 0.5, ease: 'power3' });
          let bounds = null;

          on(magnet, 'pointerenter', () => {
            bounds = magnet.getBoundingClientRect();
          });

          on(magnet, 'pointermove', event => {
            if (!bounds) bounds = magnet.getBoundingClientRect();
            xTo(pull((event.clientX - (bounds.left + bounds.width / 2)) * 0.4));
            yTo(pull((event.clientY - (bounds.top + bounds.height / 2)) * 0.4));
          });

          on(magnet, 'pointerleave', () => {
            bounds = null;
            xTo(0);
            yTo(0);
          });
        }

        return () => {
          teardown.forEach(off => off());

          // Hover tweens are created after this context runs, so revert()
          // does not know about them. Drop their inline styles by hand.
          const hovered = [...rows, magnet, glow].filter(Boolean);
          const markers = query('[data-hover-marker], [data-hover-grade]');

          gsap.killTweensOf([...hovered, ...markers]);
          gsap.set([...hovered, ...markers], { clearProps: 'transform,opacity' });
        };
      });

      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <Fragment>
      <Meta
        title={title}
        description={description}
        schema={{
          '@type': 'ProfilePage',
          mainEntity: { '@id': `${process.env.NEXT_PUBLIC_WEBSITE_URL}/#person` },
          hasPart: {
            '@type': 'ScholarlyArticle',
            headline: publication.paperTitle,
            datePublished: publication.year,
            url: `https://doi.org/${publication.doi}`,
            sameAs: `https://doi.org/${publication.doi}`,
            publisher: { '@type': 'Organization', name: 'IEEE' },
            author: { '@id': `${process.env.NEXT_PUBLIC_WEBSITE_URL}/#person` },
          },
        }}
      />
      <ProjectContainer className={styles.aboutMe} ref={root}>
        <ProjectBackground
          src={{ src: usesBackground }}
          placeholder={usesBackgroundPlaceholder}
          opacity={0.7}
        />
        <ProjectHeader title={title} description={headline} />

        {/* Profile: lead copy against a fixed-fact column */}
        <ProjectSection padding="none" className={styles.section}>
          <ProjectSectionContent>
            <div className={styles.intro}>
              <div className={styles.introLead}>
                {profile.map(paragraph => (
                  <Text as="p" size="l" key={paragraph}>
                    {paragraph}
                  </Text>
                ))}
              </div>
              <dl className={styles.snapshot}>
                {snapshot.map(fact => (
                  <div className={styles.snapshotItem} key={fact.label}>
                    <dt className={styles.snapshotLabel}>{fact.label}</dt>
                    <dd className={styles.snapshotValue}>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </ProjectSectionContent>
        </ProjectSection>

        {/* Experience: sticky heading against a scrolling spine */}
        <ProjectSection padding="none" className={styles.section}>
          <ProjectSectionContent>
            <div className={styles.spineLayout} ref={experienceRef}>
              <div className={styles.spineAside}>
                <ProjectSectionHeading>Experience</ProjectSectionHeading>
                <Text as="p" size="s" secondary className={styles.spineNote}>
                  Systems, analytics and automation roles since 2021.
                </Text>
              </div>
              <div className={styles.spineTrack}>
                <div className={styles.spineRail} aria-hidden="true">
                  <div className={styles.spineProgress} ref={spineRef} />
                </div>
                <ol className={styles.roleList}>
                  {experience.map(item => (
                    <ExperienceEntry item={item} key={item.id} />
                  ))}
                </ol>
              </div>
            </div>
          </ProjectSectionContent>
        </ProjectSection>

        {/* Publication: single full-width feature */}
        <ProjectSection padding="none" className={styles.section}>
          {/* Default width, not xl: .sectionInner centers its content, so a
              wider block would sit further left than every other section. */}
          <ProjectSectionContent>
            <article className={styles.paper} data-parallax="paper" ref={paperRef}>
              <div className={styles.paperGlow} ref={glowRef} aria-hidden="true" />
              <div className={styles.paperMeta}>
                <span className={styles.paperYear}>{publication.year}</span>
                <span className={styles.paperStatus}>{publication.status}</span>
              </div>
              <div className={styles.paperBody}>
                <ProjectSectionHeading className={styles.paperHeading}>
                  Publication
                </ProjectSectionHeading>
                <h3 className={styles.paperTitle}>{publication.paperTitle}</h3>
                <p className={styles.paperAuthors}>{publication.authors}</p>
                <p className={styles.paperVenue}>{publication.venue}</p>
                <p className={styles.paperVenue}>
                  DOI{' '}
                  <Link href={`https://doi.org/${publication.doi}`}>
                    {publication.doi}
                  </Link>
                </p>
                <p className={styles.paperVenue}>
                  ORCID{' '}
                  <Link href={publication.orcid}>
                    {publication.orcid.replace('https://orcid.org/', '')}
                  </Link>
                </p>
                <p className={styles.paperContribution}>{publication.contribution}</p>
              </div>
            </article>
          </ProjectSectionContent>
        </ProjectSection>

        {/* Skills: grouped chips, no invented proficiency scores */}
        <ProjectSection padding="none" className={styles.section}>
          <ProjectSectionContent>
            <div className={styles.stack}>
              <ProjectSectionHeading>Skills</ProjectSectionHeading>
              <div className={styles.stackGrid}>
                {skillLoops.map((group, index) => (
                  <section
                    className={styles.stackGroup}
                    data-reveal="stack"
                    data-span="full"
                    key={group.id}
                  >
                    <h3 className={styles.stackName}>{group.name}</h3>
                    <LogoLoop
                      className={styles.skillLoop}
                      logos={group.logos}
                      direction={index % 2 ? 'right' : 'left'}
                      speed={40}
                      hoverSpeed={12}
                      logoHeight={22}
                      gap={40}
                      labels="inline"
                      ariaLabel={`${group.name} skills`}
                    />
                  </section>
                ))}
              </div>
            </div>
          </ProjectSectionContent>
        </ProjectSection>

        {/* Education and certifications: paired ledgers at different weights */}
        <ProjectSection padding="none" className={styles.section}>
          <ProjectSectionContent>
            <div className={styles.ledgerPair}>
              <section className={styles.ledger}>
                <ProjectSectionHeading>Education</ProjectSectionHeading>
                <ul className={styles.ledgerList}>
                  {education.map(item => (
                    <li
                      className={styles.ledgerRow}
                      data-reveal="row"
                      data-hover="row"
                      key={item.id}
                    >
                      <div className={styles.ledgerMain}>
                        <p className={styles.ledgerPeriod}>{item.period}</p>
                        <h3 className={styles.ledgerTitle}>{item.qualification}</h3>
                        <p className={styles.ledgerSub}>{item.institution}</p>
                      </div>
                      <p className={styles.ledgerGrade}>
                        <span className={styles.ledgerGradeValue} data-hover-grade>
                          {item.grade}
                        </span>
                        <span className={styles.ledgerGradeLabel}>{item.gradeLabel}</span>
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
              <section className={styles.ledger}>
                <ProjectSectionHeading>Certifications</ProjectSectionHeading>
                <ul className={styles.ledgerList}>
                  {certifications.map(item => (
                    <li
                      className={styles.ledgerRow}
                      data-reveal="row"
                      data-hover="row"
                      key={item.id}
                    >
                      <div className={styles.ledgerMain}>
                        <p className={styles.ledgerPeriod}>{item.year}</p>
                        <h3 className={styles.ledgerTitle}>{item.name}</h3>
                        <p className={styles.ledgerSub}>{item.issuer}</p>
                        {!!item.programme && (
                          <p className={styles.ledgerNote}>{item.programme}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </ProjectSectionContent>
        </ProjectSection>

        {/* Affiliation: single highlighted row */}
        <ProjectSection padding="none" className={styles.section}>
          <ProjectSectionContent>
            <div className={styles.affiliation}>
              <ProjectSectionHeading className={styles.affiliationHeading}>
                Professional affiliation
              </ProjectSectionHeading>
              <div className={styles.affiliationRow} data-hover="row">
                <p className={styles.affiliationPeriod}>{affiliation.period}</p>
                <div>
                  <h3 className={styles.affiliationRole}>{affiliation.role}</h3>
                  <p className={styles.affiliationOrg}>{affiliation.org}</p>
                </div>
              </div>
            </div>
          </ProjectSectionContent>
        </ProjectSection>

        <ProjectSection padding="none" className={styles.section}>
          <ProjectSectionContent>
            <div className={styles.outro}>
              <div className={styles.magnet} ref={magnetRef}>
                <Button
                  secondary
                  iconHoverShift
                  icon="chevronRight"
                  href={cvUrl}
                  download={cvFileName}
                >
                  Download CV
                </Button>
              </div>
            </div>
          </ProjectSectionContent>
        </ProjectSection>
      </ProjectContainer>
      <Footer />
    </Fragment>
  );
}
