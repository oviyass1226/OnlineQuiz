import React from "react";

const Question = ({ data, current, total, selected, locked, handleSelect }) => {
  return (
    <div className="question-box">
      <h2>
        {current + 1}/{total}: {data.question}
      </h2>
      <div className="options">
        {data.options.map((opt, i) => {
          let className = "option";

          if (locked) {
            if (opt === data.answer) {
              className += " correct"; // highlight correct
            } else if (selected[current] === opt) {
              className += " wrong"; // highlight wrong selection
            }
          }

          return (
            <label
              key={i}
              className={className}
              onClick={() => handleSelect(opt)}
            >
              <input
                type="radio"
                name={`q${current}`}
                value={opt}
                checked={selected[current] === opt}
                readOnly
              />
              {opt}
            </label>
          );
        })}
      </div>
    </div>
  );
};

export default Question;
