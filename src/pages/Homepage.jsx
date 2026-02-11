import styles from './Homepage.module.css'

import AppNav from "../components/AppNav";
import PageNav from '../components/PageNav';

function Homepage() {
  return (
    <main className={styles.homepage}>
      <PageNav />
      <AppNav />
      <section>
        <h1>Start learning new words or repete words you already learned</h1>
      </section>
    </main>
  );
}

export default Homepage;
