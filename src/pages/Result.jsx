import styles from "./Result.module.css";
import Logo from "../components/Logo";
import { Link, useNavigate } from "react-router";
import { useLesson } from "../contexts/LessonProvider";
import { useEffect } from "react";
import WordItem from "../components/WordItem";
import Footer from "../components/Footer";

function Result() {
  const navigate = useNavigate();
  const { words, learnPortion, learnedThisSession } = useLesson();
  
  const learnedMap = new Map(learnedThisSession.map((word) => [word.id, word]));

  useEffect(() => {
    if (learnedThisSession.length === 0) {
      navigate("/");
    }
  }, [learnedThisSession, navigate]);

  return (
    <div className={styles.result}>
      <header>
        <Logo />
        {/* <Link className={styles.back} to="/">
          &larr; Back
        </Link> */}
      </header>
      <section className={styles.mainContainer}>
        <h2>Well done!</h2>
        {learnPortion.length === 0 ? (
          <div>All words repeated</div>
        ) : (
          <Link className="cta" to="/lesson">
            Next session
          </Link>
        )}
        <Link className="cta" to="/">
          Enough!
        </Link>
        <div className={styles.listContainer}>
          <p>List of words</p>
          <ul>
            {words.map((word) =>
              learnedMap.has(word.id) ? (
                <WordItem word={word} plusSign={true} key={word.id} />
              ) : (
                ""
              ),
            )}
          </ul>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default Result;
