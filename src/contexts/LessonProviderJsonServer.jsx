import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  // useState,
} from "react";
import useDate from "../hooks/useDate";

const BASE_URL = "http://localhost:9000";

const LessonContext = createContext();

const initialState = {
  words: [],
  learnPortion: [],
  learnedThisSession: [],
  // repeatPortion: [],
  // repeatedThisSession: [],
  totalWordsToLearn: 2,
  isLoading: true,
  error: "",
};

function reducer(state, action) {
  switch (action.type) {
    case "loading":
      return { ...state, isLoading: true };

    case "words/loaded":
      return {
        ...state,
        words: action.payload,
        learnPortion: action.payload
          ?.filter((word) => word.dateOfLearning === null)
          .slice(0, state.totalWordsToLearn),

        isLoading: false,
      };

    // case "wordsToRepeat/created":
    //   return {
    //     ...state,
    //     wordsToLearn: action.payload,
    //   };

    case "words/learned": {
      const learnedMap = new Map(
        action.payload.words.map((word) => [word.id, word]),
      );
      const updatedWords = state.words.map((word) =>
        learnedMap.has(word.id)
          ? { ...word, dateOfLearning: action.payload.today }
          : word,
      );
      return {
        ...state,
        words: updatedWords,
        learnPortion: updatedWords
          .filter((word) => word.dateOfLearning === null)
          .slice(0, state.totalWordsToLearn),
        learnedThisSession: action.payload.words,
        isLoading: false,
      };
    }

    case "words/created": {
      const updatedWords = [...state.words, ...action.payload];

      return {
        ...state,
        words: updatedWords,
        learnPortion: updatedWords
          .filter((word) => word.dateOfLearning === null)
          .slice(0, state.totalWordsToLearn),
        isLoading: false,
      };
    }

    case "difficult/flagged": {
      const updatedWords = state.words.map((word) =>
        word.id === action.payload.id
          ? { ...word, difficultFlag: action.payload.flag }
          : word,
      );
      return {
        ...state,
        words: updatedWords,
        isLoading: false,
      };
    }

    case "word/deleted": {
      const updatedWords = state.words.filter(
        (word) => word.id !== action.payload,
      );
      return {
        ...state,
        words: updatedWords,
        learnPortion: updatedWords
          .filter((word) => word.dateOfLearning === null)
          .slice(0, state.totalWordsToLearn),
        isLoading: false,
      };
    }

    case "rejected":
      return {
        ...state,
        error: action.payload,
      };

    default:
      throw new Error("Action unknown");
  }
}

function LessonProvider({ children }) {
  const [
    { words, learnPortion, totalWordsToLearn, learnedThisSession, isLoading },
    dispatch,
  ] = useReducer(reducer, initialState);

  const today = useDate();

  // Learn statistic
  const learntToday = words.filter(
    (word) => word.dateOfLearning === today,
  ).length;
  const totalLearnt = words.filter(
    (word) => word.dateOfLearning !== null,
  ).length;
  const unlearntWords = words.filter(
    (word) => word.dateOfLearning === null,
  ).length;
  const reviewedToday = words.filter(
    (word) => word.lastRepetition === today,
  ).length;
  const leftToReview = words.filter(
    (word) => word.lastRepetition !== today && word.dateOfLearning !== null,
  ).length;

  useEffect(function () {
    async function fetchWords() {
      try {
        dispatch({ type: "loading" });

        const res = await fetch(`${BASE_URL}/words`);
        const data = await res.json();

        dispatch({ type: "words/loaded", payload: data });
      } catch {
        dispatch({
          type: "rejected",
          payload: "There was an error loading words...",
        });
      }
    }
    fetchWords();
  }, []);

  function generateId() {
    return crypto.randomUUID().slice(0, 13);
  }

  async function markAsLearned(words) {
    try {
      dispatch({ type: "loading" });

      await words.map((word) => {
        fetch(`${BASE_URL}/words/${word.id}`, {
          method: "PATCH",
          body: JSON.stringify({
            dateOfLearning: today,
          }),
          headers: {
            "Content-Type": "application/json",
          },
        });
      });

      dispatch({
        type: "words/learned",
        payload: { words, today },
      });
    } catch {
      dispatch({
        type: "rejected",
        payload: "There was an error deleting the city...",
      });
    }
  }

  async function createWords(words) {
    try {
      dispatch({ type: "loading" });

      const created = [];

      for (const word of words) {
        const res = await fetch(`${BASE_URL}/words`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            word: word.word,
            translation: word.translation,
            dateOfLearning: null,
            lastRepetition: null,
            repetitionRating: 0,
            difficultFlag: false,
            id: generateId(),
          }),
        });

        if (!res.ok) {
          throw new Error("Failed to create word");
        }

        const data = await res.json();
        created.push(data);
      }

      dispatch({
        type: "words/created",
        payload: created,
      });
    } catch (err) {
      console.error(err);
      dispatch({
        type: "rejected",
        payload: "There was an error creating words",
      });
    }
  }

  async function deleteWord(id) {
    // dispatch({ type: "loading" });

    try {
      await fetch(`${BASE_URL}/words/${id}`, {
        method: "DELETE",
      });

      dispatch({ type: "word/deleted", payload: id });
    } catch {
      dispatch({
        type: "rejected",
        payload: "There was an error deleting the city...",
      });
    }
  }

  async function markAsDifficult(id, flag) {
    try {
      // dispatch({ type: "loading" });

      await fetch(`${BASE_URL}/words/${id}`, {
        method: "PATCH",
        body: JSON.stringify({
          difficultFlag: flag,
        }),
        headers: {
          "Content-Type": "application/json",
        },
      });

      dispatch({ type: "difficult/flagged", payload: { id, flag } });
    } catch {
      dispatch({
        type: "rejected",
        payload: "There was an error deleting the city...",
      });
    }
  }

  // console.log(words);

  return (
    <LessonContext.Provider
      value={{
        words,
        markAsLearned,
        learnPortion,
        dispatch,
        learntToday,
        totalLearnt,
        unlearntWords,
        totalWordsToLearn,
        learnedThisSession,
        reviewedToday,
        leftToReview,
        createWords,
        markAsDifficult,
        deleteWord,
        today,
        isLoading,
      }}
    >
      {children}
    </LessonContext.Provider>
  );
}

function useLesson() {
  const context = useContext(LessonContext);
  if (context === undefined)
    throw new Error("Lesson Context was uses outside LessonProvider");
  return context;
}

export { LessonProvider, useLesson };
