import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>I am Bern Ricel B. Musngi, I like reading webnovels, I listen to Lana Del Rey, and I want to be a pilot.</p>
        <p>
          In 5 years time, I see myself as homeless because AI will replace me.
        </p>
      </section>
    </Layout>
  );
}