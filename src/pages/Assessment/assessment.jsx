// GoogleFormClone.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { formHeader, formSections, likertOptions } from "./data/Formdata";
import "./assessment.css";

export default function GoogleFormClone() {
  const navigate = useNavigate();
  // answers: { [questionId]: string }
  const [answers, setAnswers] = useState({});
  const [errors, setErrors] = useState({});

  const totalQuestions = formSections.reduce(
    (sum, section) => sum + section.questions.length,
    0
  );
  const answeredCount = Object.keys(answers).filter(
    (key) => answers[key] && answers[key].trim() !== ""
  ).length;
  const progressPercent =
    totalQuestions === 0 ? 0 : Math.round((answeredCount / totalQuestions) * 100);

  function handleLikertChange(questionId, value) {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
    setErrors((prev) => ({ ...prev, [questionId]: false }));
  }

  function handleTextChange(questionId, value) {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
    if (value.trim() !== "") {
      setErrors((prev) => ({ ...prev, [questionId]: false }));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = {};
    let hasError = false;

    formSections.forEach((section) => {
      section.questions.forEach((q) => {
        const value = answers[q.id];
        if (q.required && (!value || value.trim() === "")) {
          newErrors[q.id] = true;
          hasError = true;
        }
      });
    });

    setErrors(newErrors);

    if (!hasError) {
      navigate("/success");
    } else {
      const firstErrorId = Object.keys(newErrors)[0];
      const el = document.getElementById(`question-${firstErrorId}`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function handleClearForm() {
    setAnswers({});
    setErrors({});
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="gform-page">
      <div className="gform-container">
        <div className="gform-progress-track">
          <div
            className="gform-progress-fill"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Cover image + header card */}
        {formHeader.coverImage && (
          <img
            className="gform-cover-image"
            src={formHeader.coverImage}
            alt=""
          />
        )}
        <div
          className={`gform-header-card ${
            formHeader.coverImage ? "" : "no-cover"
          }`}
        >
          <h1 className="gform-title">{formHeader.title}</h1>
          <p className="gform-description">{formHeader.description}</p>

          {formHeader.aboutText && (
            <div className="gform-about-box">
              <p className="gform-about-label">About HERCareer 2.0</p>
              <p className="gform-about-text">{formHeader.aboutText}</p>
            </div>
          )}

          <p className="gform-required-note">
            <span className="gform-required-asterisk">*</span> Indicates a
            required question
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {formSections.map((section) => (
            <div className="gform-section-group" key={section.id}>
              <div className="gform-section-heading">
                <h2 className="gform-section-title">{section.title}</h2>
                {section.description && (
                  <p className="gform-section-description">
                    {section.description}
                  </p>
                )}
              </div>

              {section.questions.map((question) => (
                <div
                  className="gform-question-card"
                  key={question.id}
                  id={`question-${question.id}`}
                >
                  <p className="gform-question-text">
                    {question.text}
                    {question.required && (
                      <span className="gform-required-asterisk"> *</span>
                    )}
                  </p>

                  {question.type === "likert" && (
                    <div className="gform-likert-list">
                      {likertOptions.map((option) => {
                        const inputId = `${question.id}-${option}`;
                        return (
                          <label
                            className="gform-likert-option"
                            htmlFor={inputId}
                            key={option}
                          >
                            <input
                              type="radio"
                              id={inputId}
                              name={question.id}
                              value={option}
                              checked={answers[question.id] === option}
                              onChange={() =>
                                handleLikertChange(question.id, option)
                              }
                            />
                            <span
                              className="gform-radio-outer"
                              aria-hidden="true"
                            />
                            <span className="gform-likert-label">
                              {option}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  )}

                  {question.type === "text" && (
                    <textarea
                      className={`gform-text-input ${
                        errors[question.id] ? "gform-invalid" : ""
                      }`}
                      placeholder="Your answer"
                      rows={1}
                      value={answers[question.id] || ""}
                      onChange={(e) =>
                        handleTextChange(question.id, e.target.value)
                      }
                    />
                  )}

                  {errors[question.id] && (
                    <p className="gform-error-text">
                      This is a required question
                    </p>
                  )}
                </div>
              ))}
            </div>
          ))}

          <div className="gform-footer">
            <button type="submit" className="gform-submit-btn">
              Submit
            </button>
            <button
              type="button"
              className="gform-clear-link"
              onClick={handleClearForm}
            >
              Clear form
            </button>
          </div>
        </form>

        <p className="gform-footer-note">
          {answeredCount} of {totalQuestions} questions answered &nbsp;•&nbsp;
          Never submit passwords through this form.
        </p>
      </div>
    </div>
  );
}