import { useState } from "react";
import Sidebar from "../components/Sidebar";

function StudentDashboard() {
  const [question, setQuestion] = useState("");
  const [questions, setQuestions] = useState([]);

  const submitQuestion = () => {
    if (!question.trim()) return;

    setQuestions([...questions, question]);
    setQuestion("");
  };

  return (
    <div
      style={{
        display: "flex"
      }}
    >
      <Sidebar />

      <div
        style={{
          flex: 1,
          padding: "30px"
        }}
      >
        <h1>Student Dashboard</h1>

        <div
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            borderRadius: "10px"
          }}
        >
          <h2>Ask a Question</h2>

          <textarea
            rows="4"
            cols="60"
            value={question}
            onChange={(e) =>
              setQuestion(e.target.value)
            }
          />

          <br />
          <br />

          <button onClick={submitQuestion}>
            Submit Question
          </button>
        </div>

        <h2 style={{ marginTop: "30px" }}>
          Submitted Questions
        </h2>

        <ul>
          {questions.map((q, index) => (
            <li key={index}>{q}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default StudentDashboard;