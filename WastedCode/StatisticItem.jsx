import { useLesson } from "../src/contexts/LessonProvider";
import styles from "./StatisticItem.module.css";

function StatisticItem() {
  const { learntToday, totalLearnt, unlearntWords } = useLesson();

  return (
    <div className={styles.item}>
      <p>learnt today</p>
      <p>{learntToday}</p>
      <p>total learnt</p>
      <p>{totalLearnt}</p>
      <p>words left</p>
      <p>{unlearntWords}</p>
    </div>
  );
}

export default StatisticItem;
