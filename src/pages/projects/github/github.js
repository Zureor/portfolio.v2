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
import expense_dashboard from 'assets/projects/expense.webp';
import expense_dashboard_placeholder from 'assets/projects/expense-placeholder.jpg';
import portfolio from 'assets/projects/portfolio.webp';
import portfolio_placeholder from 'assets/projects/portfolio-placeholder.jpg';
import perfume_dashboard_bg from 'assets/projects/perfume_dash_bg.webp';
import perfume_dashboard_bg_placeholder from 'assets/projects/perfume_dash_bg-placeholder.jpg';
import perfume_dashboard from 'assets/projects/perfume_dash.webp';
import perfume_dashboard_placeholder from 'assets/projects/perfume_dash-placeholder.jpg';
import { Footer } from 'components/Footer';
import { Image } from 'components/Image';
import { Meta } from 'components/Meta';
import { Depth } from 'components/Motion';

import { Button } from 'components/Button';
import {
  ProjectContainer,
  ProjectHeader,
  ProjectImage,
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
  'Smaller and earlier projects I’ve worked on over the years: university platforms, a storefront, assignments and things built for fun. Each one taught me a tool or an idea I still use.';
//const roles = ['User Research', 'Interface Design', 'Backend Development'];

export const github = () => {
  return (
    <Fragment>
      <Meta
        title="Other Projects"
        description="Smaller projects from university and personal work: a library management system, student and sales dashboards, an expense tracker, an inventory app and more."
      />
      <ProjectContainer className={styles.github}>
        <HyperspeedBackground />
        <ProjectHeader title="Other Projects" description={description} />
        <ProjectSection padding="top">
          <ProjectSectionContent>
            <Depth className={styles.featured} perspective={1100} travel={18}>
              <p className={styles.featuredLabel} data-depth="20">
                Currently building
              </p>
              <h2 className={styles.featuredTitle} data-depth="60">
                liminal
              </h2>
              <p className={styles.featuredCopy} data-depth="30">
                Calibrating LLM judges against human labels with Item Response Theory, so
                a judge&#8217;s severity and length bias can be separated from the quality
                it was supposed to be measuring.
              </p>
              <div data-depth="10">
                <Button
                  secondary
                  iconHoverShift
                  icon="chevronRight"
                  href="/projects/liminal"
                >
                  Read the write-up
                </Button>
              </div>
            </Depth>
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
                A Bangladeshi e-commerce site, curating a wide selection of products for
                customers nationwide.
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

        <ProjectSection light>
          <ProjectSectionContent>
            <ProjectTextRow>
              <ProjectSectionHeading>Portfolio Website</ProjectSectionHeading>
              <ProjectSectionText>
                This is a simple portfolio website I built to showcase web development
                skills. It features a clean, responsive design that works well across all
                devices—desktops, tablets, and phones. The site includes smooth scrolling,
                hover effects, and well-organized sections to present skills, experience,
                and project highlights clearly. It was built using HTML5, CSS3, and
                JavaScript, and served as a personal branding site during its time.
              </ProjectSectionText>
              <ProjectSectionText>
                <Button
                  secondary
                  iconHoverShift
                  icon="chevronRight"
                  href="https://github.com/Zureor/portfolio"
                >
                  View Source Code
                </Button>
                <Button
                  secondary
                  iconHoverShift
                  icon="chevronRight"
                  href="https://zureor.github.io/portfolio/"
                >
                  View Live Site
                </Button>
              </ProjectSectionText>
            </ProjectTextRow>
            <Image
              srcSet={[portfolio, portfolio]}
              placeholder={portfolio_placeholder}
              alt="Interface of a category."
              sizes={`(max-width: ${media.mobile}px) 500px, (max-width: ${media.tablet}px) 800px, 1000px`}
            />
          </ProjectSectionContent>
        </ProjectSection>
        <ProjectSection>
          <ProjectSectionColumns centered className={styles.columns}>
            <div className={styles.sidebarImages}>
              <Image
                className={styles.sidebarImage}
                srcSet={[perfume_dashboard_bg, perfume_dashboard_bg]}
                placeholder={perfume_dashboard_bg_placeholder}
                alt="Perfume Sales Dashboard, background data view."
                sizes={`(max-width: ${media.mobile}px) 200px, 343px`}
              />
              <Image
                className={styles.sidebarImage}
                srcSet={[perfume_dashboard, perfume_dashboard]}
                placeholder={perfume_dashboard_placeholder}
                alt="Perfume Sales Dashboard overview."
                sizes={`(max-width: ${media.mobile}px) 200px, 343px`}
              />
            </div>
            <div className={styles.imagesText}>
              <ProjectSectionHeading>Perfume Sales Dashboard</ProjectSectionHeading>
              <ProjectSectionText>
                An interactive Power BI dashboard that explores perfume sales by product,
                brand, and season. It highlights revenue trends, seasonal patterns, and
                lets you filter the data for deeper insights. The project also includes
                data cleaning steps like splitting multi-season entries, and features a
                clean, polished layout for better storytelling.
              </ProjectSectionText>
              <ProjectSectionText>
                <Button
                  secondary
                  iconHoverShift
                  icon="chevronRight"
                  href="https://github.com/Zureor/PerfumeSalesDashboard"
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
              <ProjectSectionHeading>Monty Expense Tracker</ProjectSectionHeading>
              <ProjectSectionText>
                A simple finance tracker built with Java, Spring Web, and MySQL. It lets
                you log income and expenses, organize them by category, and view your full
                transaction history.
              </ProjectSectionText>
              <ProjectSectionText>
                <Button
                  secondary
                  iconHoverShift
                  icon="chevronRight"
                  href="https://github.com/Zureor/Monty-Expense-Tracker"
                >
                  View Source Code
                </Button>
              </ProjectSectionText>
            </div>
            <div className={styles.sidebarImages}>
              <Image
                className={styles.sidebarImage}
                srcSet={[expense_dashboard, expense_dashboard]}
                placeholder={expense_dashboard_placeholder}
                alt="Monty Expense Tracker dashboard."
                sizes={`(max-width: ${media.mobile}px) 200px, 343px`}
              />
            </div>
          </ProjectSectionColumns>
        </ProjectSection>
        <ProjectSection>
          <ProjectSectionContent>
            <ProjectTextRow width="m">
              <ProjectSectionHeading>InvenTrack</ProjectSectionHeading>
              <ProjectSectionText>
                A full-stack inventory system for small and mid-sized businesses: product
                catalogue with SKUs and reorder levels, suppliers, purchase orders, and a
                dashboard that values the whole inventory and flags what is running low.
              </ProjectSectionText>
              <ProjectSectionText>
                The part worth naming is the stock ledger. Every movement in, out or as a
                correction writes through to the product&#8217;s on-hand count in the same
                operation that records it, so the audit trail and the quantity can never
                disagree with each other. Stock is clamped at zero rather than allowed to
                go negative.
              </ProjectSectionText>
              <ProjectSectionText>
                Django 5 and Django REST Framework on the back end with JWT auth against
                PostgreSQL, React 18 and Vite on the front, and an Axios interceptor that
                refreshes an expired token and retries the original request rather than
                bouncing the user to the login screen.
              </ProjectSectionText>
              <ProjectSectionText>
                <Button
                  secondary
                  iconHoverShift
                  icon="chevronRight"
                  href="https://github.com/Zureor/InvenTrack"
                >
                  View Source Code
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
