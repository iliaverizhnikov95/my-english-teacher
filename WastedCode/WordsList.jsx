import { useLesson } from "../src/contexts/LessonProvider";
import WordItem from "../src/components/WordItem";
import styles from "./WordsList.module.css";

function WordsList({ listOfWWords, unlearnSign = false, onClick, children }) {
  console.log(unlearnSign);
  return (
    <div className={styles.list}>
      <p>{children}</p>
      <ul>
        {listOfWWords.map((word) => (
          <WordItem
            word={word}
            unlearnSign={unlearnSign}
            onClick={onClick}
            key={word.word}
          />
        ))}
      </ul>
    </div>
  );
}

export default WordsList;
