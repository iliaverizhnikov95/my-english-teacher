import styles from "./Practice.module.css";

import AppNav from "../components/AppNav";
import PageNav from "../components/PageNav";
import PracticeItem from "../components/PracticeItem";

function Practice() {
  return (
    <div className={styles.practice}>
      <PageNav />
      <AppNav />
      <div className={styles.row}>
        <PracticeItem link="/lesson" count="10">
          Difficult words
        </PracticeItem>
        <PracticeItem link="/lesson" count="10">
          Ready to practice
        </PracticeItem>
      </div>
    </div>
  );
}

export default Practice;
