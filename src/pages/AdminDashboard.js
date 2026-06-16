import { useEffect, useState } from "react";
import API from "../services/api";
import AddFAQ from "../components/AddFAQ";
import Navbar from "../components/Navbar";

function AdminDashboard() {
  const [faqs, setFaqs] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  const fetchFaqs = async () => {
    const res = await API.get("/api/faqs");
    setFaqs(res.data);
  };

  useEffect(() => {
    if (!user || user.role !== "admin") {
      window.location.href = "/";
    }
    fetchFaqs();
  }, []);

  return (
    <div>
      <Navbar />

      <div style={{ padding: "30px" }}>
        <h1>Admin Dashboard</h1>

        <AddFAQ onFaqAdded={fetchFaqs} />

        <h2>All FAQs</h2>

        {faqs.map((f) => (
          <div
            key={f.id}
            style={{
              border: "1px solid #ddd",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            <h4>{f.question}</h4>
            <p>{f.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminDashboard;