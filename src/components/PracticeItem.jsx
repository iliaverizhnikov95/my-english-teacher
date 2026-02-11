import { Link } from "react-router";
import Button from "./Button";
import styles from "./PracticeItem.module.css";

function PracticeItem({ children, count, link }) {
  return (
    <div className={styles.item}>
      <div className={styles.row}>
        <p>{children}</p>
        <p>{count}</p>
      </div>
      <Link className="cta" to={link}>
        Start practice
      </Link>
    </div>
  );
}

export default PracticeItem;
