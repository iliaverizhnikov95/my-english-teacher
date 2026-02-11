import styles from "./ProgressBar.module.css";

function ProgressBar({ value, total }) {
  const percent = (value / total) * 100;

  return (
    <div className={styles.progressWrapper}>
      <div className={styles.progressBar} style={{ width: `${percent}%` }} />
    </div>
  );
}

export default ProgressBar;
