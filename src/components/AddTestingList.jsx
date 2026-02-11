import { useLesson } from "../contexts/LessonProvider";
import styles from "./AddTestingList.module.css";
import Button from "./Button";

function AddTestingList() {
  const { createWords } = useLesson();

  const testList = [
    {
      word: "lizard",
      translation: "ящерица",
    },
    {
      word: "home",
      translation: "дом",
    },
    {
      word: "car",
      translation: "машина",
    },
    {
      word: "snake",
      translation: "змея",
    },
  ];
  
  function handleAddTesrionList() {
    createWords(testList);
  }

  return (
    <div>
      <div className={styles.instruction}>
        <p>
          Begin your English Teacher experience by adding a short test list of
          words.
          <br />
          Enjoy!
        </p>
        <div>
          <Button onClick={handleAddTesrionList}>Add list!</Button>
        </div>
      </div>
    </div>
  );
}

export default AddTestingList;
