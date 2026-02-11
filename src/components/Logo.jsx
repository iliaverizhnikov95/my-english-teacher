import styles from "./Logo.module.css";

import { Link } from "react-router";

function Logo() {
  return (
    <Link to="/">
      <img src="/vite.svg" alt="Temporary logo" className={styles.logo} />
    </Link>
  );
}

export default Logo;
