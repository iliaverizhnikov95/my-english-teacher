import styles from "./Button.module.css";

function Button({ children, onClick, type, userClassName = "", ...props }) {
  return (
    <button
      onClick={onClick}
      className={`${styles.btn} ${styles[type]} ${userClassName}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
