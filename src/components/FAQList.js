import { useEffect, useState } from "react";
import API from "../services/api";

function FAQList() {
  const [faqs, setFaqs] = useState([]);

  const fetchFaqs = async () => {
    try {
      const res = await API.get("/api/faqs");
      setFaqs(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchFaqs();
  }, []);

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Frequently Asked Questions</h2>

      {faqs.length === 0 ? (
        <p>No FAQs available</p>
      ) : (
        faqs.map((faq) => (
          <div
            key={faq.id}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              marginBottom: "10px",
              borderRadius: "8px",
              background: "#f9f9f9",
            }}
          >
            <h4>Q: {faq.question}</h4>
            <p>A: {faq.answer}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default FAQList;