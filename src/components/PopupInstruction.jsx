import Button from "./Button";
import styles from "./PopupInstruction.module.css";

function PopupInstruction({ onClick }) {
  return (
    <div className={styles.instruction}>
      <p>
        The list of words you want to add must look like this example: <br />
        <br />
        English Russian obtain получать ??? Russian English ответственность
        responsibility ???
        <br />
        <br />
        In general, this is a “Tab-Separated Values” format, or “.tsv”. You can
        create it in Google Sheets with 5 columns:
        <br />
        <br /> English | Russian | obtain | получать | ???
        <br />
        <br /> You can also export your Google Translate lists to Google Sheets,{" "}
        <br />
        add a 5th column called “???”, and then just copy and paste
        <br /> all the words you need.
      </p>
      <div>
        <Button onClick={onClick}>Got It!</Button>
      </div>
    </div>
  );
}

export default PopupInstruction;
