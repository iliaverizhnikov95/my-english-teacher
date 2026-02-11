import { useState } from "react";
import WordItem from "../components/WordItem";
import { useLesson } from "../contexts/LessonProvider";
import styles from "./WordsListPage.module.css";
import Button from "../components/Button";
import Spinner from "../components/Spinner";
import NewWordsPopup from "../components/NewWordsPopup";
import PageNav from "../components/PageNav";
import Footer from "../components/Footer";

function WordsListPage() {
  const { words, isLoading } = useLesson();
  const [newWordsPopup, setNewWordsPopup] = useState(false);

  if (isLoading) {
    return <Spinner />;
  }

  function handleNewWordsPopup() {
    setNewWordsPopup(!newWordsPopup);
  }
  console.log(newWordsPopup);
  return (
    <div className={styles.mainContainer}>
      <PageNav />
      <div className={styles.containersSection}>
        <div className={styles.listContainer}>
          <p>List of words</p>
          <ul>
            {words.map((word) => (
              <WordItem word={word} unlearnSign={true} key={word.id} />
            ))}
          </ul>
        </div>
        <div className={styles.listContainer}>
          <p>List of difficult words</p>
          <ul>
            {words.map((word) =>
              word.difficultFlag ? (
                <WordItem
                  word={word}
                  unlearnSign={true}
                  plusSign={true}
                  key={word.id}
                />
              ) : (
                ""
              ),
            )}
          </ul>
        </div>
      </div>

      <Button onClick={handleNewWordsPopup}>Add new words</Button>

      {newWordsPopup ? (
        <NewWordsPopup handleNewWordsPopup={handleNewWordsPopup} />
      ) : (
        ""
      )}
      <Footer />
    </div>
  );
}

export default WordsListPage;
