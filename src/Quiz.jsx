import React, { useState } from "react";
import Question from "./Question";

export const questions = [
  { 
    question: "What does React use to manage UI updates?", 
    options: ["Virtual DOM", "Real DOM", "XML", "AJAX"], 
    answer: "Virtual DOM" 
  },
  { 
    question: "Which hook is used for state management?", 
    options: ["useEffect", "useState", "useRef", "useMemo"], 
    answer: "useState" 
  },
  { 
    question: "React is developed by?", 
    options: ["Google", "Microsoft", "Facebook", "Amazon"], 
    answer: "Facebook" 
  },
  { 
    question: "Which of the following is NOT a React hook?", 
    options: ["useState", "useContext", "useRouter", "useEffect"], 
    answer: "useRouter" 
  },
  { 
    question: "JSX stands for?", 
    options: ["Java Syntax Extension", "JavaScript XML", "JSON XML", "JavaScript Extension"], 
    answer: "JavaScript XML" 
  },
  { 
    question: "Which hook is used for side effects in React?", 
    options: ["useEffect", "useState", "useCallback", "useRef"], 
    answer: "useEffect" 
  },
  { 
    question: "What is React Router used for?", 
    options: ["Data fetching", "Navigation between pages", "State management", "Styling components"], 
    answer: "Navigation between pages" 
  },
  { 
    question: "How do you pass data from parent to child component?", 
    options: ["state", "props", "context", "useRef"], 
    answer: "props" 
  },
  { 
    question: "What happens if you update state directly (e.g., state.count = 5) instead of using setState or useState setter?", 
    options: ["React will re-render", "React will not re-render", "React will throw an error", "It will update automatically after 5 seconds"], 
    answer: "React will not re-render" 
  },
  { 
    question: "Which of the following is a correct way to pass props in React?", 
    options: ['<ChildComponent data="value" />', '<ChildComponent(data:"value") />', '<ChildComponent.props("value") />', '<ChildComponent -> data="value" />'], 
    answer: '<ChildComponent data="value" />' 
  }
];

const Quiz = ({ setShowResult, setScore, selected, setSelected }) => {
  const [current, setCurrent] = useState(0);
  const [locked, setLocked] = useState({});
  const [marks, setMarks] = useState(0);

  const handleSelect = (opt) => {
    if (!locked[current]) {
      setSelected({ ...selected, [current]: opt });
      setLocked({ ...locked, [current]: true });
    }
  };

  const handleNext = () => {
    if (selected[current] === questions[current].answer) {
      setMarks(marks + 1);
    }
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      setScore(marks + (selected[current] === questions[current].answer ? 1 : 0));
      setShowResult(true);
    }
  };

  return (
    <div className="quiz">
      <Question
        data={questions[current]}
        current={current}
        total={questions.length}
        selected={selected}
        locked={locked[current] || false}
        handleSelect={handleSelect}
      />
      <button className="btn" onClick={handleNext}>
        {current + 1 === questions.length ? "Finish" : "Next"}
      </button>
    </div>
  );
};

export default Quiz;
