import { useState } from "react";
import Sidebar from "../components/Sidebar";
import { submitQuestion } from "../services/questionService";

function StudentDashboard() {
  const [question, setQuestion] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async () => {
    if (!question.trim()) {
      return;
    }

    try {
      await submitQuestion(question);

      setMessage(
        "Question submitted successfully!"
      );

      setQuestion("");
    } catch (error) {
      console.log(error);

      setMessage(
        "Failed to submit question."
      );
    }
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
            placeholder="Type your question..."
          />

          <br />
          <br />

          <button onClick={handleSubmit}>
            Submit Question
          </button>

          <p>{message}</p>
        </div>
      </div>
    </div>
  );
}

export default StudentDashboard;