import styles from './LearnComponent.module.css'
import { Link } from "react-router";
import { useLesson } from "../contexts/LessonProvider";

function LearnComponent() {
  const { learnPortion, learntToday, totalLearnt, unlearntWords } = useLesson();

  return (
    <div className={styles.container}>
      <div>
        {learnPortion.length === 0 ? (
          <div>All words learned</div>
        ) : (
          <Link className="cta" to="/lesson">
            Learn now!
          </Link>
        )}
      </div>

      <div className={styles.item}>
        <p>Learnt today</p>
        <p>{learntToday}</p>
        <p>Total learnt</p>
        <p>{totalLearnt}</p>
        <p>Unlearnt words</p>
        <p>{unlearntWords}</p>
      </div>
    </div>
  );
}

export default LearnComponent;
