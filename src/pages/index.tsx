import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/module-1-foundations/chap-01-introduction-to-physical-ai">
            Start Reading - Chapter 1 ⏱️
          </Link>
          <Link
            className="button button--primary button--lg margin-left--md"
            to="/progress">
            Track Progress
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`Welcome to ${siteConfig.title}`}
      description="A comprehensive guide to Physical AI and Humanoid Robotics for beginners to intermediate learners">
      <HomepageHeader />
      <main>
        <section className={styles.features}>
          <div className="container">
            <div className="row">
              <div className="col col--10 col--offset-1">
                <div className="module-intro">
                  <h2>Physical AI & Humanoid Robotics</h2>
                  <p>This comprehensive guide takes you through the fundamentals to advanced topics in Physical AI and Humanoid Robotics. The book is structured into four modules:</p>
                  <ul>
                    <li><strong>Module 1: Foundations of Physical AI</strong> - Understanding the intersection of AI and physical systems</li>
                    <li><strong>Module 2: Humanoid Robot Design and Architecture</strong> - Learning about hardware and software architecture</li>
                    <li><strong>Module 3: Advanced Control Systems and AI</strong> - Building sophisticated control systems</li>
                    <li><strong>Module 4: Applications and Future Directions</strong> - Exploring real-world applications and future trends</li>
                  </ul>
                  <p>Each chapter includes learning objectives, practical examples, hands-on exercises, and discussion questions to reinforce your understanding.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
