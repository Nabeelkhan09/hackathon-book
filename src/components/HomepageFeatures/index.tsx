import type {ReactNode} from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Learn Fundamentals',
    description: (
      <>
        Master the foundational concepts of Physical AI and Humanoid Robotics,
        from basic principles to advanced implementations.
      </>
    ),
  },
  {
    title: 'Hands-On Practice',
    description: (
      <>
        Engage with practical exercises and real-world examples to solidify
        your understanding of complex robotics concepts.
      </>
    ),
  },
  {
    title: 'Cutting Edge Topics',
    description: (
      <>
        Explore the latest advances in humanoid robotics research and development
        with up-to-date content and analysis.
      </>
    ),
  },
];

function Feature({title, description}: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <div className={styles.featureIcon}>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" className={styles.featureIconSvg}>
            <circle cx="50" cy="50" r="45" fill="#4c78a8" />
            <text x="50%" y="50%" textAnchor="middle" dy=".3em" fontSize="40" fill="white">{title.charAt(0)}</text>
          </svg>
        </div>
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
