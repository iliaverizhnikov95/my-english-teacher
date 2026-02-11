import styles from "./AppNav.module.css";

function AppNav({ navFlag, setNavFlag, labels }) {
  return (
    <div className={styles.nav}>
      <ul>
        <li>
          <button
            onClick={() => setNavFlag(false)}
            className={!navFlag ? styles.active : ""}
          >
            {labels.left}
          </button>
        </li>
        <li>
          <button
            onClick={() => setNavFlag(true)}
            className={navFlag ? styles.active : ""}
          >
            {labels.right}
          </button>
        </li>
      </ul>
    </div>
  );
}

export default AppNav;
