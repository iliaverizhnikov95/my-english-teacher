import styles from "./ReviewPage.module.css";
import { Link } from "react-router";

function ReviewPage() {
  return (
    <div className={styles.container}>
      <p>The page is under construction.</p>
      <Link className="cta" to="/">
        ⬅️ Back
      </Link>
    </div>
  );
}

export default ReviewPage;
