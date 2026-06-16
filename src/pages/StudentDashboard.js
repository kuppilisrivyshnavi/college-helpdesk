import { useState, useEffect } from "react";
import API from "../services/api";
import FAQList from "../components/FAQList";
import Navbar from "../components/Navbar";

function StudentDashboard() {
  const [question, setQuestion] = useState("");
  const [message, setMessage] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user || user.role !== "student") {
      window.location.href = "/";
    }
  }, []);

  const handleSubmit = async () => {
    if (!question.trim()) {
      setMessage("Please enter a question");
      return;
    }

    try {
      await API.post("/api/questions", {
        question,
      });

      setMessage("Question submitted successfully!");
      setQuestion("");
    } catch (err) {
      console.log(err);
      setMessage("Failed to submit question");
    }
  };

  return (
    <div>
      {/* NAVBAR */}
      <Navbar />

      <div className="container mt-4">
        <h2 className="mb-4">Student Dashboard</h2>

        {/* ASK QUESTION CARD */}
        <div className="card shadow-sm p-4 mb-4">
          <h4 className="mb-3">Ask a Question</h4>

          <textarea
            className="form-control"
            rows="4"
            placeholder="Type your question here..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />

          <button
            className="btn btn-primary mt-3"
            onClick={handleSubmit}
          >
            Submit Question
          </button>

          {message && (
            <div className="mt-3 text-success">
              {message}
            </div>
          )}
        </div>

        {/* FAQ SECTION */}
        <div className="card shadow-sm p-4">
          <h4 className="mb-3">Frequently Asked Questions</h4>
          <FAQList />
        </div>
      </div>
    </div>
  );
}

export default StudentDashboard;