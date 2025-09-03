import React from "react";

const Result = ({ score, setShowResult, setScore, questions, selected }) => {
  const restartQuiz = () => {
    setShowResult(false);
    setScore(0);
  };

  return (
    <div className="result">
      <h2>🎉 Quiz Completed!</h2>
      <p>Your Score: {score} / {questions.length}</p>
      <p>Percentage: {((score / questions.length) * 100).toFixed(2)}%</p>

      <h3>Review:</h3>
      <div className="review">
        {questions.map((q, index) => {
          const userAnswer = selected[index];
          const isCorrect = userAnswer === q.answer;

          return (
            <div key={index} className="review-item">
              <p><b>Q{index + 1}:</b> {q.question}</p>
              <p>
                <b>Your Answer:</b>{" "}
                <span className={isCorrect ? "correct" : "wrong"}>
                  {userAnswer || "Not Answered"}
                </span>
              </p>
              {!isCorrect && (
                <p>
                  <b>Correct Answer:</b>{" "}
                  <span className="correct">{q.answer}</span>
                </p>
              )}
              <hr />
            </div>
          );
        })}
      </div>

      <button className="btn" onClick={restartQuiz}>Restart</button>
    </div>
  );
};

export default Result;
