import { useEffect, useState } from "react";
import API from "../services/api";
import QuestionList from "../components/QuestionList";

function AdminDashboard() {
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = async () => {
    try {
      const response = await API.get(
        "/api/questions"
      );

      setQuestions(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Admin Dashboard</h1>

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginBottom: "30px"
        }}
      >
        <div
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            width: "220px"
          }}
        >
          <h3>Total Queries</h3>

          <p>{questions.length}</p>
        </div>
      </div>

      <h2>Student Queries</h2>

      <QuestionList questions={questions} />
    </div>
  );
}

export default AdminDashboard;