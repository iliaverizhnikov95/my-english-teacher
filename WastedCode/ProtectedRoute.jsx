import { useEffect } from "react";
import { useLesson } from "../src/contexts/LessonProvider";
import { useNavigate } from "react-router";

function ProtectedRoute({ children }) {
  const { wordsToLearn } = useLesson();
  const navigate = useNavigate();

  useEffect(
    function () {
      if (wordsToLearn === 0) navigate("/");
    },
    [wordsToLearn, navigate]
  );

  return wordsToLearn ? children : null;
}

export default ProtectedRoute;
