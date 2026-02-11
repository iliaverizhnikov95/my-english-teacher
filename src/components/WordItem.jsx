import { useState } from "react";
import { useLesson } from "../contexts/LessonProvider";
import styles from "./WordItem.module.css";

function WordItem({
  word,
  unlearnSign = false,
  plusSign = false,
  deleteSign = false,
  onClick,
}) {
  const { deleteWord, markAsDifficult } = useLesson();
  const [popUpIsVisible, setPopUpIsVisible] = useState(false);

  function handlePopUp() {
    setPopUpIsVisible(!popUpIsVisible);
  }

  function handleMarkAsDifficult() {
    markAsDifficult(word.id, !word.difficultFlag);
  }

  function handleDeleteWord() {
    deleteWord(word.id);
  }

  return (
    <div
      className={`${styles.wordItem} ${
        word.dateOfLearning === null && unlearnSign ? styles.unlearned : ""
      }`}
    >
      <h3 className={styles.firstPart}>{word.word}</h3>
      <div className={styles.secondPart}>
        <h3>{word.translation}</h3>
        {plusSign && !deleteSign ? (
          <button
            className={`${styles.addBtn} ${styles.tooltipBtn}`}
            onClick={handleMarkAsDifficult}
            data-tooltip={
              word.difficultFlag ? "Remove from difficult" : "Add to difficult"
            }
          >
            {word.difficultFlag ? "➖" : "➕"}
          </button>
        ) : (
          ""
        )}
        {plusSign || deleteSign ? (
          ""
        ) : (
          <button className={`${styles.addBtn}`} onClick={handlePopUp}>
            •••{" "}
          </button>
        )}

        {deleteSign && !plusSign ? (
          <button className={`${styles.addBtn}`} onClick={onClick}>
            ✖️
          </button>
        ) : (
          ""
        )}

        {popUpIsVisible && plusSign === false ? (
          <div className={styles.buttonPopup}>
            <button
              className={`${styles.addBtn} ${styles.tooltipBtn}`}
              onClick={handleDeleteWord}
              data-tooltip={"Delete from list"}
            >
              ✖️
            </button>
            <button
              className={`${styles.addBtn} ${styles.tooltipBtn}`}
              onClick={handleMarkAsDifficult}
              data-tooltip={
                word.difficultFlag
                  ? "Remove from difficult"
                  : "Add to difficult"
              }
            >
              {word.difficultFlag ? "➖" : "➕"}
            </button>
          </div>
        ) : (
          ""
        )}
      </div>
    </div>
  );
}

export default WordItem;
