import { useState } from "react";

function StudentDashboard() {
  const [question, setQuestion] = useState("");
  const [submittedQuestions, setSubmittedQuestions] = useState([]);

  const handleSubmit = () => {
    if (question.trim() === "") return;

    setSubmittedQuestions([
      ...submittedQuestions,
      question
    ]);

    setQuestion("");
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Student Dashboard</h1>

      <h2>Ask a Question</h2>

      <textarea
        rows="4"
        cols="50"
        placeholder="Enter your question..."
        value={question}
        onChange={(e) =>
          setQuestion(e.target.value)
        }
      />

      <br />
      <br />

      <button
        onClick={handleSubmit}
        style={{
          padding: "10px 20px",
          cursor: "pointer"
        }}
      >
        Submit Question
      </button>

      <h2 style={{ marginTop: "30px" }}>
        Submitted Questions
      </h2>

      <ul>
        {submittedQuestions.map((q, index) => (
          <li key={index}>{q}</li>
        ))}
      </ul>
    </div>
  );
}

export default StudentDashboard;