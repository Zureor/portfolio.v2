import matalanTools from 'assets/projects/matalan-tools-1280.webp';
import matalanToolsLarge from 'assets/projects/matalan-tools-1600.webp';
import matalanToolsPlaceholder from 'assets/projects/matalan-tools-placeholder.jpg';
import campushubTexture from 'assets/campushub/homepage-dark-1280.webp';
import campushubTextureLarge from 'assets/campushub/homepage-dark-2048.webp';
import campushubTexturePlaceholder from 'assets/campushub/homepage-dark-placeholder.jpg';
import sliceTextureLarge from 'assets/slice-app-2048.webp';
import sliceTexturePlaceholder from 'assets/slice-app-placeholder.jpg';
import sliceTexture from 'assets/slice-app-1280.webp';
import ulms_back from 'assets/projects/ULMS_Back.webp';
import ulms_back_placeholder from 'assets/projects/ULMS_Back-placeholder.jpg';
import ulms from 'assets/projects/ULMS.webp';
import ulms_placeholder from 'assets/projects/ULMS-placeholder.jpg';
import student_dashboard from 'assets/projects/excel_dashboard.webp';
import student_dashboard_placeholder from 'assets/projects/excel_dashboard-placeholder.jpg';
import student_dashboard_back from 'assets/projects/excel_dashboard_back.webp';
import student_dashboard_back_placeholder from 'assets/projects/excel_dashboard_back-placeholder.jpg';
import { Footer } from 'components/Footer';
import { Image } from 'components/Image';
import { Meta } from 'components/Meta';

import { Button } from 'components/Button';
import {
  ProjectContainer,
  ProjectHeader,
  ProjectSection,
  ProjectSectionColumns,
  ProjectSectionContent,
  ProjectSectionHeading,
  ProjectSectionText,
  ProjectTextRow,
} from 'layouts/Project';
import { useTheme } from 'components/ThemeProvider';
import { useHasMounted, useWindowSize } from 'hooks';
import dynamic from 'next/dynamic';
import { Fragment } from 'react';
import { media } from 'utils/style';
import { hasWebGL } from 'utils/webgl';
import styles from './github.module.css';

const Hyperspeed = dynamic(
  () => import('components/Hyperspeed').then(mod => mod.Hyperspeed),
  { ssr: false }
);

// Light-trail road behind the header. Decorative, non-interactive (click-and-hold
// boost would fight the links on top), lighter on phones, skipped without WebGL.
const HyperspeedBackground = () => {
  const { themeId } = useTheme();
  const { width } = useWindowSize();
  const show = useHasMounted() && hasWebGL();
  if (!show) return null;
  const phone = width <= media.mobile;

  return (
    <div className={styles.hyperspeed} aria-hidden>
      <Hyperspeed
        theme={themeId}
        interactive={false}
        headColors={['#00e5ff', '#0e5ea5', '#324555']}
        poleColors={['#00e5ff']}
        density={phone ? 20 : 40}
        glow={phone ? 0 : 0.6}
        dust={phone ? 40 : 100}
      />
    </div>
  );
};

const description =
  'Tools I built for PAC-D’s clients, plus earlier work from university and freelance: an events platform, a storefront, a library system and a grades dashboard.';
//const roles = ['User Research', 'Interface Design', 'Backend Development'];

