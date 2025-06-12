import Heading from '@theme/Heading';
import Layout from '@theme/Layout';
import MDXContent from '@theme/MDXContent';
import clsx from 'clsx';

import HomePage from './home.mdx';
import styles from './index.module.css';

function HomepageHeader() {
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          Welcome to Rise!
        </Heading>
      </div>
    </header>
  );
}

export default function Home(): JSX.Element {
  return (
    <Layout>
      <HomepageHeader />
      <main>
        <section className={styles.features}>
          <div className="w-2/3">
            <MDXContent>
              <HomePage />
            </MDXContent>
          </div>
        </section>
      </main>
    </Layout>
  );
}
