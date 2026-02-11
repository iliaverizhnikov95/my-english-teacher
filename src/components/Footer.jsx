import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div>
        <p className={styles.footerText}>
          Copyright &copy; 2026 by&nbsp;
          <a
            className={styles.link}
            target="_blank"
            href="https://www.linkedin.com/in/iliaverizhnikov95/"
          >
            Ilia Verizhnikov
          </a>
          . All rights reserved.
        </p>
      </div>
      <div>
        <a
          className={styles.link}
          target="_blank"
          href="https://github.com/iliaverizhnikov95/my-english-teacher"
        >
          🌿 v1.0
        </a>
      </div>
    </footer>
  );
}

export default Footer;
