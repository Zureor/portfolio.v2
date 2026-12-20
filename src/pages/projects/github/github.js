import primarkDashboard from 'assets/projects/primark-dashboard-1280.webp';
import primarkDashboardLarge from 'assets/projects/primark-dashboard-2000.webp';
import primarkDashboardPlaceholder from 'assets/projects/primark-dashboard-placeholder.jpg';
import primarkKpi from 'assets/projects/primark-kpi-1280.webp';
import primarkKpiLarge from 'assets/projects/primark-kpi-2000.webp';
import primarkKpiPlaceholder from 'assets/projects/primark-kpi-placeholder.jpg';
import matalanSupply from 'assets/projects/matalan-supply-1280.webp';
import matalanSupplyLarge from 'assets/projects/matalan-supply-2000.webp';
import matalanSupplyPlaceholder from 'assets/projects/matalan-supply-placeholder.jpg';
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
import duskshiftIconPlaceholder from 'assets/duskshift/icon-placeholder.jpg';
import duskshiftIcon from 'assets/duskshift/icon.webp';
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
  'Tools I built for PAC-D’s clients Primark and Matalan, plus earlier work from university and freelance: an events platform, a storefront, a library system and a grades dashboard.';
//const roles = ['User Research', 'Interface Design', 'Backend Development'];

