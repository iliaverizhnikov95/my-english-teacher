import { useEffect, useState } from "react";
import { useLesson } from "../contexts/LessonProvider";
import styles from "./NewWordsPopup.module.css";
import Button from "./Button";
import WordItem from "./WordItem";
import ButtonBack from "./ButtonBack";
import { NavLink } from "react-router";
import AppNav from "./AppNav";
import PopupInstruction from "./PopupInstruction";

function NewWordsPopup({ handleNewWordsPopup }) {
  const { words, createWords } = useLesson();

  const [navFlag, setNavFlag] = useState(false);
  const [howToFlag, setHowToFlag] = useState(false);
  const [newWord, setNewWord] = useState("");
  const [newWordTranslation, setNewWordTranslation] = useState("");
  const [newListOfWords, setNewListOfWords] = useState("");
  const [listOfAddedWords, setListOfAddedWords] = useState([]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = "auto");
  }, []);

  useEffect(() => {
    function handleEsc(e) {
      if (e.key === "Escape") handleNewWordsPopup();
    }
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  function handleCreateNewWord(e) {
    e.preventDefault();

    if (!newWord || !newWordTranslation) return;

    const seen = new Set();

    // normalize DB words once
    const dbWords = new Set(words.map((w) => w.word.toLowerCase().trim()));

    const addedWords = new Set(
      listOfAddedWords.map((w) => w.word.toLowerCase().trim()),
    );

    const normalized = newWord.toLowerCase().trim();

    if (
      seen.has(normalized) ||
      dbWords.has(normalized) ||
      addedWords.has(normalized)
    )
      return;

    seen.add(normalized);

    const createdWord = {
      word: newWord,
      translation: newWordTranslation,
    };
    setListOfAddedWords([...listOfAddedWords, createdWord]);
  }

  function handleCreateNewListOfWords(e) {
    e.preventDefault();
    setListOfAddedWords([
      ...listOfAddedWords,
      ...parseWordsInput(newListOfWords),
    ]);
  }

  function parseWordsInput(input) {
    const records = input
      .split("???")
      .map((r) => r.trim())
      .filter(Boolean);

    const result = [];
    const seen = new Set();

    // normalize DB words once
    const dbWords = new Set(words.map((w) => w.word.toLowerCase().trim()));

    const addedWords = new Set(
      listOfAddedWords.map((w) => w.word.toLowerCase().trim()),
    );

    for (const record of records) {
      const parts = record.split("\t").map((p) => p.trim());
      if (parts.length < 4) continue;

      const [lang1, lang2, value1, value2] = parts;

      if (
        !(
          (lang1 === "English" && lang2 === "Russian") ||
          (lang1 === "Russian" && lang2 === "English")
        )
      )
        continue;

      if (value1.split(/\s+/).length > 2) continue;

      const word = lang1 === "English" ? value1 : value2;
      const translation = lang1 === "English" ? value2 : value1;

      const normalized = word.toLowerCase().trim();

      // 🚫 Skip duplicates
      if (
        seen.has(normalized) ||
        dbWords.has(normalized) ||
        addedWords.has(normalized)
      )
        continue;

      seen.add(normalized);

      result.push({ word, translation });
    }

    setNewListOfWords("");
    return result;
  }

  async function handleAddNewWords() {
    try {
      if (!listOfAddedWords || listOfAddedWords.length === 0) return;
      await createWords(listOfAddedWords);
      handleNewWordsPopup(false);
    } catch (err) {
      console.error(err);
    }
  }

  function handleDeleteNewWord(curWord) {
    const newList = listOfAddedWords.filter((word) => word.word !== curWord);
    setListOfAddedWords(newList);
  }

  console.log(listOfAddedWords);
  return (
    <div className={styles.overlay} onClick={handleNewWordsPopup}>
      <div className={styles.popup} onClick={(e) => e.stopPropagation()}>
        <button className={styles.addBtn} onClick={handleNewWordsPopup}>
          ✖️
        </button>

        {howToFlag ? (
          <PopupInstruction onClick={() => setHowToFlag(false)} />
        ) : (
          <>
            <AppNav
              navFlag={navFlag}
              setNavFlag={setNavFlag}
              labels={{ left: "Single word", right: "List of words" }}
            />

            {!navFlag ? (
              <form
                className={styles.form}
                onSubmit={handleCreateNewWord}
                autoComplete="off"
              >
                <input
                  id="newWord"
                  name="newWord"
                  onChange={(e) => setNewWord(e.target.value)}
                  value={newWord}
                  placeholder="New engligh word"
                />
                <input
                  id="newWordTranslation"
                  name="newWordTranslation"
                  onChange={(e) => setNewWordTranslation(e.target.value)}
                  value={newWordTranslation}
                  placeholder="New russian transcription"
                />
                <Button>Add new word</Button>
              </form>
            ) : (
              <div className={styles.form}>
                <form
                  className={styles.form}
                  onSubmit={handleCreateNewListOfWords}
                  autoComplete="off"
                >
                  <input
                    id="newWord"
                    name="newWord"
                    onChange={(e) => setNewListOfWords(e.target.value)}
                    value={newListOfWords}
                    placeholder="Paste copied list"
                  />

                  <Button>Add new list of words</Button>
                </form>
                <Button onClick={() => setHowToFlag(true)}>How To</Button>
              </div>
            )}
            <div className={styles.listContainer}>
              <p>Added words</p>
              <ul>
                {listOfAddedWords?.map((word) => (
                  <WordItem
                    word={word}
                    unlearnSign={true}
                    deleteSign={true}
                    key={word.word}
                    onClick={() => handleDeleteNewWord(word.word)}
                  />
                ))}
              </ul>
            </div>
            <Button type="primary" onClick={handleAddNewWords}>
              Add new Words!
            </Button>
          </>
        )}
      </div>
    </div>
  );
}

export default NewWordsPopup;
