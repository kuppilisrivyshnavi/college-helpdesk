import { useState, useEffect } from "react";

import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import FAQList from "../components/FAQList";
import ServiceCards from "../components/ServiceCards";

import API from "../services/api";

function Home() {
  const [faqs, setFaqs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchFaqs();
  }, []);

  const fetchFaqs = async () => {
    try {
      const response = await API.get("/api/faqs");
      setFaqs(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const filteredFaqs = faqs.filter((faq) =>
    faq.question
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <Navbar />

      <div
        style={{
          textAlign: "center",
          padding: "60px",
          backgroundColor: "#e8f0fe"
        }}
      >
        <h1>College Helpdesk Portal</h1>

        <p>
          A smart platform to assist students with academic,
          attendance, placement and examination queries.
        </p>
      </div>

      <div style={{ padding: "30px" }}>
        <h2>Available Services</h2>

        <ServiceCards />

        <h2 style={{ marginTop: "40px" }}>
          Search FAQs
        </h2>

        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        <FAQList faqs={filteredFaqs} />
      </div>
    </div>
  );
}

export default Home;