export const github = () => {
  return (
    <Fragment>
      <Meta
        title="Other Projects"
        description="Tools I built for PAC-D’s clients, DuskShift (a Rust theme switcher for Windows), and university and freelance work: an events platform, a store and more."
      />
      <ProjectContainer>
        <HyperspeedBackground />
        <ProjectHeader title="Other Projects" description={description} />
        <ProjectSection padding="top">
          <ProjectSectionContent>
            <ProjectTextRow>
              <ProjectSectionHeading>
                Primark Compliance Report Generator
              </ProjectSectionHeading>
              <ProjectSectionText>
                Every month PAC-D reports on packaging compliance for Primark&#8217;s
                suppliers: around 150 of them, across Bangladesh, China, Turkey, Morocco,
                India, Pakistan, Sri Lanka, Vietnam and more. I first built the reports in
                Excel, then moved them to Power BI, where automating them was a struggle,
                then to Python scripts.
              </ProjectSectionText>
              <ProjectSectionText>
                The version the team uses now is a web dashboard. They load the
                month&#8217;s transactions, check compliance by country, supplier and
                factory, and generate each supplier&#8217;s PDF report, a summary workbook
                and a KPI report. The app then emails every supplier their own report, so
                nobody sends 150 emails by hand. PAC-D internal software.
              </ProjectSectionText>
            </ProjectTextRow>
            <Image
              srcSet={[primarkDashboard, primarkDashboardLarge]}
              placeholder={primarkDashboardPlaceholder}
              alt="Primark compliance dashboard: average compliance, supplier and factory counts, compliance by country for the month and by month, and lines by origin country."
              sizes={`(max-width: ${media.mobile}px) 500px, (max-width: ${media.tablet}px) 800px, 1000px`}
            />
            <Image
              srcSet={[primarkKpi, primarkKpiLarge]}
              placeholder={primarkKpiPlaceholder}
              alt="KPI dashboard in dark mode: reflected lines, suppliers and factories against the previous month, and monthly trends for the Bangladesh and China regions."
              sizes={`(max-width: ${media.mobile}px) 500px, (max-width: ${media.tablet}px) 800px, 1000px`}
            />
          </ProjectSectionContent>
        </ProjectSection>
        <ProjectSection light>
          <ProjectSectionContent>
            <ProjectTextRow>
              <ProjectSectionHeading>Matalan Carton Supply Report</ProjectSectionHeading>
              <ProjectSectionText>
                The monthly report on cartons that Matalan&#8217;s packaging suppliers
                ship. The first version replaced a macro-driven Excel workbook with a
                small app: import the shipment trackers, catch suspicious dates before
                they land, and build the summary, tracker and discrepancy reports as Excel
                and PDF.
              </ProjectSectionText>
              <ProjectSectionText>
                The second version is a shared web app. It adds a live dashboard, rebate
                rates that change by date, a check of the trackers against Matalan&#8217;s
                own order records, and a comparison of the cartons each supplier was
                allocated with what they collected. PAC-D internal software.
              </ProjectSectionText>
            </ProjectTextRow>
            <Image
              srcSet={[matalanSupply, matalanSupplyLarge]}
              placeholder={matalanSupplyPlaceholder}
              alt="Matalan Carton Supply Report dashboard: total, standard and custom cartons for the fiscal year, and quarterly carton sales by packaging supplier. Supplier names are blurred."
              sizes={`(max-width: ${media.mobile}px) 500px, (max-width: ${media.tablet}px) 800px, 1000px`}
            />
          </ProjectSectionContent>
        </ProjectSection>
        <ProjectSection>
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
          <ProjectSectionColumns centered className={styles.columns}>
            <div className={styles.sidebarImagesText}>
              <ProjectSectionHeading>DuskShift</ProjectSectionHeading>
              <ProjectSectionText>
                Switching Windows between light and dark took three tools: one for the
                theme, one for the wallpaper, and Rainmeter by hand. I wanted one, light
                enough to run next to Docker and my code editors, so I built it.
              </ProjectSectionText>
              <ProjectSectionText>
                It switches at sunset, on a schedule or with one click, idles at about 0.6
                MB of RAM, works offline and never needs admin rights. Written in Rust.
              </ProjectSectionText>
              <ProjectSectionText>
                <Button
                  secondary
                  iconHoverShift
                  icon="chevronRight"
                  href="/projects/duskshift"
                >
                  View project
                </Button>
              </ProjectSectionText>
            </div>
            <Image
              srcSet={[duskshiftIcon, duskshiftIcon]}
              placeholder={duskshiftIconPlaceholder}
              alt="DuskShift app icon: a landscape split between sunset and night, circled by two arrows."
              sizes="200px"
              className={styles.duskshiftImage}
            />
          </ProjectSectionColumns>
        </ProjectSection>
        <ProjectSection>
          <ProjectSectionContent>
            <ProjectTextRow>
              <ProjectSectionHeading>SEU CampusHub</ProjectSectionHeading>
              <ProjectSectionText>
                An events platform for Southeast University. Students find and register
                for campus events, and administrators run them.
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
        <ProjectSection light>
          <ProjectSectionContent>
            <ProjectTextRow>
              <ProjectSectionHeading>Zahoor</ProjectSectionHeading>
              <ProjectSectionText>
                An online store I designed and built for Zahoor, a Bangladeshi fashion
                boutique. The store ran through 2024. The business has since closed, and I
                keep the case study as an archive.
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
        <ProjectSection>
          <ProjectSectionColumns centered className={styles.columns}>
            <div className={styles.sidebarImages}>
              <Image
                className={styles.sidebarImage}
                srcSet={[ulms_back, ulms_back]}
                placeholder={ulms_back_placeholder}
                alt="University Library Management System Important Contacts page, listing phone numbers and emails by purpose."
                sizes={`(max-width: ${media.mobile}px) 200px, 343px`}
              />
              <Image
                className={styles.sidebarImage}
                srcSet={[ulms, ulms]}
                placeholder={ulms_placeholder}
                alt="University Library Management System sign-in page with User ID and password fields."
                sizes={`(max-width: ${media.mobile}px) 200px, 343px`}
              />
            </div>
            <div className={styles.imagesText}>
              <ProjectSectionHeading>
                University Library Management System
              </ProjectSectionHeading>
              <ProjectSectionText>
                Students reserve books and check their fines. Librarians manage the
                catalogue and reservations, admins look after accounts, and a bulk import
                pulls in many books at once from an API. I built it with PHP and MySQL
                behind an HTML and CSS front end.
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
        <ProjectSection light>
          <ProjectSectionColumns centered className={styles.columns}>
            <div className={styles.imagesText}>
              <ProjectSectionHeading>Student Dashboard</ProjectSectionHeading>
              <ProjectSectionText>
                An Excel dashboard, automated with VBA macros, that charts a
                student&#8217;s record: credits completed against credits left, how many
                of each letter grade they have, and GPA and CGPA by semester alongside
                credits taken.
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
                alt="Student Dashboard Subjects sheet in Excel: courses with credits and type, and a grade-to-point table."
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
