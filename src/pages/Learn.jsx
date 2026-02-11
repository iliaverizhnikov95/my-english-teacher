import styles from "./Learn.module.css";

import AppNav from "../components/AppNav";
import PageNav from "../components/PageNav";
import Button from "../components/Button";
import { useNavigate } from "react-router";
import { useLesson } from "../contexts/LessonProvider";
import Spinner from "../components/Spinner";
import { useState } from "react";
import LearnComponent from "../components/LearnComponent";
import ReviewComponent from "../components/ReviewComponent";
import AddTestingList from "../components/AddTestingList";
import Footer from "../components/Footer";

function Learn() {
  const { isLoading } = useLesson();
  const navigate = useNavigate();

  const [navFlag, setNavFlag] = useState(false);

  if (isLoading) {
    return <Spinner />;
  }

  function onHandleList() {
    navigate("/wordslist");
  }

  return (
    <div className={styles.learn}>
      <PageNav />
      <AppNav
        navFlag={navFlag}
        setNavFlag={setNavFlag}
        labels={{ left: "Learn", right: "Rewiew" }}
      />
      <div>
        <Button type="positioned" onClick={onHandleList}>
          List of <br /> words
        </Button>
        {!navFlag ? <LearnComponent /> : <ReviewComponent />}
      </div>
      <div className={styles.testingList}>
        <AddTestingList />
      </div>
      <Footer />
    </div>
  );
}

export default Learn;
