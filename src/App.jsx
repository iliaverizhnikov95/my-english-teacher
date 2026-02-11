import { BrowserRouter, Route, Routes } from "react-router";

import Homepage from "./pages/Homepage";
import Learn from "./pages/Learn";
import Practice from "./pages/Practice";
import LessonPage from "./pages/LessonPage";
import Result from "./pages/Result";
import { LessonProvider } from "./contexts/LessonProvider";
import WordsListPage from "./pages/WordsListPage";
import ReviewPage from "./pages/ReviewPage";

function App() {
  return (
    <LessonProvider>
      <BrowserRouter>
        <Routes>
          {/* <Route path="/" element={<Homepage />} />
          <Route path="/practice" element={<Practice />} /> */}
          <Route path="/" element={<Learn />} />
          <Route path="/lesson" element={<LessonPage />} />
          <Route path="/result" element={<Result />} />
          <Route path="/wordslist" element={<WordsListPage />} />
          <Route path="/review" element={<ReviewPage />} />
        </Routes>
      </BrowserRouter>
    </LessonProvider>
  );
}

export default App;
