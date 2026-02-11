import styles from './ReviewComponent.module.css'
import { Link } from "react-router";
import { useLesson } from "../contexts/LessonProvider";

function ReviewComponent() {
  const { learnPortion, reviewedToday, totalLearnt, leftToReview, } = useLesson();

  return (
    <div className={styles.container}>
          <div>
            {learnPortion.length === 0 ? (
              <div>All words learned</div>
            ) : (
              <Link className="cta" to="/review">
                Repeat now!
              </Link>
            )}
          </div>
    
          <div className={styles.item}>
            <p>Reviewed today</p>
            <p>{reviewedToday}</p>
            <p>Total learnt</p>
            <p>{totalLearnt}</p>
            <p>Left to review</p>
            <p>{leftToReview}</p>
          </div>
        </div>
  );
}

export default ReviewComponent;
