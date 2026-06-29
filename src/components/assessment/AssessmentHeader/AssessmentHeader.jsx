import './AssessmentHeader.css';

export default function AssessmentHeader({ title, progress, totalQuestions, currentQuestion }) {
  return (
    <div className="assessment-header">
      <h1 className="assessment-title">{title}</h1>
      <div className="assessment-info">
        <span className="question-counter">
          Question {currentQuestion} of {totalQuestions}
        </span>
        <div className="progress-wrapper">
          <div className="progress-line" style={{ width: `${progress}%` }}></div>
        </div>
      </div>
    </div>
  );
}
