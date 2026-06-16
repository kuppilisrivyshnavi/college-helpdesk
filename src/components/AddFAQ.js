import { useState } from "react";
import API from "../services/api";

function AddFAQ({ onFaqAdded }) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const handleSubmit = async () => {
    if (!question.trim() || !answer.trim()) return;

    try {
      await API.post("/api/faqs", {
        question,
        answer,
      });

      setQuestion("");
      setAnswer("");

      onFaqAdded(); // refresh list after adding
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ border: "1px solid #ddd", padding: "20px", marginBottom: "20px" }}>
      <h2>Add FAQ (Admin)</h2>

      <input
        type="text"
        placeholder="Enter question"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
      />

      <textarea
        placeholder="Enter answer"
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        style={{ width: "100%", padding: "10px", height: "100px" }}
      />

      <br /><br />

      <button onClick={handleSubmit}>
        Add FAQ
      </button>
    </div>
  );
}

export default AddFAQ;