export const github = () => {
  return (
    <Fragment>
      <Meta
        title="Other Projects"
        description="Tools built for PAC-D’s clients, including the Matalan carton price calculator and label generator, plus university and freelance work: an events platform, a storefront, a library system and a grades dashboard."
      />
      <ProjectContainer>
        <HyperspeedBackground />
        <ProjectHeader title="Other Projects" description={description} />
        <ProjectSection padding="top">
          <ProjectSectionContent>
            <ProjectTextRow>
              <ProjectSectionHeading>Matalan Tools Hub</ProjectSectionHeading>
              <ProjectSectionText>
                Two web tools PAC-D runs for Matalan&#8217;s packaging suppliers in
                Bangladesh. The Carton Price Calculator works out a carton price from the
                pack type, board quality, carton type, outside dimensions and quantity.
                The Label Generator fills in each carton&#8217;s shipping label from the
                order details, previews it live, and exports a print-ready PDF in ratio or
                single-size layouts.
              </ProjectSectionText>
              <ProjectSectionText>
                <Button
                  secondary
                  iconHoverShift
                  icon="chevronRight"
                  href="https://matalan.pac-d.com/"
                >
                  Open the tools
                </Button>
              </ProjectSectionText>
            </ProjectTextRow>
            <Image
              srcSet={[matalanTools, matalanToolsLarge]}
              placeholder={matalanToolsPlaceholder}
              alt="Matalan Tools hub page, managed by PAC-D, linking to the Price Calculator and the Label Generator."
              sizes={`(max-width: ${media.mobile}px) 500px, (max-width: ${media.tablet}px) 800px, 1000px`}
            />
          </ProjectSectionContent>
        </ProjectSection>
        <ProjectSection light>
          <ProjectSectionContent>
            <ProjectTextRow>
              <ProjectSectionHeading>SEU CampusHub</ProjectSectionHeading>
              <ProjectSectionText>
                An event management platform for Southeast University students and
                administrators: discover, register for and manage campus events.
              </ProjectSectionText>
              <ProjectSectionText>
                <Button
                  secondary
                  iconHoverShift
                  icon="chevronRight"
                  href="/projects/campushub"
                >
                  View project
                </Button>
              </ProjectSectionText>
            </ProjectTextRow>
            <Image
              srcSet={[campushubTexture, campushubTextureLarge]}
              placeholder={campushubTexturePlaceholder}
              alt="SEU CampusHub homepage."
              sizes={`(max-width: ${media.mobile}px) 500px, (max-width: ${media.tablet}px) 800px, 1000px`}
            />
          </ProjectSectionContent>
        </ProjectSection>
        <ProjectSection>
          <ProjectSectionContent>
            <ProjectTextRow>
              <ProjectSectionHeading>Zahoor</ProjectSectionHeading>
              <ProjectSectionText>
                An online store I designed and built for Zahoor, a Bangladeshi fashion
                boutique. It ran through 2024; the business has since closed, and the
                case study stays as an archive of the work.
              </ProjectSectionText>
              <ProjectSectionText>
                <Button
                  secondary
                  iconHoverShift
                  icon="chevronRight"
                  href="/projects/zahoor"
                >
                  View project
                </Button>
              </ProjectSectionText>
            </ProjectTextRow>
            <Image
              srcSet={[sliceTexture, sliceTextureLarge]}
              placeholder={sliceTexturePlaceholder}
              alt="Zahoor homepage."
              sizes={`(max-width: ${media.mobile}px) 500px, (max-width: ${media.tablet}px) 800px, 1000px`}
            />
          </ProjectSectionContent>
        </ProjectSection>
        <ProjectSection light>
          <ProjectSectionColumns centered className={styles.columns}>
            <div className={styles.sidebarImages}>
              <Image
                className={styles.sidebarImage}
                srcSet={[ulms_back, ulms_back]}
                placeholder={ulms_back_placeholder}
                alt="University Library Management System, back view."
                sizes={`(max-width: ${media.mobile}px) 200px, 343px`}
              />
              <Image
                className={styles.sidebarImage}
                srcSet={[ulms, ulms]}
                placeholder={ulms_placeholder}
                alt="University Library Management System interface."
                sizes={`(max-width: ${media.mobile}px) 200px, 343px`}
              />
            </div>
            <div className={styles.imagesText}>
              <ProjectSectionHeading>
                University Library Management System
              </ProjectSectionHeading>
              <ProjectSectionText>
                This University Library Management System is a handy web app that makes
                library life easier for everyone. Students can quickly reserve the books
                they need and keep track of any fines they might have. Librarians get a
                simple way to manage books and handle reservations, while admins take care
                of user accounts. There’s even a feature to add lots of books at once
                using an API. It’s built with PHP and MySQL, with a clean HTML/CSS
                frontend—basically, everything you need to keep the library running
                smoothly!
              </ProjectSectionText>
              <ProjectSectionText>
                <Button
                  secondary
                  iconHoverShift
                  icon="chevronRight"
                  href="https://github.com/Zureor/ULMS"
                >
                  View Source Code
                </Button>
              </ProjectSectionText>
            </div>
          </ProjectSectionColumns>
        </ProjectSection>
        <ProjectSection>
          <ProjectSectionColumns centered className={styles.columns}>
            <div className={styles.imagesText}>
              <ProjectSectionHeading>Student Dashboard</ProjectSectionHeading>
              <ProjectSectionText>
                This interactive student dashboard is developed using Excel Macros (VBA)
                and provides a clear overview of academic performance. It includes a
                visual representation of credit completion progress, a grade distribution
                chart showing the count of each letter grade, and a combined graph
                displaying semester-wise GPA, CGPA trends, and credit summary. The
                dashboard offers a clean and efficient way for students to track their
                academic journey and make informed decisions.
              </ProjectSectionText>
              <ProjectSectionText>
                <Button
                  secondary
                  iconHoverShift
                  icon="chevronRight"
                  href="https://github.com/Zureor/Student_dashboard"
                >
                  View Source Code
                </Button>
              </ProjectSectionText>
            </div>
            <div className={styles.sidebarImages}>
              <Image
                className={styles.sidebarImage}
                srcSet={[student_dashboard_back, student_dashboard_back]}
                placeholder={student_dashboard_back_placeholder}
                alt="Student Dashboard in Excel, data sheet view."
                sizes={`(max-width: ${media.mobile}px) 200px, 343px`}
              />
              <Image
                className={styles.sidebarImage}
                srcSet={[student_dashboard, student_dashboard]}
                placeholder={student_dashboard_placeholder}
                alt="Student Dashboard in Excel, overview."
                sizes={`(max-width: ${media.mobile}px) 200px, 343px`}
              />
            </div>
          </ProjectSectionColumns>
        </ProjectSection>

      </ProjectContainer>
      <Footer />
    </Fragment>
  );
};
