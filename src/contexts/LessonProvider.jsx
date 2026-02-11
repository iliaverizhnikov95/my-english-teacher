import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  // useState,
} from "react";
import useDate from "../hooks/useDate";

const STORAGE_KEY = "lesson_words";

function loadWords() {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
}

function saveWords(words) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(words));
}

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

  useEffect(() => {
    dispatch({ type: "loading" });

    const data = loadWords();

    dispatch({ type: "words/loaded", payload: data });
  }, []);

  useEffect(() => {
    saveWords(words);
  }, [words]);

  function generateId() {
    return crypto.randomUUID().slice(0, 13);
  }

  function markAsLearned(words) {
    dispatch({
      type: "words/learned",
      payload: { words, today },
    });
  }

  function createWords(words) {
    const created = words.map((word) => ({
      word: word.word,
      translation: word.translation,
      dateOfLearning: null,
      lastRepetition: null,
      repetitionRating: 0,
      difficultFlag: false,
      id: generateId(),
    }));

    dispatch({
      type: "words/created",
      payload: created,
    });
  }

  function deleteWord(id) {
    dispatch({ type: "word/deleted", payload: id });
  }

  function markAsDifficult(id, flag) {
    dispatch({ type: "difficult/flagged", payload: { id, flag } });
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
