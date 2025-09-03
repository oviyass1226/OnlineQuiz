import React, { useState } from "react";
import Quiz from "./Quiz";
import Result from "./Result";

import { questions } from "./Quiz"; // ✅ export questions from Quiz.jsx

function App() {
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState({}); // ✅ move selected to App level

  return (
    <div className="app">
      <h1 className="head">React Quiz</h1>
      {showResult ? (
        <Result
          score={score}
          setShowResult={setShowResult}
          setScore={setScore}
          questions={questions}
          selected={selected}
        />
      ) : (
        <Quiz
          setShowResult={setShowResult}
          setScore={setScore}
          selected={selected}
          setSelected={setSelected}
        />
      )}
    </div>
  );
}

export default App;
