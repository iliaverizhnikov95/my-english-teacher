import { useEffect, useState } from "react";
import ProgressBar from "../components/ProgressBar";
import styles from "./LessonPage.module.css";
import Button from "../components/Button";
import ButtonAnswer from "../components/ButtonAnswer";
import ButtonBack from "../components/ButtonBack";
import { useLesson } from "../contexts/LessonProvider";
import { useTimer } from "../hooks/useTimer";
import { useNavigate } from "react-router";
import Spinner from "../components/Spinner";
import Footer from "../components/Footer";

function LessonPage() {
  const navigate = useNavigate();
  const {
    words,
    learnPortion,
    markAsLearned,
    totalWordsToLearn,
    markAsDifficult,
    isLoading,
  } = useLesson();
  const { delay } = useTimer();
  const learnCount = Math.min(learnPortion?.length ?? 0, totalWordsToLearn);

  const [isFinished, setIsFinished] = useState(false);
  const [progress, setProgress] = useState(0);
  const [progressBarCounter, setProgressBarCounter] = useState(0);
  const [answer, setAnswer] = useState("");
  const [isCorrect, setIsCorrect] = useState(null);
  const [toLearn, setToLearn] = useState(learnCount);
  const [currentWords, setCurrentWords] = useState([]);
  const [word, setWord] = useState(null);

  useEffect(() => {
    if (!isLoading && learnPortion.length === 0 && !isFinished) {
      navigate("/");
    }
  }, [isLoading, isFinished, learnPortion, navigate]);

  useEffect(() => {
    if (!learnPortion?.length) return;

    setCurrentWords(learnPortion);
    setToLearn(learnCount);
    setWord(learnPortion[0]);
  }, [learnPortion]);

  useEffect(() => {
    if (answer !== word?.word) return;

    handleCorrectAnswer();
  }, [answer]);

  useEffect(() => {
    if (progress === 0) return;

    if (progress < toLearn) {
      delay(() => {
        setWord(currentWords[progress]);
        setAnswer("");
        setIsCorrect(null);
      }, 1500);
    }

    if (progress === toLearn) {
      setIsFinished(true);

      delay(() => {
        console.log("yep");
        markAsLearned(learnPortion);
        navigate("/result");
      }, 1500);
    }
  }, [progress]);

  if (isLoading) {
    return <Spinner />;
  }

  function wordHint(userInput, correctWord) {
    // Find longest correct prefix
    let i = 0;

    while (
      i < userInput.length &&
      i < correctWord.length &&
      userInput[i].toLowerCase() === correctWord[i].toLowerCase()
    ) {
      i++;
    }

    // Keep only correct part
    const correctPart = correctWord.slice(0, i);

    // Add next letter if exists
    if (i < correctWord.length) {
      return correctPart + correctWord[i];
    }

    // Word already complete
    return correctPart;
  }

  function handleOnClickCheckButton() {
    if (answer.trim().toLowerCase() === word.word.trim().toLowerCase()) {
      handleCorrectAnswer();
    } else {
      handleWrongAnswer();
    }
  }

  function handleCorrectAnswer() {
    setIsCorrect(true);
    setProgress(progress + 1);
    setProgressBarCounter(progressBarCounter + 1);
  }

  function handleWrongAnswer() {
    setIsCorrect(false);
    setProgress(progress + 1);
    setToLearn(toLearn + 1);
    setCurrentWords([...currentWords, word]);
  }

  function handleMarkAsDifficult() {
    console.log(words[word.id - 1].difficultFlag);
    const flag = !words[word?.id - 1].difficultFlag;
    markAsDifficult(word.id, flag);
  }

  // console.log(learnPortion, currentWords, progress, toLearn, learnCount);

  return (
    <div className={styles.lesson}>
      <div className={styles.line}>
        <ButtonBack className={styles.deleteBtn}>&times;</ButtonBack>
      </div>
      <ProgressBar value={progressBarCounter} total={learnCount} />
      <div className={styles.mainContainer}>
        <div className={styles.learnableCardBlock}>
          <p>Write an answer</p>

          <h2>{word?.translation}</h2>

          <input
            className={`${styles.input} ${
              isCorrect === true
                ? styles.correct
                : isCorrect === false
                  ? styles.wrong
                  : ""
            }`}
            placeholder="Answer..."
            onChange={(e) => setAnswer(e.target.value)}
            onKeyDown={(e) =>
              e.key === "Enter" ? handleOnClickCheckButton() : null
            }
            value={answer}
          />
          <Button
            type="back"
            onClick={() => setAnswer((prev) => wordHint(prev, word.word))}
          >
            Word hint
          </Button>
        </div>
        <div className={styles.buttonBlock}>
          <ButtonAnswer
            onClick={handleOnClickCheckButton}
            type={
              isCorrect === null
                ? answer === ""
                  ? "unknown"
                  : "check"
                : isCorrect
                  ? "correct"
                  : "wrong"
            }
          >
            {isCorrect === null
              ? answer === ""
                ? "I don't know"
                : "Check the answer"
              : isCorrect
                ? "Yes, Right!"
                : "Sorry, it's wrong..."}
          </ButtonAnswer>
          <Button
            userClassName={styles.tooltipBtn}
            data-tooltip="Mark word as difficult"
            type={words[word?.id - 1]?.difficultFlag ? "primary" : "back"}
            onClick={handleMarkAsDifficult}
          >
            Add
          </Button>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default LessonPage;
