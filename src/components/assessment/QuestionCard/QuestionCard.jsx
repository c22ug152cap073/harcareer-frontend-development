import './QuestionCard.css';

export default function QuestionCard({ questionNumber, question, options, onAnswer }) {
  return (
    <div className="question-card">
      <h3 className="question-number">Question {questionNumber}</h3>
      <p className="question-text">{question}</p>
      <div className="options">
        {options?.map((option, index) => (
          <button
            key={index}
            className="option-button"
            onClick={() => onAnswer?.(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
